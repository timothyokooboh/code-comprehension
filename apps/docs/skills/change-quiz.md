# change-quiz

Check whether you can explain your branch's changes before handing them to a reviewer.

Direct skill invocation

::: code-group
```sh [Codex]
$change-quiz
```
```sh [Claude Code]
/change-quiz
```
:::

Or ask naturally

```sh
Use the change-quiz skill to quiz me on this branch against origin/main.
```

```sh
Test my understanding of the changes I made before I open a PR.
```

## Questions follow the change

The agent can ask about behaviour, affected modules, failure cases, assumptions, or testing gaps, depending on what the evidence supports. The quiz stays proportionate to the work.

Committed changes still count when your working tree is clean. The comparison can also include uncommitted work. Check the target and baseline shown in the browser.

For a trivial formatting or copy change with no useful reasoning question, the agent explains why an assessment would add little and stops.

## Answer, review, try again

Choose multiple choice, written responses, or mixed. If you do not specify a format, the agent asks.

Retaking a change quiz lets you revisit the session's questions. Unlike product quizzes, it has no persistent bank from which to draw fresh questions. A new invocation prepares a new assessment from current code.

A perfect score is practice feedback. It does not replace code review or prove that the change is ready to ship.

[See written review and reconnecting →](/guide/quizzes)
