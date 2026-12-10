# product-explainer

Learn how the current system works through a silent animated walkthrough and a short text explanation.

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
Use the product-explainer skill to teach me about the product.
```

```sh
Explain how the auth module works.
```

## See a walkthrough

<ProductDemo kind="explainer" />

## Choose what to learn

Name one module, several modules, or **general system architecture**. Without a scope, the agent asks you to choose. Each fresh request gets its own scope; it does not inherit your last selection.

Architecture covers system boundaries, integrations, and how requests or data move through the system.

```sh
Use the product-explainer skill to explain the general system architecture.
```

## In the browser

Watch the walkthrough, pause to read, or jump to a chapter. Scenes can use diagrams, UI demonstrations, code walkthroughs, validation repair, and question sampling when they fit the subject.

The video lasts at most three minutes. **The essentials** provides a standalone explanation of at most 500 words, with diagrams where useful. Small topics should take less time.

Open the code references to see the evidence. GitHub links point to the captured commit when available.

## Ready to practise?

```sh
Use the product-quiz skill to ask me 5 mixed questions about checkout and payment processing.
```

A quiz starts only when you request it. The explainer works independently and does not create a persistent question bank.
