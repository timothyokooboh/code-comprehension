# Update the skills

Installed skills do not update themselves. From your project directory, run:

```sh
npx skills update change-quiz change-explainer product-quiz product-explainer
```

Choose the project or global installation you want to update. To check for updates first, use `npx skills check`. See the [Skills CLI commands](https://github.com/vercel-labs/skills/blob/main/docs/commands.md#skills-update) for the available options.

Each skill specifies a matching runtime version. On your next request, the agent runs that version through `npx`, which downloads it if needed. You do not need to reinstall the runtime yourself or add it to your project.

Start a fresh agent chat after updating so it reads the new instructions, then launch a new quiz or walkthrough. An already-open session keeps its original runtime; refreshing its browser tab does not upgrade it.
