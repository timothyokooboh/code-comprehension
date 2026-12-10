# Update the skills

Installed skills do not update themselves. From your project directory, run:

```sh
npx skills update
```

Choose the installation scope when prompted. This checks all installed skills, including other skills you have installed.

For global installations only:

```sh
npx skills update -g
```

To update only the four Code Comprehension skills:

```sh
npx skills update change-quiz change-explainer product-quiz product-explainer
```

Add `-p` for this project only, or `-g` for global installations. You can check for updates without installing them with `npx skills check`. See the [Skills CLI reference](https://github.com/vercel-labs/skills/blob/main/docs/commands.md#skills-update) for more options.

## The runtime follows the skills

Each skill specifies a matching runtime version. Updating the skills picks up that version; on your next launch, the agent uses `npx` to download it if needed. You do not need to install the runtime separately or add it to your project's dependencies.

Version **0.1.8** supports **Node.js 18.20.0 and newer**.

<div class="docs-banner">

Start a fresh agent chat after updating, then request a new quiz or explainer. Already-open sessions keep their original runtime. Refreshing the browser tab does not upgrade them.

</div>
