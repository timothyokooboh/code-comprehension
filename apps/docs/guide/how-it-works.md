# How it works

Your coding agent does the reading and reasoning. The CLI runs a local server. The browser gives you a place to learn and answer questions.

<div class="learning-flow" role="group" aria-label="Content flows from your agent through the runtime to your browser">
  <div class="flow-step"><strong>Your agent</strong><span>Reads code and tests.<br>Writes the learning content.</span></div>
  <span class="flow-arrow" aria-hidden="true">→</span>
  <div class="flow-step"><strong>Local runtime</strong><span>Validates the data.<br>Serves the interface.</span></div>
  <span class="flow-arrow" aria-hidden="true">→</span>
  <div class="flow-step"><strong>Your browser</strong><span>Plays walkthroughs.<br>Collects answers and shows feedback.</span></div>
</div>

## What keeps it grounded?

The agent inspects implementation and supporting tests, then attaches code references. The runtime rejects malformed data and checks source validity at launch where the workflow requires it. Validation cannot prove that an explanation is true: use the references to inspect a claim, and ask the agent about anything that seems wrong.

A launched session shows captured content. It does not update itself as you edit the code. Start a fresh request when you want an explanation of the latest changes.

## Where written review happens

<div class="learning-flow" role="group" aria-label="Written review: submit in the browser, send through the runtime, review by the agent, return feedback to the browser">
  <div class="flow-step"><strong>Submit</strong><span>The browser sends your answers to the runtime.</span></div>
  <span class="flow-arrow" aria-hidden="true">→</span>
  <div class="flow-step"><strong>Review</strong><span>The waiting agent checks your reasoning against the code.</span></div>
  <span class="flow-arrow" aria-hidden="true">→</span>
  <div class="flow-step"><strong>Read feedback</strong><span>The runtime returns the review to your browser.</span></div>
</div>

The runtime does not call a model itself. An active agent turn handles written review. If that turn ends, [reconnect through chat](/guide/troubleshooting#the-written-reviewer-disconnected).

## What gets installed or saved?

The npm runtime includes the compiled browser interface. Your project does not need Vue or the other UI dependencies installed. The server listens on `127.0.0.1`, your own machine.

Product banks and settings live under `.comprehension/` in the project. Change sessions and explainers use temporary files. There is no team dashboard or score history. [See storage and configuration →](/guide/configuration)

Your agent's handling of source code depends on its provider and settings. Browser dictation may also use the browser provider's speech service.
