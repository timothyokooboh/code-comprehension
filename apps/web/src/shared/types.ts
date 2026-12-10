import type { diagramErrorCodes, diagramStates } from './constants.ts';

export type DiagramErrorCode = (typeof diagramErrorCodes)[keyof typeof diagramErrorCodes];

export type DiagramState =
  | { status: typeof diagramStates.loading }
  | { status: typeof diagramStates.ready; url: string }
  | { status: typeof diagramStates.failed; errorCode: DiagramErrorCode };
