import { execFile } from 'node:child_process';
import { release } from 'node:os';
import { promisify } from 'node:util';
import { runtimeLoopbackHost, explainerRoute } from '@code-comprehension/quiz-contract';
import { browserLaunchers } from './constants.js';

const execute = promisify(execFile);

export function browserCommand(address: string, platform = process.platform, kernel = release()) {
  const { origin, port } = new URL(address);
  if (
    !port ||
    origin !== 'http://' + runtimeLoopbackHost + ':' + port ||
    (address !== origin && address !== origin + explainerRoute)
  )
    throw new Error();

  if (platform === 'darwin') return { command: browserLaunchers.mac, args: [address] };
  if (platform === 'win32')
    return { command: browserLaunchers.windows, args: [browserLaunchers.windowsHandler, address] };
  if (platform === 'linux' && /microsoft/i.test(kernel))
    return { command: browserLaunchers.wsl, args: [address] };

  return { command: browserLaunchers.linux, args: [address] };
}

export async function openLocalBrowser(address: string) {
  const { command, args } = browserCommand(address);
  await execute(command, args, { shell: false, windowsHide: true });
}
