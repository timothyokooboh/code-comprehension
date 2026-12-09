# Troubleshooting

## The slash command is missing

Ask for the skill by name:

```text
Use product-explainer to explain the general system architecture.
```

Check that the installer selected this agent and the intended skills. If the agent has not discovered a new installation, start a fresh chat or restart it. Command discovery depends on the agent.

## The browser did not open

Open the local URL printed by the runtime on the same machine. Keep the runtime process running while you use the page. A stopped server cannot serve a new session or review request.

## The written reviewer disconnected

Leave the quiz open and send:

```text
Reconnect to my quiz.
```

An open agent window alone does not mean the reviewer is waiting. The agent needs an active turn running the review workflow. The runtime cannot restart that turn by itself.

## A bank needs review after code changes

Let the agent inspect the changed source and check the affected questions. It will retain supported content or generate a replacement. Avoid editing cache fingerprints to force reuse: they help prevent questions about old behaviour.

## The runtime will not start

Check your environment:

```sh
node --version
npm --version
git --version
```

Node must be at least 24.13.0. Initial npm downloads need internet access. Ask the agent to show the launch error if those checks pass.

## I still see an older interface

[Update the installed skills](/guide/quick-start#keep-the-skills-up-to-date), then start a fresh agent chat and request a new session. Refreshing an existing tab keeps the runtime that launched it.

If the agent reports that a newly released runtime is unavailable, wait a few minutes and retry. npm can take time to make an accepted release available for download.

## Dictation is unavailable or inaccurate

Speech recognition depends on browser support and microphone permission. You can always type instead. Edit a transcript before submission if it changes your meaning; dictation can mishear technical terms.

## Still stuck?

[Open an issue](https://github.com/timothyokooboh/code-comprehension/issues) with the skill name, runtime version, agent, operating system, and error message. Include steps to reproduce it. Remove private code and answers from anything you share publicly.
