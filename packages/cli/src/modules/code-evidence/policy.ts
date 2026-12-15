import { matchesPrivateName } from './constants.js';

export function isEvidencePath(path: string) {
  if (/^[A-Za-z]:/.test(path) || path.includes('\\') || [...path].some((char) => char < ' '))
    return false;

  return path
    .split('/')
    .every((part) => part !== '' && part !== '.' && part !== '..' && !matchesPrivateName(part));
}
