import type { z } from 'zod';
import type {
  mcqQuestionSchema,
  questionFormatSchema,
  quizSchema,
  writtenQuestionSchema,
} from './schemas.ts';
import type { scoreQuiz } from './scoring.ts';

export type QuestionFormat = z.infer<typeof questionFormatSchema>;

export type Quiz = z.infer<typeof quizSchema>;

export type Question = Quiz['questions'][number];

export type QuizValidationIssue = z.core.$ZodIssue;

export type WrittenQuestion = z.infer<typeof writtenQuestionSchema>;

export type McqQuestion = z.infer<typeof mcqQuestionSchema>;

export type Answers = ReadonlyMap<string, readonly string[]>;

export type QuizResult = ReturnType<typeof scoreQuiz>;
