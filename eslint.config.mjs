import js from '@eslint/js';
import ts from 'typescript-eslint';
import vue from 'eslint-plugin-vue';
import prettier from 'eslint-config-prettier';
import globals from 'globals';

function isFixedValue(node) {
  if (!node) return false;

  if (node.type === 'TSAsExpression' || node.type === 'TSSatisfiesExpression')
    return isFixedValue(node.expression);

  if (node.type === 'Literal') return true;

  if (node.type === 'UnaryExpression') return isFixedValue(node.argument);

  if (node.type === 'BinaryExpression') return isFixedValue(node.left) && isFixedValue(node.right);

  if (node.type === 'ArrayExpression')
    return node.elements.length > 0 && node.elements.every(isFixedValue);

  if (node.type === 'ObjectExpression')
    return (
      node.properties.length > 0 &&
      node.properties.every(
        (property) =>
          property.type === 'Property' && !property.computed && isFixedValue(property.value),
      )
    );

  return false;
}

const constantOwnershipRule = {
  meta: {
    type: 'suggestion',
    schema: [],
    messages: {
      misplaced: 'Move fixed values to the owning module constants.ts or shared/constants.ts.',
    },
  },
  create(context) {
    return {
      VariableDeclarator(node) {
        if (node.parent.kind === 'const' && isFixedValue(node.init))
          context.report({ node, messageId: 'misplaced' });
      },
    };
  },
};

export default [
  {
    ignores: [
      '**/node_modules/**',
      '**/dist/**',
      '**/.vitepress/cache/**',
      'apps/docs/public/demos/**',
      'artifacts/**',
      '.agents/**',
      '.codex/**',
      '.vercel/**',
      '.comprehension/**',
      'playwright-report/**',
      'test-results/**',
    ],
  },
  js.configs.recommended,
  ...ts.configs.recommended,
  ...vue.configs['flat/essential'],
  {
    files: ['**/*.{js,mjs,ts,vue}'],
    languageOptions: { globals: { ...globals.node, ...globals.browser } },
    rules: {
      'no-empty': ['error', { allowEmptyCatch: true }],
      '@typescript-eslint/no-unused-vars': [
        'error',
        {
          ignoreRestSiblings: true,
          argsIgnorePattern: '^_',
          varsIgnorePattern: '^_',
          caughtErrorsIgnorePattern: '^_',
        },
      ],
    },
  },
  {
    files: ['**/*.vue'],
    rules: {
      'no-undef': 'off',
      'vue/multi-word-component-names': ['error', { ignores: ['Demo'] }],
    },
    languageOptions: { parserOptions: { parser: ts.parser, extraFileExtensions: ['.vue'] } },
  },
  {
    files: ['apps/*/src/**/*.{ts,vue}', 'packages/*/src/**/*.{ts,vue}'],
    ignores: ['**/types.ts', '**/*.d.ts'],
    rules: {
      'no-restricted-syntax': [
        'error',
        {
          selector: 'TSTypeAliasDeclaration, TSInterfaceDeclaration',
          message:
            'Declare and export named types from the owning module types.ts or shared/types.ts.',
        },
      ],
    },
  },
  {
    files: ['apps/*/src/**/*.{ts,vue}', 'packages/*/src/**/*.{ts,vue}'],
    ignores: ['**/constants.ts', '**/schemas.ts', '**/locales/**'],
    plugins: { layout: { rules: { 'constant-ownership': constantOwnershipRule } } },
    rules: { 'layout/constant-ownership': 'error' },
  },
  prettier,
];
