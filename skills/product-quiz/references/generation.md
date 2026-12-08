<!-- Generated from docs/agents/quiz-generation.md by scripts/sync-skill-references.mjs. -->

# Shared question-generation guidance

This guidance applies to change and product assessment content. A change quiz asks what
changed; a product quiz asks how the current system works. Ground both in current
code and attach repository-relative source paths, with line numbers when useful.

Ask for predictions, consequences, failure scenarios, or relationships. Distractors
should represent plausible misunderstandings, not trick wording or filename recall.
Every correct option must be supported by the evidence. For multiple-answer questions,
use at least two correct options; missing any correct option or selecting an incorrect
one earns no credit. Do not make questions ambiguous to manufacture difficulty.

## Distractors that test codebase knowledge

Where the code supports it, make incorrect options plausible alternative behaviours
an experienced engineer could reasonably expect. Vary the relevant mechanism: which
state owns a value, when validation occurs, what persists, which fallback wins, or
what happens on failure. Establish why each distractor is wrong from the actual code.

Before accepting a question, try answering it without consulting the code. If general
engineering judgement alone eliminates every distractor, revise the scenario or
options so the answer depends on this implementation. Keep options comparable in
length, specificity, and tone; avoid making only the correct answer carefully qualified
while the others describe obviously reckless or unrelated behaviour.

For example, when asking what count a revised quiz uses, plausible alternatives might
be the running session's count, the latest project default, or a fresh runtime default.
Use these only when the question makes the conditions clear and code establishes the
answer. Review multiple-answer options independently under the same standard.

Preserve fairness: do not invent supported-looking features, add trick wording, or
make options overlap ambiguously to increase difficulty. If a small change cannot
support useful distractors, use a simpler honest question or omit it rather than pad.

## Explanations

- `concise`: the answer and its key reason.
- `detailed`: a short paragraph, typically 2–4 sentences, adding useful context about
  how the behaviour works and why the choice matters. Include a trade-off, consequence,
  or failure scenario when helpful. Do not force every category or paraphrase the
  concise version. Do not invent rationale or implementation details.

Example, only when supported by the repository:

**Concise:** Reuse the idempotency key to prevent duplicate payments.

**Detailed:** A timeout does not mean the provider rejected the payment; it may have
processed it before the response was lost. Reusing the same key lets the provider
recognise the retry. A new key could create a second payment.

Before validation, review each pair: does the detailed text add a causal explanation
or useful context the concise text lacks? Is that extra context supported by the cited
code? Remove filler rather than meeting a word quota. Structural validation cannot
establish factual correctness or explanation quality.

Use diagrams only when they clarify an actual relationship or flow. Optional Mermaid
source should be small, readable, and based on the same evidence. Explain unsupported
or uncertain behaviour instead of inventing an answer, test result, assumption, or
future PR. Distinguish tests you read from tests actually executed.

### Supporting code excerpts

Prefer focused references with `path`, `line`, optional inclusive `endLine`, and an
optional `description` (up to 160 characters) stating what that code supports. Verify
both ends against the current evidence. The viewer captures up to 40 selected lines
plus context. Path-only references show an opening excerpt, so provide line numbers
when the relevant behaviour is deeper in a file.

The runtime captures real source snippets when it loads the assessment. Author only
reference metadata, never `codeEvidence` or reproduced source. Local snapshots remain
fixed for the active session and its recovery. GitHub links are available only for
published commits whose file contents match the local snapshot; an absent link does
not prevent local review. For written feedback, copy the supporting question reference
including its range, rather than inventing new paths or ranges.
