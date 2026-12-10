import type { z } from 'zod';
import type { explainerSchema, beatVisualSchema, sceneVisualSchema } from './schemas.ts';

export type Explainer = z.infer<typeof explainerSchema>;

export type ExplainerScene = Explainer['scenes'][number];

export type SceneVisual = z.infer<typeof sceneVisualSchema>;

export type BeatVisual = z.infer<typeof beatVisualSchema>;
