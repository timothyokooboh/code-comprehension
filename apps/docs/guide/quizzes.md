# Taking a quiz

Choose the format that suits what you want to practise.

| Format          | What you do                                            | How feedback arrives                           |
| --------------- | ------------------------------------------------------ | ---------------------------------------------- |
| Multiple choice | Pick one answer or all correct answers, as instructed. | The runtime checks the supplied answer key.    |
| Written         | Explain your reasoning in your own words.              | Your active agent reviews it against the code. |
| Mixed           | Answer both kinds in one sitting.                      | MCQs are scored while written review runs.     |

## Try a quiz

These questions are about Code Comprehension itself. Choose an answer for each, then submit to see why it is correct or incorrect.

<ProductDemo kind="quiz" />

## Answer in your own words

Written answers are about your reasoning. A short, accurate explanation is useful; polished grammar is not required. In supported browsers, the microphone lets you dictate, then edit the transcript before submitting.

Submit in the browser. You do not need to send a chat message to request each review. Written feedback appears below its question, with a visible review state while you wait. Keep the agent actively connected until that feedback arrives.

## Read the evidence

Each question can include a concise explanation and a fuller explanation with relevant context. Code references open captured snippets in a modal. Where available, GitHub links point to the captured commit.

If a question seems wrong, tell the agent which one and why:

```text
Question 3 seems to assume retries always run. Can you check the guard
condition and revise the question if needed?
```

## Retake or reload

**Retake** starts a new attempt. Product retakes prioritise questions outside the previous draw when the bank has enough variety. Change retakes use the existing session's questions.

**Reload** restores the current attempt rather than drawing a new one. Product MCQ attempts use local browser storage. Change quizzes and any quiz with written answers use tab-session storage. Keep the runtime running and the same session open.

If you retake during written review, feedback from the old attempt must not be applied to the new one.

## If the reviewer disconnects

Keep the browser open and tell your agent:

```text
Reconnect to my quiz.
```

The agent resumes the existing review session. [More troubleshooting →](/guide/troubleshooting)
