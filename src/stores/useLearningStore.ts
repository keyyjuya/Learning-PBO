"use client";

import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import type {
  ActiveExamSession,
  ExamAnswerRecord,
  ExamResult,
  LearningPreferences,
  PracticeAttempt,
} from "@/types/curriculum";
import {
  ProgressExportSchema,
  type ProgressExportPayload,
} from "@/lib/validation/progress-schema";

interface LearningState {
  hasHydrated: boolean;
  completedChapters: string[];
  lastVisitedChapter: string | null;
  completedCheckpoints: Record<string, boolean>;
  practiceAttempts: Record<string, PracticeAttempt>;
  bookmarkedChapters: string[];
  bookmarkedQuestions: string[];
  activeExamSession: ActiveExamSession | null;
  examHistory: ExamResult[];
  preferences: LearningPreferences;

  setHasHydrated: (val: boolean) => void;
  setLastVisitedChapter: (slug: string) => void;
  toggleChapterCompleted: (chapterId: string) => void;
  markChapterCompleted: (chapterId: string) => void;
  markCheckpointCompleted: (checkpointId: string, passed: boolean) => void;
  recordPracticeAttempt: (attempt: PracticeAttempt) => void;
  toggleBookmarkChapter: (chapterId: string) => void;
  toggleBookmarkQuestion: (questionId: string) => void;

  startExamSession: (session: ActiveExamSession) => void;
  updateExamAnswer: (questionId: string, patch: Partial<ExamAnswerRecord>) => void;
  setExamCurrentIndex: (index: number) => void;
  clearActiveExamSession: () => void;
  saveExamResult: (result: ExamResult) => void;
  updateExamSelfRubric: (resultId: string, questionId: string, score: number) => void;

  updatePreferences: (patch: Partial<LearningPreferences>) => void;
  exportProgressJson: () => string;
  importProgressJson: (rawJson: string) => { ok: boolean; error?: string };
  resetAllProgress: () => void;
}

const DEFAULT_PREFERENCES: LearningPreferences = {
  fontSize: "normal",
  showWalkthroughExpanded: true,
};

export const useLearningStore = create<LearningState>()(
  persist(
    (set, get) => ({
      hasHydrated: false,
      completedChapters: [],
      lastVisitedChapter: null,
      completedCheckpoints: {},
      practiceAttempts: {},
      bookmarkedChapters: [],
      bookmarkedQuestions: [],
      activeExamSession: null,
      examHistory: [],
      preferences: DEFAULT_PREFERENCES,

      setHasHydrated: (val) => set({ hasHydrated: val }),

      setLastVisitedChapter: (slug) => set({ lastVisitedChapter: slug }),

      toggleChapterCompleted: (chapterId) =>
        set((state) => {
          const exists = state.completedChapters.includes(chapterId);
          return {
            completedChapters: exists
              ? state.completedChapters.filter((id) => id !== chapterId)
              : [...state.completedChapters, chapterId],
          };
        }),

      markChapterCompleted: (chapterId) =>
        set((state) => ({
          completedChapters: state.completedChapters.includes(chapterId)
            ? state.completedChapters
            : [...state.completedChapters, chapterId],
        })),

      markCheckpointCompleted: (checkpointId, passed) =>
        set((state) => ({
          completedCheckpoints: {
            ...state.completedCheckpoints,
            [checkpointId]: passed,
          },
        })),

      recordPracticeAttempt: (attempt) =>
        set((state) => ({
          practiceAttempts: {
            ...state.practiceAttempts,
            [attempt.questionId]: attempt,
          },
        })),

      toggleBookmarkChapter: (chapterId) =>
        set((state) => {
          const exists = state.bookmarkedChapters.includes(chapterId);
          return {
            bookmarkedChapters: exists
              ? state.bookmarkedChapters.filter((id) => id !== chapterId)
              : [...state.bookmarkedChapters, chapterId],
          };
        }),

      toggleBookmarkQuestion: (questionId) =>
        set((state) => {
          const exists = state.bookmarkedQuestions.includes(questionId);
          return {
            bookmarkedQuestions: exists
              ? state.bookmarkedQuestions.filter((id) => id !== questionId)
              : [...state.bookmarkedQuestions, questionId],
          };
        }),

      startExamSession: (session) => set({ activeExamSession: session }),

      updateExamAnswer: (questionId, patch) =>
        set((state) => {
          if (!state.activeExamSession) return state;
          const prev = state.activeExamSession.answers[questionId] ?? {
            questionId,
            flagged: false,
          };
          return {
            activeExamSession: {
              ...state.activeExamSession,
              answers: {
                ...state.activeExamSession.answers,
                [questionId]: {
                  ...prev,
                  ...patch,
                  questionId,
                },
              },
            },
          };
        }),

      setExamCurrentIndex: (index) =>
        set((state) => {
          if (!state.activeExamSession) return state;
          return {
            activeExamSession: {
              ...state.activeExamSession,
              currentIndex: index,
            },
          };
        }),

      clearActiveExamSession: () => set({ activeExamSession: null }),

      saveExamResult: (result) =>
        set((state) => ({
          examHistory: [result, ...state.examHistory],
          activeExamSession: null,
        })),

      updateExamSelfRubric: (resultId, questionId, score) =>
        set((state) => ({
          examHistory: state.examHistory.map((res) => {
            if (res.id !== resultId) return res;
            const prevAns = res.answers[questionId] ?? { questionId, flagged: false };
            return {
              ...res,
              answers: {
                ...res.answers,
                [questionId]: {
                  ...prevAns,
                  selfRubricScore: score,
                },
              },
            };
          }),
        })),

      updatePreferences: (patch) =>
        set((state) => ({
          preferences: {
            ...state.preferences,
            ...patch,
          },
        })),

      exportProgressJson: () => {
        const s = get();
        const payload: ProgressExportPayload = {
          version: 1,
          exportedAt: Date.now(),
          completedChapters: s.completedChapters,
          completedCheckpoints: s.completedCheckpoints,
          practiceAttempts: s.practiceAttempts,
          bookmarkedChapters: s.bookmarkedChapters,
          bookmarkedQuestions: s.bookmarkedQuestions,
          examHistory: s.examHistory,
          preferences: s.preferences,
        };
        return JSON.stringify(payload, null, 2);
      },

      importProgressJson: (rawJson) => {
        try {
          const parsed = JSON.parse(rawJson);
          const validated = ProgressExportSchema.safeParse(parsed);
          if (!validated.success) {
            return {
              ok: false,
              error: "Format berkas JSON tidak sesuai skema progres PBOVERSE.",
            };
          }
          const d = validated.data;
          set({
            completedChapters: d.completedChapters,
            completedCheckpoints: d.completedCheckpoints,
            practiceAttempts: d.practiceAttempts,
            bookmarkedChapters: d.bookmarkedChapters,
            bookmarkedQuestions: d.bookmarkedQuestions,
            examHistory: d.examHistory,
            preferences: d.preferences,
          });
          return { ok: true };
        } catch {
          return {
            ok: false,
            error: "Berkas bukan JSON yang valid atau rusak.",
          };
        }
      },

      resetAllProgress: () =>
        set({
          completedChapters: [],
          lastVisitedChapter: null,
          completedCheckpoints: {},
          practiceAttempts: {},
          bookmarkedChapters: [],
          bookmarkedQuestions: [],
          activeExamSession: null,
          examHistory: [],
          preferences: DEFAULT_PREFERENCES,
        }),
    }),
    {
      name: "pboverse-learning-state-v1",
      storage: createJSONStorage(() => localStorage),
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      },
    }
  )
);
