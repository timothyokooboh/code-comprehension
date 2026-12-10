const colorTokens = {
  mono: '--font-mono',
  secondary: '--color-flow-secondary',
  background: '--color-flow-background',
  paper: '--color-flow-paper',
  ink: '--color-flow-ink',
  muted: '--color-flow-muted',
  line: '--color-flow-line',
  active: '--color-flow-active',
  accent: '--color-flow-accent',
  action: '--color-flow-action',
  font: '--font-flow',
} as const;
const numberTokens = {
  editorSize: '--flow-editor-size',
  editorLineHeight: '--flow-editor-line-height',
  statusSize: '--flow-status-size',
  samplingSize: '--flow-sampling-size',
  cardRadius: '--flow-card-radius',
  trayRadius: '--flow-tray-radius',
  rowRadius: '--flow-row-radius',
  nodeRadius: '--flow-node-radius',
  actionRadius: '--flow-action-radius',
  inputRadius: '--flow-input-radius',
  titleSize: '--flow-title-size',
  captionSize: '--flow-caption-size',
  captionLineHeight: '--flow-caption-line-height',
  nodeSize: '--flow-node-size',
  demoTitleSize: '--flow-demo-title-size',
  demoBodySize: '--flow-demo-body-size',
  demoLineHeight: '--flow-demo-line-height',
  actionSize: '--flow-action-size',
  windowLabelSize: '--flow-window-label-size',
} as const;

export type ExplainerTheme = Readonly<
  Record<keyof typeof colorTokens, string> & Record<keyof typeof numberTokens, number>
>;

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
