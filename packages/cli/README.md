# Code Comprehension

Understand your codebase and explain the changes your agents make, using short
explainer videos and quizzes grounded in the actual code.

This npm package provides the local runtime and browser interface. Your coding
agent reads the repository and generates the learning content using the companion
skills. The runtime validates that content and opens it in your browser.

## Get started

From the project you want to understand, install the skills:

```sh
npx skills add timothyokooboh/code-comprehension
```

Choose your coding agent and the four skills below. You do not need to install this
runtime separately: the skills tell your agent how to run it through npm.

| Skill               | What it does                                                              |
| ------------------- | ------------------------------------------------------------------------- |
| `product-explainer` | Explains selected modules or the general system architecture.             |
| `product-quiz`      | Tests your understanding of how the current system works.                 |
| `change-explainer`  | Explains branch changes against a base, including uncommitted work.       |
| `change-quiz`       | Tests your understanding of those changes before you open a pull request. |

Ask your agent:

```text
Use product-explainer to explain the general system architecture.
```

```text
Use product-quiz to quiz me on payments and checkout with 5 mixed questions.
```

```text
Use change-explainer to explain this branch's changes against origin/main.
```

```text
Use change-quiz to test my understanding of this branch's changes against origin/main.
```

If your branch targets a different base, such as `origin/develop`, use that instead
of `origin/main`. Change workflows need a nonempty comparison; an open pull request
is not required. You can use explainers and quizzes
independently, in whichever order helps you.

## Requirements

- Node.js **18.20.0 or newer**, with npm.
- Git and a project repository with at least one commit.
- A coding agent that can read skills, inspect files, and run local commands.
- A browser and internet access for the initial package downloads.

No additional model API key is required by this runtime; your coding agent keeps
its own account and usage requirements.

## What you get

Explainers combine silent animated walkthroughs, diagrams, and a short text companion.
Walkthroughs are capped at three minutes and companion prose at 500 words.
Supporting code opens in a modal, with commit-pinned GitHub links when available.

Quizzes support single-answer MCQs, multiple-answer MCQs, written responses, or a
mix. MCQs use the supplied answer key. Written answers go through the runtime to
your active agent for review, with feedback shown beside each question. Keep that
agent session active while you answer; if it disconnects, ask it to reconnect to
your quiz. Voice input is available in supported browsers, and transcripts remain
editable before submission.

The agent checks the learning content against source evidence and edits it for
clear language. Structural validation catches malformed data, but cannot prove a
question or explanation is factually correct. You can inspect the supporting code
and challenge a question through your agent.

## Runtime and project data

The runtime serves the prebuilt interface on `127.0.0.1`. It does not call a model
API to generate content. Your agent's handling of repository data depends on that
agent and its configuration; browser speech recognition may also use its provider's
service.

The consuming project does not need Vue, Tailwind, UI SDK, or Motion Canvas installed.
The compiled interface ships in this package, and npm execution caches the runtime
outside the project's dependencies.

Product quiz settings live in `.comprehension/config.json`, and generated question
banks live in `.comprehension/cache/`. On first use, the agent asks whether banks
should be kept local or eligible for Git commits. Source checks determine whether a
bank can be reused or needs review. Change sessions and explainer content are
temporary. There is no score-history dashboard.

## Run the CLI directly

To inspect the available commands:

```sh
npx --ignore-scripts --package=@inspiretim_24/code-comprehension@0.1.10 code-comprehension --help
```

Normally, your agent handles preparation, generation, validation, and launch.
The CLI alone does not read a project and invent a quiz. Leave the runtime process
running while using its browser page; press Ctrl+C to stop it.

## Source and support

- [Source code and development documentation](https://github.com/timothyokooboh/code-comprehension)
- [Report a bug or request a feature](https://github.com/timothyokooboh/code-comprehension/issues)

## License

MIT. See the included LICENSE file.
