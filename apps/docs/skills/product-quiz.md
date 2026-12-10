# product-quiz

Practise explaining how your codebase behaves: what happens next, why a failure occurs, or how two modules affect each other.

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
Use the product-quiz skill to test my understanding of the product.
```

```sh
Quiz me on authentication and payments with 5 mixed questions.
```

## Try it first

<ProductDemo kind="quiz" />

## Pick a scope and format

Choose one or more modules, or **general system architecture** on its own. Architecture questions focus on how the system fits together.

The agent asks for any missing scope or format. Formats are multiple choice, written responses, and mixed. A fresh request does not silently reuse your last choice.

## How many questions?

The default is **10 per sitting**. Include a count in your request to change just that session and its retakes. You can also [change the project default](/guide/configuration#question-count).

If fewer questions are available, you get those available. A small requested count may leave some selected modules out of that sitting.

## Come back for another try

Product quizzes reuse saved banks when source checks allow it. Retakes draw another subset, prioritising questions outside the previous draw. Small banks will repeat questions.

```sh
Use the product-quiz skill to refresh the question bank for caching and ask me 5 written questions.
```

Ask for a refresh when you want newly generated content. The agent also reviews or regenerates banks when relevant source changes require it.

[See answering, feedback, and retakes →](/guide/quizzes)
