# Code Comprehension

Less comprehension debt. Understand what you ship.

Short explainer videos and quizzes that help engineers understand the code their
agents write. Explanations and answers point back to supporting code you can inspect.

[Documentation and live demos](https://codecomprehension.veebox.xyz)

## Install

Requires Node.js **18.20.0 or newer**. Run this in your project:

```sh
npx skills add timothyokooboh/code-comprehension
```

No additional model API key is needed; your coding agent's account and usage requirements still apply.

## The four skills

| Skill               | Use it to                                          |
| ------------------- | -------------------------------------------------- |
| `change-explainer`  | Understand your branch's changes before a PR.      |
| `change-quiz`       | Test your understanding of those changes.          |
| `product-explainer` | Learn a module or the overall system architecture. |
| `product-quiz`      | Test your understanding of how the system works.   |

Use `$skill-name` in Codex or `/skill-name` in Claude Code, or ask in chat:

```text
Use the change-explainer skill to explain this branch's changes against origin/main.
```

```text
Use the product-quiz skill to quiz me on authentication with 5 mixed questions.
```

Your agent opens the explainer or quiz in your browser. Quizzes support MCQs,
written responses, or both. Keep your agent actively waiting for written-answer
feedback. You can use any skill independently.

[Getting started](https://codecomprehension.veebox.xyz/guide/quick-start) ·
[Quiz guide](https://codecomprehension.veebox.xyz/guide/quizzes)

## Contributing

```sh
pnpm install
pnpm dev --quiz tests/fixtures/mixed-quiz.json
```

See [CONTRIBUTING.md](CONTRIBUTING.md) for checks and code standards, and
[apps/docs](apps/docs/README.md) for working on the documentation site.

[Report a bug or suggest a feature](https://github.com/timothyokooboh/code-comprehension/issues) ·
[MIT license](LICENSE)
