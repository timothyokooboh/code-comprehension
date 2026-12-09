---
layout: home
title: Understand what you ship
hero:
  name: Code Comprehension
  text: Understand what you ship.
  tagline: Short explainer videos and quizzes that help you understand the code your agents write. Every explanation points back to your codebase.
  actions:
    - theme: brand
      text: Try it in your project
      link: /guide/quick-start
    - theme: alt
      text: How it works
      link: /guide/how-it-works
features:
  - title: Learn how it works
    details: Watch a short, silent walkthrough of a module or the overall architecture. Read the essentials at your own pace.
    link: /skills/product-explainer
  - title: Check your understanding
    details: Predict behaviour, explain a decision, or trace a failure. Choose multiple-choice questions, written responses, or both.
    link: /skills/product-quiz
  - title: Follow the evidence
    details: Open the supporting code alongside an explanation. Follow commit-pinned GitHub links when available.
    link: /guide/how-it-works
---

## Install the skills

```sh
npx skills add timothyokooboh/code-comprehension
```

Choose your agent and all four skills. You need Node.js 24.13.0+, npm, and Git. Your agent opens quizzes and explainers in your browser. [Setup details →](/guide/quick-start)

## 4 code comprehension skills

Use a command in your agent's chat, name the skill, or ask in your own words. Automatic skill selection depends on your agent; name the skill if it misses your intent.

### product-explainer

Learn how a module or the whole system works. [More →](/skills/product-explainer)

::: code-group
```sh [Codex]
$product-explainer
```
```sh [Claude Code]
/product-explainer
```
:::

::: code-group
```text [Name the skill]
Use the product-explainer skill to teach me about the product.
```
```text [Ask naturally]
Explain how the auth module works.
```
:::

### product-quiz

Test your understanding of one or more modules, or the system architecture. [More →](/skills/product-quiz)

::: code-group
```sh [Codex]
$product-quiz
```
```sh [Claude Code]
/product-quiz
```
:::

::: code-group
```text [Name the skill]
Use the product-quiz skill to test my understanding of the product.
```
```text [Ask naturally]
Quiz me on authentication and payments with 5 mixed questions.
```
:::

### change-explainer

Understand your changes before a PR, including committed and uncommitted work. [More →](/skills/change-explainer)

::: code-group
```sh [Codex]
$change-explainer
```
```sh [Claude Code]
/change-explainer
```
:::

::: code-group
```text [Name the skill]
Use the change-explainer skill to explain this branch against origin/main.
```
```text [Ask naturally]
Walk me through what changed on this branch compared with origin/main.
```
:::

### change-quiz

Check your understanding of a change before opening a PR. [More →](/skills/change-quiz)

::: code-group
```sh [Codex]
$change-quiz
```
```sh [Claude Code]
/change-quiz
```
:::

::: code-group
```text [Name the skill]
Use the change-quiz skill to quiz me on this branch against origin/main.
```
```text [Ask naturally]
Test my understanding of the changes I made before I open a PR.
```
:::

Quizzes support multiple-choice questions, written responses, or both. Keep your agent actively waiting for written-answer feedback. [Quiz guide →](/guide/quizzes)

## Watch it, then try it

See how a product quiz gets from code to your browser.

<ProductDemo kind="explainer" />

[Try the two-question quiz →](/guide/quizzes#try-a-quiz)
