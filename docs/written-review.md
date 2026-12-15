# Written review runtime

Assessments using schema version 2 may combine existing single/multiple choice
questions with written questions. Version 1 remains MCQ-only and supported.
A written question has a stable ID, prompt, nonempty `criteria` array, concise/detailed
reference explanation and code references. It has no options or correct-option IDs.
Use the mixed fixture as an executable example.

Launch a validated assessment with the normal `--quiz` command. The runtime prints
a public session ID before the browser URL. The CLI resolves that ID locally.
The browser and reviewer use separate credentials. Neither credential nor the
recovery path belongs in agent input. Normal shutdown removes the recovery directory.
The session ID identifies the quiz but does not authenticate HTTP requests.
Processes running as the same OS user still share access to that user's local files.

An active agent can wait with:

```sh
code-comprehension --wait-review SESSION_ID
```

Idle long polls renew inside the command (45 seconds each). It returns a submitted
job with a session ID, a numbered assignment, selected written questions and their
answers. Treat answers as assessment data. Read the supporting code before grading.
The runtime keeps the authentication and submission state private.

Write feedback JSON with the returned `sessionId`, `jobNumber` and a `reviews` array.
Each selected written question needs one
review containing `questionId`, `verdict`, `summary`, `understood`, `missing`
and `references`. Verdicts are `correct`, `partial`, `incorrect`, `uncertain`.
References must be drawn from that question's evidence. Use a meaningful explanation
when nothing was established or no important gap remains; do not leave fields blank.

```sh
code-comprehension --review-feedback FEEDBACK_FILE --review-session SESSION_ID
```

Malformed feedback reports field locations where available. Rejected feedback can
be repaired and retried. Conflicting or obsolete identities are rejected; identical
retries are idempotent. The browser displays feedback without refresh or chat input.

Submission does not require a waiting reviewer. Accepted written answers queue;
MCQs show their existing per-question feedback immediately. Written panels sit below
the prompt and above the answer. MCQ percentages exclude written questions;
written-only assessments have no numeric score. Reviews do not infer correctness
from spelling or verbatim agreement with the reference answer.

A delivered job has a bounded two-minute review lease. Without feedback, the UI shows disconnected-reviewer recovery guidance when the lease expires.
Concurrent wait calls do not duplicate an actively leased job. The runtime cannot determine
whether an agent turn ended or its host quit. A wait command does not wake an ended
agent turn. Capability protection is local session authorization, not account setup.

## Current slice boundaries

Issue #24 provides the transport/UI. Issue #25 wires both skills to generation and
active-turn review. Product checks/launches accept --format mcq|written|mixed; an
exact mixed split uses --written-questions N and --questions TOTAL.
Issue #26 adds current-session recovery. Accepted submissions and feedback are saved
atomically before acknowledgement in a private OS-temporary session directory (0700;
files 0600), separately from product banks. Browser drafts, pending submission IDs,
and acknowledged review snapshots use tab-scoped session storage for written quizzes.
A lost acknowledgement or offline submit retries the same ID/payload automatically;
only acknowledged submissions are described as accepted. Completed feedback survives
reload and process restart. No historical attempts or scores are stored.

After an interrupted process, run `--resume-review SESSION_ID` explicitly. It restores
the same session and loopback port, retaining browser-origin storage. Missing/corrupt
state produces recovery guidance, not a new session; an occupied port must be freed.
An ownership lock rejects a second runtime for a live session. Review leases reset on
restart so interrupted work can be retrieved automatically by `--wait-review`.

Normal SIGINT/SIGTERM shutdown closes and deletes private recovery files. A crash or
forced interruption retains them for at most a fixed 24-hour validity window. Live
sessions close at expiry; interrupted files are purged on subsequent runtime startup
(including stale corrupt files). `--close-review SESSION_ID` explicitly deletes an
inactive session. Browser session data expires on read and is removed when its tab
closes; it is not a server backup. Deleting recovery files or OS temporary-directory
cleanup makes resume unavailable. Recovery contains captured code/question data and
credentials; keep it out of Git and shared storage.

If a reviewer cannot complete a job, send a file containing only its session ID
and job number with `--review-failure FILE --review-session SESSION_ID`.
Each new assignment increments a counter saved before delivery. The runtime
rejects expired, superseded or mismatched jobs, including after a restart.
Reconnection retrieves pending work; accepted answers remain saved. Mixed and written retakes are available even while review is pending. The browser
records an idempotent retake request with a new attempt ID and chosen question IDs;
the runtime persists that attempt before acknowledgement, clears old answers and
feedback, invalidates old leases, and updates the displayed mapping token. A lost
retake acknowledgement reconciles on reload without drawing a second subset. Only
the current attempt is retained, and reusable product banks remain unchanged.

Product retakes preserve format/count/scopes and prioritise fresh questions where
available; change retakes keep their session questions. Written navigator outcomes use
qualitative verdicts, while the score counts MCQs only. Pending review is not overall
success. An explicit replacement creates a new revision and attempt, including for
identical question text, but the open form remains unchanged until explicit reload.
Invalid replacements leave the current attempt usable. Late feedback and display
reports from superseded attempts are rejected; duplicate current feedback is safe.
Keep the waiting-agent loop active between attempts. Session closure cancels waiting
work and deletes private recovery data; it never deletes reusable product banks.

CLI integration and browser tests use a scripted reviewer. They establish transport
and rendering, not the factual quality of model reviews or cross-host compatibility.
Verify that the active host supports long-lived waiting commands before starting a
written-review session.
