import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
const execute = promisify(execFile);
const gitTimeoutMs = 2000;
const maximumReachabilityChecks = 32;
const gitOutputBytes = 4 * 1024 * 1024;
export async function git(repo: string, args: string[]) {
  const result = await execute('git', ['-C', repo, ...args], {
    timeout: gitTimeoutMs,
    maxBuffer: gitOutputBytes,
    env: {
      ...process.env,
      GIT_TERMINAL_PROMPT: '0',
      GIT_SSH_COMMAND: 'ssh -oBatchMode=yes -oConnectTimeout=3',
    },
  });
  return result.stdout;
}
/** Only GitHub origin URLs produce links; network failure simply omits the action. */
export async function publishedRepository(repo: string, commit: string) {
  try {
    const remote = (await git(repo, ['remote', 'get-url', 'origin'])).trim();
    const match =
      /^(?:https:\/\/github\.com\/|git@github\.com:|ssh:\/\/git@github\.com\/)([\w.-]+)\/([\w.-]+?)(?:\.git)?$/.exec(
        remote,
      );
    if (!match) return undefined;
    const tips = (await git(repo, ['ls-remote', '--heads', '--tags', 'origin']))
      .split('\n')
      .map((line) => line.split('\t')[0])
      .filter((value): value is string =>
        Boolean(value && /^[a-f0-9]{40,64}$/.test(value)),
      );
    if (tips.includes(commit))
      return `https://github.com/${match[1]}/${match[2]}`;
    for (const tip of [...new Set(tips)].slice(0, maximumReachabilityChecks)) {
      try {
        await git(repo, ['merge-base', '--is-ancestor', commit, tip!]);
        return `https://github.com/${match[1]}/${match[2]}`;
      } catch {
        /* A remote tip may not be available locally. */
      }
    }
  } catch {
    /* Offline or unsupported remotes retain local snippets. */
  }
  return undefined;
}
