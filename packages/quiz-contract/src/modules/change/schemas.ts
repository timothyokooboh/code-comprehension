import { z } from 'zod';

const commitId = z.string().regex(/^[a-f0-9]{40,64}$/);

export const changeComparisonSchema = z.strictObject({
  target: z.string().min(1),
  baseline: commitId,
  head: commitId,
  includesUncommitted: z.boolean(),
  files: z.array(z.string().min(1)),
});
