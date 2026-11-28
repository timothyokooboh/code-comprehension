import { constants } from 'node:fs';
import { open, realpath } from 'node:fs/promises';
import { resolve, relative, isAbsolute } from 'node:path';
import {
  evidenceLimits,
  type SourceReference,
} from '@code-comprehension/quiz-contract';
const maximumSourceBytes = 2 * 1024 * 1024;
const openingExcerptLines = 30;
export async function readSource(root: string, path: string) {
  if (
    isAbsolute(path) ||
    path.includes('\\') ||
    path.split('/').some((part) => part === '..' || part === '.git')
  )
    throw new Error();
  const target = resolve(root, path);
  const actual = await realpath(target);
  if (actual !== target || relative(root, actual).startsWith('..'))
    throw new Error();
  const file = await open(actual, constants.O_RDONLY | constants.O_NOFOLLOW);
  try {
    const stat = await file.stat();
    if (!stat.isFile() || stat.size > maximumSourceBytes) throw new Error();
    const bytes = Buffer.alloc(maximumSourceBytes + 1);
    let bytesRead = 0;
    while (bytesRead < bytes.length) {
      const part = await file.read(
        bytes,
        bytesRead,
        bytes.length - bytesRead,
        null,
      );
      if (!part.bytesRead) break;
      bytesRead += part.bytesRead;
    }
    if (
      bytesRead > maximumSourceBytes ||
      bytes.subarray(0, bytesRead).includes(0)
    )
      throw new Error();
    return new TextDecoder('utf-8', { fatal: true }).decode(
      bytes.subarray(0, bytesRead),
    );
  } finally {
    await file.close();
  }
}
export function excerpt(content: string, reference: SourceReference) {
  const lines = content.split(/\r?\n/);
  if (lines.at(-1) === '') lines.pop();
  const focus = reference.line ?? 1;
  if (focus > lines.length || (reference.endLine ?? focus) > lines.length)
    return undefined;
  const end =
    reference.endLine ??
    (reference.line ? focus : Math.min(lines.length, openingExcerptLines));
  const startLine = Math.max(1, focus - evidenceLimits.contextLines);
  const last = Math.min(
    lines.length,
    Math.min(end, focus + evidenceLimits.focusLines - 1) +
      evidenceLimits.contextLines,
  );
  const raw = lines.slice(startLine - 1, last).join('\n');
  return {
    focus,
    end,
    startLine,
    lines: raw.slice(0, evidenceLimits.characters).split('\n'),
    truncated: last < end || raw.length > evidenceLimits.characters,
  };
}
