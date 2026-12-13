import {
  reviewRetakeSchema,
  reviewSessionSchema,
  reviewSnapshotSchema,
  reviewSubmissionSchema,
  reviewTimings,
  type ReviewRetake,
  type ReviewSession,
  type ReviewSnapshot,
  type ReviewSubmission,
} from '@code-comprehension/quiz-contract';
import { reviewStorageKey } from '../constants.ts';

export function createReviewStorage(revision: string | undefined) {
  function clear() {
    try {
      sessionStorage.removeItem(reviewStorageKey);
    } catch {
      /* Storage may be unavailable. */
    }
  }

  function read() {
    try {
      const value = JSON.parse(sessionStorage.getItem(reviewStorageKey) ?? 'null');
      const session = reviewSessionSchema.safeParse(value?.session);
      const pending = value?.pending ? reviewSubmissionSchema.parse(value.pending) : undefined;
      const retake = value?.retake ? reviewRetakeSchema.parse(value.retake) : undefined;
      const snapshot = value?.snapshot ? reviewSnapshotSchema.parse(value.snapshot) : null;

      if (
        !session.success ||
        typeof value.expiresAt !== 'number' ||
        value.expiresAt <= Date.now() ||
        session.data.revision !== revision
      ) {
        clear();

        return null;
      }

      return { session: session.data, pending, retake, snapshot, expiresAt: value.expiresAt };
    } catch {
      clear();

      return null;
    }
  }

  const saved = read();
  const expiresAt = saved?.expiresAt ?? Date.now() + reviewTimings.retentionMs;

  return {
    saved,
    clear,
    write(
      session: ReviewSession,
      pending: ReviewSubmission | undefined,
      snapshot: ReviewSnapshot | null,
      retake?: ReviewRetake,
    ) {
      try {
        sessionStorage.setItem(
          reviewStorageKey,
          JSON.stringify({ expiresAt, session, pending, snapshot, retake }),
        );

        return true;
      } catch {
        return false;
      }
    },
  };
}
