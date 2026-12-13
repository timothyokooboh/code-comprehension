export const colorTokens = {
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

export const numberTokens = {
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

export const explainerErrors = {
  unavailable: 'explainer_unavailable',
  invalid: 'explainer_invalid',
} as const;

export const requestTimeoutMs = 5_000;

export const seekStepSeconds = 0.1;

export const captionWidth = 1120;
export const entranceSeconds = 0.24;
export const exitSeconds = 0.24;
export const risePixels = 8;
export const maxRevealFraction = 0.35;
export const captionY = 178;
export const initialWordGapSeconds = 0.105;
export const minimumWordGapSeconds = 0.06;
export const wordGapAccelerationSeconds = 0.002;
export const punctuationPauseSeconds = 0.065;

export const presentation = { width: 1280, height: 480, fps: 30 };

export const travelSeconds = 0.65;

export const explainerStates = {
  loading: 'loading',
  ready: 'ready',
  failed: 'failed',
} as const;

export const loadingTimeoutMs = 15_000;

export const rowHeight = 36;

export const playbackSpeeds = [0.5, 1, 1.5, 2];
export const defaultPlaybackSpeed = 1;
