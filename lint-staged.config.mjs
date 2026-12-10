export default {
  '*.{js,mjs,ts,vue}': ['eslint --fix --max-warnings 0', 'prettier --write'],
  '*.{json,css,html,md,yml,yaml}': 'prettier --write --ignore-unknown',
};
