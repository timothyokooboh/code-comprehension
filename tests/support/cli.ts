import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawn, spawnSync } from 'node:child_process';
import { once } from 'node:events';
import { fileURLToPath } from 'node:url';

export const cliNode = process.env.TEST_CLI_NODE ?? process.execPath;

export const cliEntry =
  process.env.TEST_CLI_ENTRY ??
  fileURLToPath(new URL('../../packages/cli/dist/index.js', import.meta.url));

export async function launchCli(args: string[] = [], env: NodeJS.ProcessEnv = process.env) {
  const child = spawn(cliNode, [cliEntry, '--no-open', ...args], {
    stdio: ['ignore', 'pipe', 'pipe'],
    env,
  });
  const exited = once(child, 'exit');
  let output = '';
  child.stderr.on('data', (chunk) => {
    output += chunk.toString();
  });

  try {
    const url = await new Promise<string>((resolve, reject) => {
      const timeout = setTimeout(
        () => reject(new Error(`CLI startup timed out: ${output}`)),
        5_000,
      );
      child.once('error', reject);
      child.once('exit', () => {
        clearTimeout(timeout);
        reject(new Error(`CLI exited before starting: ${output}`));
      });
      child.stdout.on('data', (chunk) => {
        output += chunk.toString();
        const address = output.match(/http:\/\/127\.0\.0\.1:\d+/)?.[0];

        if (address) {
          clearTimeout(timeout);
          resolve(address);
        }
      });
    });

    return {
      url,
      get reviewSession() {
        return output.match(/Review session: (.+)/)?.[1];
      },
      get recoveryFile() {
        const id = output.match(/Review session: ([a-f0-9-]{36})/)?.[1];
        if (!id) throw new Error('Missing public session ID');

        return join(
          tmpdir(),
          `comprehension-sessions-${process.getuid?.() ?? 'local'}`,
          id,
          'session.json',
        );
      },
      async stop(signal: NodeJS.Signals = 'SIGTERM') {
        child.kill(signal);
        await exited;
      },
    };
  } catch (error) {
    child.kill();
    await exited;

    throw error;
  }
}

export function runCli(args: string[], env: NodeJS.ProcessEnv = process.env) {
  return spawnSync(cliNode, [cliEntry, ...args], { encoding: 'utf8', timeout: 5_000, env });
}
