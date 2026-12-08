# change-explainer

Understand what changed on your branch, how it affects behaviour, and which code supports the explanation.

```text
Use change-explainer to explain this branch's changes against origin/main.
```

Use your intended base in the prompt, such as `origin/develop` if that is where the branch will merge.

## You can commit before running it

A clean working tree can still contain a whole feature. The comparison includes committed branch changes from the baseline, plus staged, unstaged, and untracked work when included by preparation.

The browser shows the comparison target, baseline commit, and inclusion of uncommitted work. You do not need an open pull request.

## What you will see

A silent walkthrough of at most three minutes, followed by **The essentials**, a text explanation of at most 500 words. Supporting code opens in a modal.

The agent reads surrounding implementation and tests so it can explain consequences as well as the edits. Tests found in the repository are not necessarily tests run during this session.

If the comparison is empty, there is nothing to explain. If code changes during preparation, the agent needs fresh evidence before launch.

## Check your understanding afterwards

```text
Use change-quiz to test my understanding of this branch against origin/main
with mixed questions.
```

The quiz is optional. Neither skill opens a pull request or enforces a merge gate.
