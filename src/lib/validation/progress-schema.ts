import { z } from "zod";

export const ExamAnswerRecordSchema = z.object({
  questionId: z.string(),
  selectedOptionIndex: z.number().optional(),
  textAnswer: z.string().optional(),
  blankAnswers: z.record(z.string(), z.string()).optional(),
  flagged: z.boolean(),
  selfRubricScore: z.number().optional(),
});

export const ChapterBreakdownSchema = z.object({
  chapterId: z.string(),
  chapterNumber: z.number(),
  totalQuestions: z.number(),
  autoGradedQuestions: z.number(),
  autoCorrect: z.number(),
  earnedPoints: z.number(),
  maxPoints: z.number(),
});

export const ExamResultSchema = z.object({
  id: z.string(),
  title: z.string(),
  submittedAt: z.number(),
  durationUsedSeconds: z.number(),
  totalQuestions: z.number(),
  autoGradedCount: z.number(),
  autoCorrectCount: z.number(),
  manualReviewCount: z.number(),
  earnedAutoPoints: z.number(),
  maxAutoPoints: z.number(),
  maxTotalPoints: z.number(),
  percentageAuto: z.number(),
  answers: z.record(z.string(), ExamAnswerRecordSchema),
  questionIds: z.array(z.string()),
  chapterBreakdown: z.array(ChapterBreakdownSchema),
});

export const PracticeAttemptSchema = z.object({
  questionId: z.string(),
  chapterId: z.string(),
  isCorrect: z.boolean().nullable(),
  attemptedAt: z.number(),
});

export const ProgressExportSchema = z.object({
  version: z.literal(1),
  exportedAt: z.number(),
  completedChapters: z.array(z.string()),
  completedCheckpoints: z.record(z.string(), z.boolean()),
  practiceAttempts: z.record(z.string(), PracticeAttemptSchema),
  bookmarkedChapters: z.array(z.string()),
  bookmarkedQuestions: z.array(z.string()),
  examHistory: z.array(ExamResultSchema),
  preferences: z.object({
    fontSize: z.enum(["normal", "comfortable"]),
    showWalkthroughExpanded: z.boolean(),
  }),
});

export type ProgressExportPayload = z.infer<typeof ProgressExportSchema>;
