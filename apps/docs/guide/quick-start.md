# Your first walkthrough

Open the project you want to understand in your coding agent.

## 1. Check the requirements

You need Node.js **24.13.0 or newer**, npm, Git, and a repository with at least one commit. Your agent must be able to read files and run local commands. Use a browser on the same machine as the runtime.

The first package downloads need internet access. Code Comprehension needs no additional model API key; your agent's account and usage requirements still apply.

## 2. Install the skills

Run this from your project directory:

```sh
npx skills add timothyokooboh/code-comprehension
```

Select your coding agent and all four skills. You can install them for this project or globally. Either way, they work with the project you ask the agent to inspect.

The agent launches the npm runtime for you. You do not need to add it to your project's dependencies.

## 3. Ask for an explanation

```text
Use product-explainer to explain the general system architecture.
```

The agent reads your code and opens a browser walkthrough. Press Play, jump between chapters, or read **The essentials** below it. Click a code reference to inspect the supporting snippet.

## 4. Try a quiz

```text
Use product-quiz to test my understanding of the general system architecture
with 5 multiple-choice questions.
```

On your first product quiz, the agent asks whether generated question banks should be eligible for Git commits or kept local. Choose whichever fits your project.

For written responses, keep the agent actively waiting while you answer. [Learn how written review works →](/guide/quizzes)

::: tip Use ordinary language
Slash commands are convenient when your agent exposes them. You can also name the skill in a message, as the examples above do.
:::
