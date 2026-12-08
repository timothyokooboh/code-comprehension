# Runtime

Read [runtime-bootstrap.md](runtime-bootstrap.md) to resolve the pinned npm runtime
and verify prerequisites before using these commands.

- `--prepare-change --repo PATH --target REF [--baseline REF]`: returns `prepared` with
  `directory`, `diffPath`, `explainerPath`, `comparison`, `snapshot`, or `no_changes`.
- `--validate-change-explainer DIRECTORY`: validates `explainer.json`, its preparation
  metadata, and unchanged comparison. Nonzero status includes actionable field paths;
  repairable content stays available.
- `--change-explainer DIRECTORY [--no-open] [--port NUMBER]`: revalidates and launches
  the loopback viewer. Graceful shutdown/expiry removes temporary prepared content.
- `--discard-change DIRECTORY`: removes a valid managed preparation directory.

Use one action at a time; comparison flags apply only to preparation. The generic
`--explainer FILE` path cannot replace the prepared change workflow: it does not check
current Git evidence. Browser playback needs no active agent turn after launch.
