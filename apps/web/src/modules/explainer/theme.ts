import { colorTokens, numberTokens } from './constants.ts';
import type { ExplainerTheme } from './types.ts';

// One immutable snapshot per player. Canvas frames never read the DOM or own a second palette.
export function readExplainerTheme(element: HTMLElement): ExplainerTheme {
  const style = getComputedStyle(element);
  const read = (token: string) => style.getPropertyValue(token).trim();
  const colors = Object.fromEntries(
    Object.entries(colorTokens).map(([key, token]) => [key, read(token)]),
  );
  const numbers = Object.fromEntries(
    Object.entries(numberTokens).map(([key, token]) => [key, Number(read(token))]),
  );

  return Object.freeze({ ...colors, ...numbers }) as ExplainerTheme;
}
