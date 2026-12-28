"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  CHECKPOINT_IDS,
  DEFAULT_STATE,
  EMPTY_COMMUNITY_STATS,
  TASTE_PRESETS,
  TOTAL_CHECKPOINTS,
  areProgressStatesEqual,
  mergeProgressStates,
  sanitizeCommunityStats,
  sanitizeLoadedState,
  type CommunityStats,
  type CourseProgressState,
  type FoundationId,
  type QuizId,
  type SalVote,
  type TastePreset,
} from "@/lib/progress";

export {
  CHECKPOINT_IDS,
  TASTE_PRESETS,
  TOTAL_CHECKPOINTS,
  type CommunityStats,
  type CourseProgressState,
  type FoundationId,
  type QuizId,
  type SalVote,
  type TastePreset,
};

const STORAGE_KEY = "different-reality-progress-v1";
const SYNC_DEBOUNCE_MS = 600;

export interface AuthUser {
  id: string;
  email: string | null;
}

export type SyncStatus = "idle" | "syncing" | "saved" | "error";

interface CourseProgressContextValue {
  hydrated: boolean;
  state: CourseProgressState;
  authConfigured: boolean;
  authLoading: boolean;
  user: AuthUser | null;
  syncStatus: SyncStatus;
  communityStats: CommunityStats;
  statsConfigured: boolean;
  markCheckpoint: (id: string) => void;
  toggleCheckpoint: (id: string) => void;
  isCheckpointDone: (id: string) => boolean;
  getSectionProgress: (ids: readonly string[]) => { done: number; total: number; pct: number };
  setSalVote: (vote: Exclude<SalVote, null>) => void;
  setFoundationScore: (id: FoundationId, value: number) => void;
  applyTastePreset: (preset: TastePreset) => void;
  selectQuizOption: (quizId: QuizId, questionId: string, optionIndex: number) => void;
  setQuizStepIndex: (quizId: QuizId, index: number) => void;
  completeQuiz: (quizId: QuizId) => void;
  resetQuiz: (quizId: QuizId) => void;
  resetAllProgress: () => void;
  sendMagicLink: (email: string) => Promise<{ ok: boolean; error?: string }>;
  signOut: () => Promise<void>;
  refreshCommunityStats: () => Promise<void>;
}

const CourseProgressContext = createContext<CourseProgressContextValue | null>(null);

function getStatsFingerprint(state: CourseProgressState): string {
  return JSON.stringify({
    salVote: state.salVote,
    tasteCustomized: state.tasteCustomized,
    tasteProfile: state.tasteProfile,
    quizCompleted: state.quizCompleted,
  });
}

function cloneDefaultState(): CourseProgressState {
  return {
    completedCheckpoints: [],
    salVote: null,
    tasteProfile: { ...TASTE_PRESETS.balanced },
    tasteCustomized: false,
    quizAnswers: { "quiz-1": {}, "quiz-2": {}, "quiz-3": {} },
    quizStep: { "quiz-1": 0, "quiz-2": 0, "quiz-3": 0 },
    quizCompleted: { "quiz-1": false, "quiz-2": false, "quiz-3": false },
  };
}

