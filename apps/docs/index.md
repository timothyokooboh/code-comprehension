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

## Start with a question about your code

Install from the project you want to understand:

```sh
npx skills add timothyokooboh/code-comprehension
```

Then ask your agent:

```text
Use product-explainer to explain how authentication works in this project.
```

Your agent reads the implementation, prepares the explanation, and opens it in your browser. [See the requirements and first-run steps →](/guide/quick-start)

## Watch it, then try it

See how a product quiz gets from code to your browser.

<ProductDemo kind="explainer" />

[Try the two-question quiz →](/guide/quizzes#try-a-quiz)

## Understand your changes before review

Use [change-explainer](/skills/change-explainer) to walk through the changes, or [change-quiz](/skills/change-quiz) to check your understanding before review. Committed and uncommitted work can both be included. You do not need an open pull request.
