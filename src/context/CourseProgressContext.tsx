"use client";

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

export type FoundationId =
  | "care"
  | "fairness"
  | "loyalty"
  | "authority"
  | "sanctity"
  | "liberty";

export type QuizId = "quiz-1" | "quiz-2" | "quiz-3";

export type TastePreset = "liberal" | "conservative" | "libertarian" | "balanced";

export const TASTE_PRESETS: Record<TastePreset, Record<FoundationId, number>> = {
  liberal: {
    care: 92,
    fairness: 86,
    loyalty: 34,
    authority: 28,
    sanctity: 26,
    liberty: 64,
  },
  conservative: {
    care: 68,
    fairness: 66,
    loyalty: 74,
    authority: 76,
    sanctity: 70,
    liberty: 72,
  },
  libertarian: {
    care: 52,
    fairness: 62,
    loyalty: 32,
    authority: 24,
    sanctity: 25,
    liberty: 96,
  },
  balanced: {
    care: 60,
    fairness: 60,
    loyalty: 55,
    authority: 55,
    sanctity: 50,
    liberty: 60,
  },
};

export const CHECKPOINT_IDS = {
  overview: [
    "overview-sal-poll",
    "overview-act-tabs",
    "overview-chapter-explorer",
  ],
  act1: [
    "act1-rule-table",
    "act1-rationalist-cards",
    "act1-taboo-tabs",
    "act1-dumbfounding-refuter",
    "act1-study-cards",
    "act1-sliders",
    "act1-thought-table",
  ],
  act2: [
    "act2-weird-tiles",
    "act2-ethics-table",
    "act2-foundation-tabs",
    "act2-taste-mixer",
    "act2-jenga-sim",
    "act2-campaign-table",
  ],
  act3: [
    "act3-chimp-bee-slider",
    "act3-hive-tabs",
    "act3-religion-table",
    "act3-simulation-predictor",
    "act3-thanksgiving-decoder",
    "act3-elephant-checklist",
  ],
} as const;

export const TOTAL_CHECKPOINTS =
  CHECKPOINT_IDS.overview.length +
  CHECKPOINT_IDS.act1.length +
  CHECKPOINT_IDS.act2.length +
  CHECKPOINT_IDS.act3.length;

const STORAGE_KEY = "different-reality-progress-v1";

export interface CourseProgressState {
  completedCheckpoints: string[];
  tasteProfile: Record<FoundationId, number>;
  quizAnswers: Record<QuizId, Record<string, number>>;
  quizStep: Record<QuizId, number>;
  quizCompleted: Record<QuizId, boolean>;
}

const DEFAULT_STATE: CourseProgressState = {
  completedCheckpoints: [],
  tasteProfile: { ...TASTE_PRESETS.balanced },
  quizAnswers: {
    "quiz-1": {},
    "quiz-2": {},
    "quiz-3": {},
  },
  quizStep: {
    "quiz-1": 0,
    "quiz-2": 0,
    "quiz-3": 0,
  },
  quizCompleted: {
    "quiz-1": false,
    "quiz-2": false,
    "quiz-3": false,
  },
};

function sanitizeLoadedState(raw: unknown): CourseProgressState {
  if (!raw || typeof raw !== "object") {
    return DEFAULT_STATE;
  }
  const parsed = raw as Partial<CourseProgressState>;
  const safeProfile: Record<FoundationId, number> = { ...TASTE_PRESETS.balanced };
  if (parsed.tasteProfile && typeof parsed.tasteProfile === "object") {
    (Object.keys(safeProfile) as FoundationId[]).forEach((key) => {
      const value = parsed.tasteProfile?.[key];
      if (typeof value === "number" && Number.isFinite(value)) {
        safeProfile[key] = Math.max(0, Math.min(100, Math.round(value)));
      }
    });
  }

  return {
    completedCheckpoints: Array.isArray(parsed.completedCheckpoints)
      ? parsed.completedCheckpoints.filter((item): item is string => typeof item === "string")
      : [],
    tasteProfile: safeProfile,
    quizAnswers: {
      "quiz-1":
        parsed.quizAnswers?.["quiz-1"] && typeof parsed.quizAnswers["quiz-1"] === "object"
          ? parsed.quizAnswers["quiz-1"]
          : {},
      "quiz-2":
        parsed.quizAnswers?.["quiz-2"] && typeof parsed.quizAnswers["quiz-2"] === "object"
          ? parsed.quizAnswers["quiz-2"]
          : {},
      "quiz-3":
        parsed.quizAnswers?.["quiz-3"] && typeof parsed.quizAnswers["quiz-3"] === "object"
          ? parsed.quizAnswers["quiz-3"]
          : {},
    },
    quizStep: {
      "quiz-1":
        typeof parsed.quizStep?.["quiz-1"] === "number" ? parsed.quizStep["quiz-1"] : 0,
      "quiz-2":
        typeof parsed.quizStep?.["quiz-2"] === "number" ? parsed.quizStep["quiz-2"] : 0,
      "quiz-3":
        typeof parsed.quizStep?.["quiz-3"] === "number" ? parsed.quizStep["quiz-3"] : 0,
    },
    quizCompleted: {
      "quiz-1": Boolean(parsed.quizCompleted?.["quiz-1"]),
      "quiz-2": Boolean(parsed.quizCompleted?.["quiz-2"]),
      "quiz-3": Boolean(parsed.quizCompleted?.["quiz-3"]),
    },
  };
}

