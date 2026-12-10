import { z } from 'zod';
import { sourceReferenceSchema, evidenceListSchema } from '../code-evidence/schemas.ts';
export { sourceReferenceSchema } from '../code-evidence/schemas.ts';
import { changeComparisonSchema } from '../change/schemas.ts';

export const questionCountSchema = z.number().int().positive();
export const quizSchemaVersion = 1;
export const writtenQuizSchemaVersion = 2;
export const quizPath = '/api/quiz';
export const questionTypes = {
  single: 'single',
  multiple: 'multiple',
  written: 'written',
} as const;
export const questionFormats = { mcq: 'mcq', written: 'written', mixed: 'mixed' } as const;
export const questionFormatSchema = z.enum(questionFormats);
export type QuestionFormat = z.infer<typeof questionFormatSchema>;
export const assessmentTypes = { change: 'change', product: 'product' } as const;
export const quizIssueCodes = {
  duplicateId: 'duplicate_id',
  unknownAnswer: 'unknown_answer',
  invalidSelectionGroup: 'invalid_selection_group',
  answerCount: 'answer_count',
} as const;

const minimumOptions = 2;
const minimumMultipleAnswers = 2;
const text = z.string().trim().min(1);
const identifier = text.regex(/^[a-zA-Z0-9_-]+$/);
const optionSchema = z.strictObject({ id: identifier, text });

const mcqQuestionSchema = z
  .strictObject({
    id: identifier,
    type: z.enum([questionTypes.single, questionTypes.multiple]),
    prompt: text,
    options: z.array(optionSchema).min(minimumOptions),
    correctOptionIds: z.array(identifier).min(1),
    explanation: z.strictObject({ concise: text, detailed: text }),
    references: z.array(sourceReferenceSchema).min(1),
    diagram: z.strictObject({ format: z.literal('mermaid'), source: text }).optional(),
  })
  .superRefine((question, context) => {
    const optionIds = question.options.map((option) => option.id);
    if (new Set(optionIds).size !== optionIds.length) {
      context.addIssue({
        code: 'custom',
        path: ['options'],
        params: { reason: quizIssueCodes.duplicateId },
      });
    }
    if (new Set(question.correctOptionIds).size !== question.correctOptionIds.length) {
      context.addIssue({
        code: 'custom',
        path: ['correctOptionIds'],
        params: { reason: quizIssueCodes.duplicateId },
      });
    }
    if (question.correctOptionIds.some((id) => !optionIds.includes(id))) {
      context.addIssue({
        code: 'custom',
        path: ['correctOptionIds'],
        params: { reason: quizIssueCodes.unknownAnswer },
      });
    }
    const validCount =
      question.type === questionTypes.single
        ? question.correctOptionIds.length === 1
        : question.correctOptionIds.length >= minimumMultipleAnswers;
    if (!validCount) {
      context.addIssue({
        code: 'custom',
        path: ['correctOptionIds'],
        params: { reason: quizIssueCodes.answerCount },
      });
    }
  });

export const writtenQuestionSchema = z.strictObject({
  id: identifier,
  type: z.literal(questionTypes.written),
  prompt: text,
  criteria: z.array(text).min(1),
  explanation: z.strictObject({ concise: text, detailed: text }),
  references: z.array(sourceReferenceSchema).min(1),
  diagram: z.strictObject({ format: z.literal('mermaid'), source: text }).optional(),
});
const questionSchema = z.discriminatedUnion('type', [mcqQuestionSchema, writtenQuestionSchema]);

export const quizSchema = z
  .strictObject({
    schemaVersion: z.union([z.literal(quizSchemaVersion), z.literal(writtenQuizSchemaVersion)]),
    codeEvidence: evidenceListSchema.optional(),
    runtimeRevision: z.uuid().optional(),
    attemptRevision: z.uuid().optional(),
    id: identifier,
    type: z.enum(assessmentTypes),
    title: text,
    scope: z.array(text).min(1),
    comparison: changeComparisonSchema.optional(),
    selectionGroups: z.array(z.array(identifier).min(1)).min(1).optional(),
    selectionSize: questionCountSchema.optional(),
    selectionFormat: questionFormatSchema.optional(),
    writtenCount: questionCountSchema.optional(),
    questions: z.array(questionSchema).min(1),
  })
  .superRefine((quiz, context) => {
    for (const [index, group] of (quiz.selectionGroups ?? []).entries()) {
      if (
        new Set(group).size !== group.length ||
        group.some((id) => !quiz.questions.some((question) => question.id === id))
      ) {
        context.addIssue({
          code: 'custom',
          path: ['selectionGroups', index],
          params: { reason: quizIssueCodes.invalidSelectionGroup },
        });
      }
    }
    if (quiz.selectionFormat === questionFormats.mixed && quiz.writtenCount === undefined) {
      context.addIssue({ code: 'custom', path: ['writtenCount'] });
    }
    if (
      (quiz.selectionFormat === questionFormats.mcq &&
        quiz.questions.some((question) => question.type === questionTypes.written)) ||
      (quiz.selectionFormat === questionFormats.written &&
        quiz.questions.some((question) => question.type !== questionTypes.written))
    ) {
      context.addIssue({ code: 'custom', path: ['selectionFormat'] });
    }
    if (quiz.writtenCount !== undefined) {
      const count = Math.min(quiz.selectionSize ?? quiz.questions.length, quiz.questions.length);
      const written = quiz.questions.filter(
        (question) => question.type === questionTypes.written,
      ).length;
      if (
        quiz.selectionFormat !== questionFormats.mixed ||
        quiz.writtenCount >= count ||
        quiz.writtenCount > written ||
        count - quiz.writtenCount > quiz.questions.length - written
      ) {
        context.addIssue({ code: 'custom', path: ['writtenCount'] });
      }
    }
    const seen = new Set<string>();
    quiz.questions.forEach((question, index) => {
      if (quiz.schemaVersion === quizSchemaVersion && question.type === questionTypes.written) {
        context.addIssue({ code: 'custom', path: ['schemaVersion'] });
      }
      if (seen.has(question.id)) {
        context.addIssue({
          code: 'custom',
          path: ['questions', index, 'id'],
          params: { reason: quizIssueCodes.duplicateId },
        });
      }
      seen.add(question.id);
    });
  });

export type Quiz = z.infer<typeof quizSchema>;
export type Question = Quiz['questions'][number];
export type QuizValidationIssue = z.core.$ZodIssue;

export type WrittenQuestion = z.infer<typeof writtenQuestionSchema>;
export type McqQuestion = z.infer<typeof mcqQuestionSchema>;
