import type { diagramErrorCodes } from './diagrams/render-diagram.ts';
import type { diagramStates } from './composables/useDiagram.ts';

export type DiagramErrorCode = (typeof diagramErrorCodes)[keyof typeof diagramErrorCodes];

export type DiagramState =
  | { status: typeof diagramStates.loading }
  | { status: typeof diagramStates.ready; url: string }
  | { status: typeof diagramStates.failed; errorCode: DiagramErrorCode };
