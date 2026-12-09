# Your first walkthrough

Open the project you want to understand in your coding agent.

## 1. Check the requirements

You need Node.js **24.13.0 or newer**.

<div class="docs-banner">

Code Comprehension needs no additional model API key; your agent's account and usage requirements still apply.

</div>

## 2. Install the skills

Run this from your project directory:

```sh
npx skills add timothyokooboh/code-comprehension
```

## 3. Ask for an explanation

Direct skill invocation

::: code-group
```sh [Codex]
$product-explainer
```
```sh [Claude Code]
/product-explainer
```
:::

Or ask naturally

```sh
Use the product-explainer skill to explain the general system architecture.
```

```sh
Explain how the system fits together.
```

The agent reads your code and opens a browser walkthrough. Press Play, jump between chapters, or read **The essentials** alongside it. Click a code reference to inspect the supporting snippet.

## 4. Try a quiz

Direct skill invocation

::: code-group
```sh [Codex]
$product-quiz
```
```sh [Claude Code]
/product-quiz
```
:::

Or ask naturally

```sh
Use the product-quiz skill to test my understanding of the general system architecture with 5 MCQs.
```

```sh
Quiz me on how the system fits together with 5 MCQs.
```

On your first product quiz, the agent asks where to keep the generated questions: save them in Git so you can reuse them across machines and share them with your team, or keep them on this machine by adding the question folder to `.gitignore`. Nothing is committed automatically.

For written responses, keep the agent actively waiting while you answer. [Learn how written review works →](/guide/quizzes)

::: tip Use ordinary language
Slash commands are convenient when your agent exposes them. You can also name the skill in a message, as the examples above do.
:::

## Keep the skills up to date

Installed skills do not update themselves. From your project directory, run:

```sh
npx skills update change-quiz change-explainer product-quiz product-explainer
```

Choose the project or global installation you want to update. To check for updates first, use `npx skills check`. See the [Skills CLI commands](https://github.com/vercel-labs/skills/blob/main/docs/commands.md#skills-update) for the available options.

Each skill specifies a matching runtime version. On your next request, the agent runs that version through `npx`, which downloads it if needed. You do not need to reinstall the runtime yourself or add it to your project.

Start a fresh agent chat after updating so it reads the new instructions, then launch a new quiz or walkthrough. An already-open session keeps its original runtime; refreshing its browser tab does not upgrade it.
