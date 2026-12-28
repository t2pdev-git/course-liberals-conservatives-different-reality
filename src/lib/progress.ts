export type FoundationId =
  | "care"
  | "fairness"
  | "loyalty"
  | "authority"
  | "sanctity"
  | "liberty";

export type QuizId = "quiz-1" | "quiz-2" | "quiz-3";

export type TastePreset = "liberal" | "conservative" | "libertarian" | "balanced";

export type SalVote = "wrong" | "gross" | "fine" | null;

export const FOUNDATION_IDS: readonly FoundationId[] = [
  "care",
  "fairness",
  "loyalty",
  "authority",
  "sanctity",
  "liberty",
] as const;

export const QUIZ_IDS: readonly QuizId[] = ["quiz-1", "quiz-2", "quiz-3"] as const;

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

export const ALL_CHECKPOINT_IDS: readonly string[] = [
  ...CHECKPOINT_IDS.overview,
  ...CHECKPOINT_IDS.act1,
  ...CHECKPOINT_IDS.act2,
  ...CHECKPOINT_IDS.act3,
];

const VALID_CHECKPOINT_SET = new Set<string>(ALL_CHECKPOINT_IDS);
const VALID_SAL_VOTES = new Set<string>(["wrong", "gross", "fine"]);

export const TOTAL_CHECKPOINTS = ALL_CHECKPOINT_IDS.length;

export interface CourseProgressState {
  completedCheckpoints: string[];
  salVote: SalVote;
  tasteProfile: Record<FoundationId, number>;
  tasteCustomized: boolean;
  quizAnswers: Record<QuizId, Record<string, number>>;
  quizStep: Record<QuizId, number>;
  quizCompleted: Record<QuizId, boolean>;
}

export interface QuizScore {
  correct: number;
  total: number;
  pct: number;
}

export type QuizScoreMap = Record<QuizId, QuizScore>;

export interface CommunityStats {
  totalLearners: number;
  salPoll: {
    total: number;
    wrong: number;
    gross: number;
    fine: number;
  };
  tasteProfile: {
    respondents: number;
    averages: Record<FoundationId, number>;
  };
  quizzes: Record<QuizId, { completions: number; averagePct: number }>;
}

export interface QuizScoringDefinition {
  id: QuizId;
  questions: readonly {
    id: string;
    correctIndex: number;
    options: readonly string[];
  }[];
}

export const DEFAULT_STATE: CourseProgressState = {
  completedCheckpoints: [],
  salVote: null,
  tasteProfile: { ...TASTE_PRESETS.balanced },
  tasteCustomized: false,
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

export const EMPTY_COMMUNITY_STATS: CommunityStats = {
  totalLearners: 0,
  salPoll: {
    total: 0,
    wrong: 0,
    gross: 0,
    fine: 0,
  },
  tasteProfile: {
    respondents: 0,
    averages: {
      care: 0,
      fairness: 0,
      loyalty: 0,
      authority: 0,
      sanctity: 0,
      liberty: 0,
    },
  },
  quizzes: {
    "quiz-1": { completions: 0, averagePct: 0 },
    "quiz-2": { completions: 0, averagePct: 0 },
    "quiz-3": { completions: 0, averagePct: 0 },
  },
};

function clampScore(value: unknown, fallback: number): number {
  if (typeof value !== "number" || !Number.isFinite(value)) return fallback;
  return Math.max(0, Math.min(100, Math.round(value)));
}

function sanitizeNonNegativeInt(value: unknown, fallback = 0): number {
  if (typeof value !== "number" || !Number.isFinite(value)) return fallback;
  return Math.max(0, Math.floor(value));
}

function sanitizeQuizAnswerMap(raw: unknown): Record<string, number> {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return {};
  const result: Record<string, number> = {};
  for (const [key, value] of Object.entries(raw as Record<string, unknown>)) {
    if (
      typeof key === "string" &&
      key.length > 0 &&
      typeof value === "number" &&
      Number.isInteger(value) &&
      value >= 0 &&
      value <= 3
    ) {
      result[key] = value;
    }
  }
  return result;
}

export function sanitizeSalVote(raw: unknown): SalVote {
  if (typeof raw === "string" && VALID_SAL_VOTES.has(raw)) {
    return raw as Exclude<SalVote, null>;
  }
  return null;
}

export function sanitizeLoadedState(raw: unknown): CourseProgressState {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
    return {
      ...DEFAULT_STATE,
      completedCheckpoints: [],
      tasteProfile: { ...TASTE_PRESETS.balanced },
      quizAnswers: { "quiz-1": {}, "quiz-2": {}, "quiz-3": {} },
      quizStep: { "quiz-1": 0, "quiz-2": 0, "quiz-3": 0 },
      quizCompleted: { "quiz-1": false, "quiz-2": false, "quiz-3": false },
    };
  }

  const parsed = raw as Partial<CourseProgressState>;

  const seen = new Set<string>();
  const completedCheckpoints: string[] = [];
  if (Array.isArray(parsed.completedCheckpoints)) {
    for (const item of parsed.completedCheckpoints) {
      if (typeof item === "string" && VALID_CHECKPOINT_SET.has(item) && !seen.has(item)) {
        seen.add(item);
        completedCheckpoints.push(item);
      }
    }
  }

  const safeProfile: Record<FoundationId, number> = { ...TASTE_PRESETS.balanced };
  if (parsed.tasteProfile && typeof parsed.tasteProfile === "object") {
    for (const key of FOUNDATION_IDS) {
      safeProfile[key] = clampScore(parsed.tasteProfile[key], safeProfile[key]);
    }
  }

  const tasteCustomized =
    typeof parsed.tasteCustomized === "boolean"
      ? parsed.tasteCustomized
      : seen.has("act2-taste-mixer");

  return {
    completedCheckpoints,
    salVote: sanitizeSalVote(parsed.salVote),
    tasteProfile: safeProfile,
    tasteCustomized,
    quizAnswers: {
      "quiz-1": sanitizeQuizAnswerMap(parsed.quizAnswers?.["quiz-1"]),
      "quiz-2": sanitizeQuizAnswerMap(parsed.quizAnswers?.["quiz-2"]),
      "quiz-3": sanitizeQuizAnswerMap(parsed.quizAnswers?.["quiz-3"]),
    },
    quizStep: {
      "quiz-1": sanitizeNonNegativeInt(parsed.quizStep?.["quiz-1"], 0),
      "quiz-2": sanitizeNonNegativeInt(parsed.quizStep?.["quiz-2"], 0),
      "quiz-3": sanitizeNonNegativeInt(parsed.quizStep?.["quiz-3"], 0),
    },
    quizCompleted: {
      "quiz-1": Boolean(parsed.quizCompleted?.["quiz-1"]),
      "quiz-2": Boolean(parsed.quizCompleted?.["quiz-2"]),
      "quiz-3": Boolean(parsed.quizCompleted?.["quiz-3"]),
    },
  };
}

