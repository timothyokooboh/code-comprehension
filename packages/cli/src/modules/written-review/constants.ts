import { tmpdir } from 'node:os';
import { join } from 'node:path';

export const recoveryRoot = join(
  tmpdir(),
  `comprehension-sessions-${process.getuid?.() ?? 'local'}`,
);

export const sessionName = 'session.json';
export const lockName = 'runtime.lock';

export const recoveryVersion = 2;
