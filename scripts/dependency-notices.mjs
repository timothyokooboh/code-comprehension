import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { projectRoot, output } from './constants.ts';

function packageDirectory(input) {
  const parts = input.split('/');
  const start = parts.lastIndexOf('node_modules') + 1;

  if (!start) return;
  const end = start + (parts[start].startsWith('@') ? 2 : 1);

  return resolve(projectRoot, ...parts.slice(0, end));
}

async function notice(directory) {
  const files = await readdir(directory);
  const licenses = files.filter((name) => /^(licen[cs]e|notice)(\..+)?$/i.test(name)).sort();
  const { name, version, license } = JSON.parse(
    await readFile(join(directory, 'package.json'), 'utf8'),
  );
  const texts = await Promise.all(licenses.map((file) => readFile(join(directory, file), 'utf8')));

  return { name, version, text: [name + '@' + version, license, ...texts].join('\n') };
}

export async function writeDependencyNotices(inputs) {
  const directories = new Set(Object.keys(inputs).map(packageDirectory).filter(Boolean));
  const notices = await Promise.all([...directories].map(notice));

  const dependencies = Object.fromEntries(
    notices.map(({ name, version }) => [name, version]).sort(),
  );
  if (Object.keys(dependencies).length !== notices.length)
    throw new Error('Duplicate bundled dependency versions require separate audit entries.');

  await Promise.all([
    writeFile(
      new URL('THIRD-PARTY-NOTICES.txt', output),
      notices
        .map((item) => item.text)
        .sort()
        .join('\n\n'),
    ),
    writeFile(
      new URL('runtime-dependencies.json', output),
      JSON.stringify({ private: true, dependencies }, null, 2) + '\n',
    ),
  ]);
}
