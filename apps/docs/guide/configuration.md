# Configuration and storage

Most requests need only a scope and a question format. Product quizzes keep a small project configuration so you can reuse question banks.

## Question count

The default is 10. To change it for one session:

```text
Use product-quiz to ask me 5 multiple-choice questions about caching.
```

To change the project default:

```text
Set the product quiz default to 6 questions per session.
```

The agent updates `questionsPerSession` in `.comprehension/config.json`. You can edit that field yourself; keep the other fields intact and use a positive whole number. Change quizzes are sized to the change instead.

## Keep banks local or share them through Git

On your first product quiz, choose whether to track the saved questions in Git or add their folder, `.comprehension/cache/`, to `.gitignore`. Tracking lets you share questions with your team and reuse them on another machine. Ignoring keeps them local. Configuration stays trackable, and nothing is committed automatically.

A tracked bank can travel with your checkout to another machine or agent. Its source checks still apply. Different engineers can also generate different banks for the same codebase.

To change your preference later:

```text
Use product-quiz to keep this project's generated question banks local.
```

## Where things live

| Data                          | Location and lifetime                                                                                   |
| ----------------------------- | ------------------------------------------------------------------------------------------------------- |
| Product settings              | `.comprehension/config.json` in the project.                                                            |
| Product question banks        | `.comprehension/cache/` in the project; retained for reuse.                                             |
| Change quizzes and explainers | Temporary session files; cleaned up on graceful shutdown. A crash can leave files for explicit cleanup. |
| Current quiz answers          | Browser storage for reload recovery; not saved into question banks.                                     |
| Runtime and compiled UI       | npm's execution cache when launched by the skills.                                                      |

Installing skills globally does not move `.comprehension/` out of the project. There is no shared server for scores or assessment history.
