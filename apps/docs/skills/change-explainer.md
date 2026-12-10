# change-explainer

Understand what changed on your branch, how it affects behaviour, and which code supports the explanation.

Direct skill invocation

::: code-group

```sh [Codex]
$change-explainer
```

```sh [Claude Code]
/change-explainer
```

:::

Or ask naturally

```sh
Use the change-explainer skill to explain this branch against origin/main.
```

```sh
Walk me through what changed on this branch compared with origin/main.
```

Use your intended base in the prompt, such as `origin/develop` if that is where the branch will merge.

## You can commit before running it

A clean working tree can still contain a whole feature. The comparison includes committed branch changes from the baseline, plus staged and unstaged edits and new files that are not ignored by Git.

The browser shows the comparison target, baseline commit, and inclusion of uncommitted work. You do not need an open pull request.

## What you will see

An explainer video of at most three minutes, followed by **The essentials**, a text explanation of at most 500 words. Supporting code opens in a modal.

The agent reads surrounding implementation and tests so it can explain consequences as well as the edits.

If the comparison is empty, there is nothing to explain. If code changes during preparation, the agent needs fresh evidence before launch.

## Check your understanding afterwards

```sh
Use the change-quiz skill to test my understanding of this branch against origin/main
with mixed questions.
```

The quiz is optional.