export function CourseProgressProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<CourseProgressState>(DEFAULT_STATE);
  const [hydrated, setHydrated] = useState(false);

  const [authConfigured, setAuthConfigured] = useState(false);
  const [authLoading, setAuthLoading] = useState(true);
  const [user, setUser] = useState<AuthUser | null>(null);
  const [syncStatus, setSyncStatus] = useState<SyncStatus>("idle");

  const [communityStats, setCommunityStats] = useState<CommunityStats>(EMPTY_COMMUNITY_STATS);
  const [statsConfigured, setStatsConfigured] = useState(false);

  const latestStateRef = useRef<CourseProgressState>(DEFAULT_STATE);
  const cloudReadyRef = useRef(false);
  const lastSyncedRef = useRef<CourseProgressState | null>(null);
  const lastStatsFingerprintRef = useRef<string>("");
  const debounceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    latestStateRef.current = state;
  }, [state]);

  const refreshCommunityStats = useCallback(async () => {
    try {
      const res = await fetch("/api/stats", { cache: "no-store" });
      if (!res.ok) return;
      const data = (await res.json()) as {
        configured?: boolean;
        stats?: unknown;
      };
      setStatsConfigured(Boolean(data.configured));
      setCommunityStats(sanitizeCommunityStats(data.stats));
    } catch {
      // Keep last known stats on transient network failure.
    }
  }, []);

  // Hydrate localStorage immediately, then check auth & community stats.
  useEffect(() => {
    let active = true;
    let initialLocalState = cloneDefaultState();

    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        initialLocalState = sanitizeLoadedState(JSON.parse(saved));
        latestStateRef.current = initialLocalState;
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setState(initialLocalState);
      }
    } catch {
      // Ignore malformed storage or unavailable localStorage.
    } finally {
      setHydrated(true);
    }

    async function bootstrapBackend() {
      try {
        const [meRes, statsRes] = await Promise.all([
          fetch("/api/auth/me", { cache: "no-store" }),
          fetch("/api/stats", { cache: "no-store" }),
        ]);

        if (!active) return;

        if (statsRes.ok) {
          const statsData = (await statsRes.json()) as {
            configured?: boolean;
            stats?: unknown;
          };
          setStatsConfigured(Boolean(statsData.configured));
          setCommunityStats(sanitizeCommunityStats(statsData.stats));
        }

        if (!meRes.ok) {
          setAuthLoading(false);
          return;
        }

        const meData = (await meRes.json()) as {
          configured?: boolean;
          user?: AuthUser | null;
        };

        setAuthConfigured(Boolean(meData.configured));
        const currentUser = meData.user ?? null;
        setUser(currentUser);

        if (!meData.configured || !currentUser) {
          setAuthLoading(false);
          return;
        }

        setSyncStatus("syncing");
        const progressRes = await fetch("/api/progress", { cache: "no-store" });
        if (!active) return;

        if (progressRes.ok) {
          const progressData = (await progressRes.json()) as {
            state?: unknown;
          };
          const cloudState = progressData.state
            ? sanitizeLoadedState(progressData.state)
            : null;
          const localNow = latestStateRef.current;
          const merged = cloudState
            ? mergeProgressStates(localNow, cloudState)
            : localNow;

          latestStateRef.current = merged;
          setState(merged);
          lastStatsFingerprintRef.current = getStatsFingerprint(merged);

          try {
            window.localStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
          } catch {
            // Ignore storage quota errors.
          }

          if (!cloudState || !areProgressStatesEqual(merged, cloudState)) {
            const putRes = await fetch("/api/progress", {
              method: "PUT",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ state: merged }),
            });
            if (!active) return;
            if (putRes.ok) {
              lastSyncedRef.current = merged;
              setSyncStatus("saved");
              await refreshCommunityStats();
            } else {
              lastSyncedRef.current = cloudState;
              setSyncStatus("error");
            }
          } else {
            lastSyncedRef.current = cloudState;
            setSyncStatus("saved");
          }
        } else {
          setSyncStatus("error");
        }

        cloudReadyRef.current = true;
      } catch {
        if (active) {
          setSyncStatus("error");
        }
      } finally {
        if (active) {
          setAuthLoading(false);
        }
      }
    }

    void bootstrapBackend();

    return () => {
      active = false;
    };
  }, [refreshCommunityStats]);

  // Persist locally on every change after hydration.
  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors.
    }
  }, [state, hydrated]);

  // Debounced sync to Supabase via /api/progress when signed in.
  useEffect(() => {
    if (!hydrated || !user || !cloudReadyRef.current) return;
    if (lastSyncedRef.current && areProgressStatesEqual(state, lastSyncedRef.current)) {
      return;
    }

    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
    }

    const snapshot = state;
    const nextFingerprint = getStatsFingerprint(snapshot);

    debounceTimerRef.current = setTimeout(() => {
      void (async () => {
        setSyncStatus("syncing");
        try {
          const res = await fetch("/api/progress", {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ state: snapshot }),
          });
          if (!res.ok) {
            setSyncStatus("error");
            return;
          }
          lastSyncedRef.current = snapshot;
          setSyncStatus("saved");
          if (nextFingerprint !== lastStatsFingerprintRef.current) {
            lastStatsFingerprintRef.current = nextFingerprint;
            await refreshCommunityStats();
          }
        } catch {
          setSyncStatus("error");
        }
      })();
    }, SYNC_DEBOUNCE_MS);

    return () => {
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current);
      }
    };
  }, [state, hydrated, user, refreshCommunityStats]);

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

  const setSalVote = useCallback((vote: Exclude<SalVote, null>) => {
    setState((prev) => {
      const completedCheckpoints = prev.completedCheckpoints.includes("overview-sal-poll")
        ? prev.completedCheckpoints
        : [...prev.completedCheckpoints, "overview-sal-poll"];
      return {
        ...prev,
        salVote: vote,
        completedCheckpoints,
      };
    });
  }, []);

  const setFoundationScore = useCallback((id: FoundationId, value: number) => {
    const clamped = Math.max(0, Math.min(100, Math.round(value)));
    setState((prev) => ({
      ...prev,
      tasteCustomized: true,
      tasteProfile: {
        ...prev.tasteProfile,
        [id]: clamped,
      },
    }));
  }, []);

  const applyTastePreset = useCallback((preset: TastePreset) => {
    setState((prev) => ({
      ...prev,
      tasteCustomized: true,
      tasteProfile: { ...TASTE_PRESETS[preset] },
    }));
  }, []);

  const selectQuizOption = useCallback(
    (quizId: QuizId, questionId: string, optionIndex: number) => {
      setState((prev) => {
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
    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
      debounceTimerRef.current = null;
    }

    const fresh = cloneDefaultState();
    latestStateRef.current = fresh;
    lastSyncedRef.current = user ? fresh : null;
    lastStatsFingerprintRef.current = getStatsFingerprint(fresh);
    setState(fresh);

    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors.
    }

    if (user) {
      setSyncStatus("syncing");
      void (async () => {
        try {
          const res = await fetch("/api/progress", { method: "DELETE" });
          if (res.ok) {
            setSyncStatus("saved");
            await refreshCommunityStats();
          } else {
            setSyncStatus("error");
          }
        } catch {
          setSyncStatus("error");
        }
      })();
    }
  }, [user, refreshCommunityStats]);

  const sendMagicLink = useCallback(async (email: string) => {
    try {
      const next = typeof window !== "undefined" ? window.location.pathname : "/";
      const res = await fetch("/api/auth/magic-link", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, next }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        return {
          ok: false,
          error: data.error || "Could not send sign-in link. Please try again.",
        };
      }
      return { ok: true };
    } catch {
      return { ok: false, error: "Network error. Please try again." };
    }
  }, []);

  const signOut = useCallback(async () => {
    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
      debounceTimerRef.current = null;
    }
    try {
      await fetch("/api/auth/signout", { method: "POST" });
    } catch {
      // Clear local session state even if network call fails.
    }
    cloudReadyRef.current = false;
    lastSyncedRef.current = null;
    setUser(null);
    setSyncStatus("idle");
    await refreshCommunityStats();
  }, [refreshCommunityStats]);

  const value = useMemo<CourseProgressContextValue>(
    () => ({
      hydrated,
      state,
      authConfigured,
      authLoading,
      user,
      syncStatus,
      communityStats,
      statsConfigured,
      markCheckpoint,
      toggleCheckpoint,
      isCheckpointDone,
      getSectionProgress,
      setSalVote,
      setFoundationScore,
      applyTastePreset,
      selectQuizOption,
      setQuizStepIndex,
      completeQuiz,
      resetQuiz,
      resetAllProgress,
      sendMagicLink,
      signOut,
      refreshCommunityStats,
    }),
    [
      hydrated,
      state,
      authConfigured,
      authLoading,
      user,
      syncStatus,
      communityStats,
      statsConfigured,
      markCheckpoint,
      toggleCheckpoint,
      isCheckpointDone,
      getSectionProgress,
      setSalVote,
      setFoundationScore,
      applyTastePreset,
      selectQuizOption,
      setQuizStepIndex,
      completeQuiz,
      resetQuiz,
      resetAllProgress,
      sendMagicLink,
      signOut,
      refreshCommunityStats,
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