export function sanitizeQuizAnswersForQuizzes(
  quizAnswers: Record<QuizId, Record<string, number>>,
  quizzes: readonly QuizScoringDefinition[]
): Record<QuizId, Record<string, number>> {
  const result: Record<QuizId, Record<string, number>> = {
    "quiz-1": {},
    "quiz-2": {},
    "quiz-3": {},
  };

  for (const quiz of quizzes) {
    const incoming = quizAnswers[quiz.id] ?? {};
    const filtered: Record<string, number> = {};
    for (const question of quiz.questions) {
      if (!Object.prototype.hasOwnProperty.call(incoming, question.id)) continue;
      const value = incoming[question.id];
      if (
        typeof value === "number" &&
        Number.isInteger(value) &&
        value >= 0 &&
        value < question.options.length
      ) {
        filtered[question.id] = value;
      }
    }
    result[quiz.id] = filtered;
  }

  return result;
}

export function computeQuizScores(
  quizAnswers: Record<QuizId, Record<string, number>>,
  quizzes: readonly QuizScoringDefinition[]
): QuizScoreMap {
  const scores: QuizScoreMap = {
    "quiz-1": { correct: 0, total: 0, pct: 0 },
    "quiz-2": { correct: 0, total: 0, pct: 0 },
    "quiz-3": { correct: 0, total: 0, pct: 0 },
  };

  for (const quiz of quizzes) {
    const answers = quizAnswers[quiz.id] ?? {};
    const total = quiz.questions.length;
    let correct = 0;

    for (const question of quiz.questions) {
      const picked = answers[question.id];
      if (
        typeof picked === "number" &&
        Number.isInteger(picked) &&
        picked >= 0 &&
        picked < question.options.length &&
        picked === question.correctIndex
      ) {
        correct += 1;
      }
    }

    scores[quiz.id] = {
      correct,
      total,
      pct: total === 0 ? 0 : Math.round((correct / total) * 100),
    };
  }

  return scores;
}

