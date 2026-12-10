import type { z } from 'zod';
import type { beatVisualSchema, sceneVisualSchema } from '../schemas.ts';
export type SceneVisual = z.infer<typeof sceneVisualSchema>;
export type BeatVisual = z.infer<typeof beatVisualSchema>;