interface CourseProgressContextValue {
  hydrated: boolean;
  state: CourseProgressState;
  markCheckpoint: (id: string) => void;
  toggleCheckpoint: (id: string) => void;
  isCheckpointDone: (id: string) => boolean;
  getSectionProgress: (ids: readonly string[]) => { done: number; total: number; pct: number };
  setFoundationScore: (id: FoundationId, value: number) => void;
  applyTastePreset: (preset: TastePreset) => void;
  selectQuizOption: (quizId: QuizId, questionId: string, optionIndex: number) => void;
  setQuizStepIndex: (quizId: QuizId, index: number) => void;
  completeQuiz: (quizId: QuizId) => void;
  resetQuiz: (quizId: QuizId) => void;
  resetAllProgress: () => void;
}

const CourseProgressContext = createContext<CourseProgressContextValue | null>(null);

export function CourseProgressProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<CourseProgressState>(DEFAULT_STATE);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setState(sanitizeLoadedState(parsed));
      }
    } catch {
      // Ignore malformed storage or unavailable localStorage
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state, hydrated]);

  const markCheckpoint = useCallback((id: string) => {
    setState((prev) => {
      if (prev.completedCheckpoints.includes(id)) return prev;
      return {
        ...prev,
        completedCheckpoints: [...prev.completedCheckpoints, id],
      };
    });
  }, []);

  const toggleCheckpoint = useCallback((id: string) => {
    setState((prev) => {
      const exists = prev.completedCheckpoints.includes(id);
      return {
        ...prev,
        completedCheckpoints: exists
          ? prev.completedCheckpoints.filter((item) => item !== id)
          : [...prev.completedCheckpoints, id],
      };
    });
  }, []);

  const isCheckpointDone = useCallback(
    (id: string) => state.completedCheckpoints.includes(id),
    [state.completedCheckpoints]
  );

  const getSectionProgress = useCallback(
    (ids: readonly string[]) => {
      const done = ids.filter((id) => state.completedCheckpoints.includes(id)).length;
      const total = ids.length;
      const pct = total === 0 ? 0 : Math.round((done / total) * 100);
      return { done, total, pct };
    },
    [state.completedCheckpoints]
  );

  const setFoundationScore = useCallback((id: FoundationId, value: number) => {
    const clamped = Math.max(0, Math.min(100, Math.round(value)));
    setState((prev) => ({
      ...prev,
      tasteProfile: {
        ...prev.tasteProfile,
        [id]: clamped,
      },
    }));
  }, []);

  const applyTastePreset = useCallback((preset: TastePreset) => {
    setState((prev) => ({
      ...prev,
      tasteProfile: { ...TASTE_PRESETS[preset] },
    }));
  }, []);

  const selectQuizOption = useCallback(
    (quizId: QuizId, questionId: string, optionIndex: number) => {
      setState((prev) => {
        // Lock answer once chosen so feedback is earned
        if (Object.prototype.hasOwnProperty.call(prev.quizAnswers[quizId], questionId)) {
          return prev;
        }
        return {
          ...prev,
          quizAnswers: {
            ...prev.quizAnswers,
            [quizId]: {
              ...prev.quizAnswers[quizId],
              [questionId]: optionIndex,
            },
          },
        };
      });
    },
    []
  );

  const setQuizStepIndex = useCallback((quizId: QuizId, index: number) => {
    setState((prev) => ({
      ...prev,
      quizStep: {
        ...prev.quizStep,
        [quizId]: Math.max(0, index),
      },
    }));
  }, []);

  const completeQuiz = useCallback((quizId: QuizId) => {
    setState((prev) => ({
      ...prev,
      quizCompleted: {
        ...prev.quizCompleted,
        [quizId]: true,
      },
    }));
  }, []);

  const resetQuiz = useCallback((quizId: QuizId) => {
    setState((prev) => ({
      ...prev,
      quizAnswers: {
        ...prev.quizAnswers,
        [quizId]: {},
      },
      quizStep: {
        ...prev.quizStep,
        [quizId]: 0,
      },
      quizCompleted: {
        ...prev.quizCompleted,
        [quizId]: false,
      },
    }));
  }, []);

  const resetAllProgress = useCallback(() => {
    setState(DEFAULT_STATE);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  }, []);

  const value = useMemo<CourseProgressContextValue>(
    () => ({
      hydrated,
      state,
      markCheckpoint,
      toggleCheckpoint,
      isCheckpointDone,
      getSectionProgress,
      setFoundationScore,
      applyTastePreset,
      selectQuizOption,
      setQuizStepIndex,
      completeQuiz,
      resetQuiz,
      resetAllProgress,
    }),
    [
      hydrated,
      state,
      markCheckpoint,
      toggleCheckpoint,
      isCheckpointDone,
      getSectionProgress,
      setFoundationScore,
      applyTastePreset,
      selectQuizOption,
      setQuizStepIndex,
      completeQuiz,
      resetQuiz,
      resetAllProgress,
    ]
  );

  return (
    <CourseProgressContext.Provider value={value}>
      {children}
    </CourseProgressContext.Provider>
  );
}

export function useCourseProgress() {
  const ctx = useContext(CourseProgressContext);
  if (!ctx) {
    throw new Error("useCourseProgress must be used within CourseProgressProvider");
  }
  return ctx;
}