export function mergeProgressStates(
  local: CourseProgressState,
  cloud: CourseProgressState
): CourseProgressState {
  const seen = new Set<string>();
  const completedCheckpoints: string[] = [];
  for (const id of [...cloud.completedCheckpoints, ...local.completedCheckpoints]) {
    if (VALID_CHECKPOINT_SET.has(id) && !seen.has(id)) {
      seen.add(id);
      completedCheckpoints.push(id);
    }
  }

  const tasteCustomized = cloud.tasteCustomized || local.tasteCustomized;
  const tasteProfile: Record<FoundationId, number> = cloud.tasteCustomized
    ? { ...cloud.tasteProfile }
    : local.tasteCustomized
      ? { ...local.tasteProfile }
      : { ...TASTE_PRESETS.balanced };

  return {
    completedCheckpoints,
    salVote: cloud.salVote ?? local.salVote,
    tasteProfile,
    tasteCustomized,
    quizAnswers: {
      "quiz-1": { ...local.quizAnswers["quiz-1"], ...cloud.quizAnswers["quiz-1"] },
      "quiz-2": { ...local.quizAnswers["quiz-2"], ...cloud.quizAnswers["quiz-2"] },
      "quiz-3": { ...local.quizAnswers["quiz-3"], ...cloud.quizAnswers["quiz-3"] },
    },
    quizStep: {
      "quiz-1": Math.max(cloud.quizStep["quiz-1"], local.quizStep["quiz-1"]),
      "quiz-2": Math.max(cloud.quizStep["quiz-2"], local.quizStep["quiz-2"]),
      "quiz-3": Math.max(cloud.quizStep["quiz-3"], local.quizStep["quiz-3"]),
    },
    quizCompleted: {
      "quiz-1": cloud.quizCompleted["quiz-1"] || local.quizCompleted["quiz-1"],
      "quiz-2": cloud.quizCompleted["quiz-2"] || local.quizCompleted["quiz-2"],
      "quiz-3": cloud.quizCompleted["quiz-3"] || local.quizCompleted["quiz-3"],
    },
  };
}

function areStringSetsEqual(a: readonly string[], b: readonly string[]): boolean {
  if (a.length !== b.length) return false;
  const setA = new Set(a);
  if (setA.size !== b.length) return false;
  return b.every((item) => setA.has(item));
}

function areNumberMapsEqual(a: Record<string, number>, b: Record<string, number>): boolean {
  const keysA = Object.keys(a);
  const keysB = Object.keys(b);
  if (keysA.length !== keysB.length) return false;
  return keysA.every((key) => Object.prototype.hasOwnProperty.call(b, key) && a[key] === b[key]);
}

export function areProgressStatesEqual(
  a: CourseProgressState,
  b: CourseProgressState
): boolean {
  if (a.salVote !== b.salVote) return false;
  if (a.tasteCustomized !== b.tasteCustomized) return false;
  if (!areStringSetsEqual(a.completedCheckpoints, b.completedCheckpoints)) return false;

  for (const foundation of FOUNDATION_IDS) {
    if (a.tasteProfile[foundation] !== b.tasteProfile[foundation]) return false;
  }

  for (const quizId of QUIZ_IDS) {
    if (a.quizStep[quizId] !== b.quizStep[quizId]) return false;
    if (a.quizCompleted[quizId] !== b.quizCompleted[quizId]) return false;
    if (!areNumberMapsEqual(a.quizAnswers[quizId], b.quizAnswers[quizId])) return false;
  }

  return true;
}

export function sanitizeCommunityStats(raw: unknown): CommunityStats {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
    return {
      ...EMPTY_COMMUNITY_STATS,
      salPoll: { ...EMPTY_COMMUNITY_STATS.salPoll },
      tasteProfile: {
        respondents: 0,
        averages: { ...EMPTY_COMMUNITY_STATS.tasteProfile.averages },
      },
      quizzes: {
        "quiz-1": { ...EMPTY_COMMUNITY_STATS.quizzes["quiz-1"] },
        "quiz-2": { ...EMPTY_COMMUNITY_STATS.quizzes["quiz-2"] },
        "quiz-3": { ...EMPTY_COMMUNITY_STATS.quizzes["quiz-3"] },
      },
    };
  }

  const parsed = raw as Partial<CommunityStats>;
  const sal = parsed.salPoll;
  const taste = parsed.tasteProfile;
  const quizzes = parsed.quizzes;

  const averages: Record<FoundationId, number> = {
    ...EMPTY_COMMUNITY_STATS.tasteProfile.averages,
  };
  if (taste?.averages && typeof taste.averages === "object") {
    for (const key of FOUNDATION_IDS) {
      averages[key] = clampScore(taste.averages[key], 0);
    }
  }

  return {
    totalLearners: sanitizeNonNegativeInt(parsed.totalLearners, 0),
    salPoll: {
      total: sanitizeNonNegativeInt(sal?.total, 0),
      wrong: sanitizeNonNegativeInt(sal?.wrong, 0),
      gross: sanitizeNonNegativeInt(sal?.gross, 0),
      fine: sanitizeNonNegativeInt(sal?.fine, 0),
    },
    tasteProfile: {
      respondents: sanitizeNonNegativeInt(taste?.respondents, 0),
      averages,
    },
    quizzes: {
      "quiz-1": {
        completions: sanitizeNonNegativeInt(quizzes?.["quiz-1"]?.completions, 0),
        averagePct: clampScore(quizzes?.["quiz-1"]?.averagePct, 0),
      },
      "quiz-2": {
        completions: sanitizeNonNegativeInt(quizzes?.["quiz-2"]?.completions, 0),
        averagePct: clampScore(quizzes?.["quiz-2"]?.averagePct, 0),
      },
      "quiz-3": {
        completions: sanitizeNonNegativeInt(quizzes?.["quiz-3"]?.completions, 0),
        averagePct: clampScore(quizzes?.["quiz-3"]?.averagePct, 0),
      },
    },
  };
}
