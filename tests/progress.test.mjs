import assert from "node:assert/strict";
import test from "node:test";
import {
  DEFAULT_STATE,
  TASTE_PRESETS,
  areProgressStatesEqual,
  computeQuizScores,
  mergeProgressStates,
  sanitizeCommunityStats,
  sanitizeLoadedState,
  sanitizeQuizAnswersForQuizzes,
} from "../src/lib/progress.ts";

const SAMPLE_QUIZZES = [
  {
    id: "quiz-1",
    questions: [
      { id: "q1-1", correctIndex: 0, options: ["A", "B", "C", "D"] },
      { id: "q1-2", correctIndex: 2, options: ["A", "B", "C", "D"] },
      { id: "q1-3", correctIndex: 1, options: ["A", "B", "C", "D"] },
    ],
  },
  {
    id: "quiz-2",
    questions: [
      { id: "q2-1", correctIndex: 3, options: ["A", "B", "C", "D"] },
    ],
  },
  {
    id: "quiz-3",
    questions: [
      { id: "q3-1", correctIndex: 1, options: ["A", "B", "C", "D"] },
    ],
  },
];

test("sanitizeLoadedState clamps scores, rejects unknown checkpoints, and drops invalid answers", () => {
  const result = sanitizeLoadedState({
    completedCheckpoints: [
      "overview-sal-poll",
      "overview-sal-poll",
      "fake-checkpoint",
      123,
    ],
    salVote: "invalid-vote",
    tasteProfile: {
      care: 140,
      fairness: -25,
      loyalty: 55.6,
      authority: "not-a-number",
      sanctity: Number.NaN,
      liberty: 72,
    },
    tasteCustomized: true,
    quizAnswers: {
      "quiz-1": { "q1-1": 0, "q1-2": 9, "q1-3": -1, bad: 1.5 },
      "quiz-2": "corrupted",
    },
    quizStep: { "quiz-1": -5, "quiz-2": 3.9 },
    quizCompleted: { "quiz-1": 1, "quiz-2": false },
  });

  assert.deepEqual(result.completedCheckpoints, ["overview-sal-poll"]);
  assert.equal(result.salVote, null);
  assert.deepEqual(result.tasteProfile, {
    care: 100,
    fairness: 0,
    loyalty: 56,
    authority: TASTE_PRESETS.balanced.authority,
    sanctity: TASTE_PRESETS.balanced.sanctity,
    liberty: 72,
  });
  assert.equal(result.tasteCustomized, true);
  assert.deepEqual(result.quizAnswers["quiz-1"], { "q1-1": 0 });
  assert.deepEqual(result.quizAnswers["quiz-2"], {});
  assert.deepEqual(result.quizStep, { "quiz-1": 0, "quiz-2": 3, "quiz-3": 0 });
  assert.deepEqual(result.quizCompleted, {
    "quiz-1": true,
    "quiz-2": false,
    "quiz-3": false,
  });
});

test("sanitizeLoadedState migrates legacy localStorage payloads without salVote or tasteCustomized", () => {
  const legacy = sanitizeLoadedState({
    completedCheckpoints: ["act2-taste-mixer", "act1-sliders"],
    tasteProfile: { ...TASTE_PRESETS.liberal },
    quizAnswers: { "quiz-1": { "q1-1": 2 }, "quiz-2": {}, "quiz-3": {} },
  });

  assert.equal(legacy.salVote, null);
  assert.equal(legacy.tasteCustomized, true);
  assert.deepEqual(legacy.tasteProfile, TASTE_PRESETS.liberal);
});

test("mergeProgressStates unions checkpoints, preserves disjoint answers, and prefers cloud on conflict", () => {
  const local = sanitizeLoadedState({
    completedCheckpoints: ["overview-sal-poll", "act1-sliders"],
    salVote: "wrong",
    tasteProfile: { ...TASTE_PRESETS.libertarian },
    tasteCustomized: true,
    quizAnswers: {
      "quiz-1": { "q1-1": 0, "q1-2": 2 },
      "quiz-2": { "q2-1": 3 },
      "quiz-3": {},
    },
    quizStep: { "quiz-1": 2, "quiz-2": 1, "quiz-3": 0 },
    quizCompleted: { "quiz-1": false, "quiz-2": true, "quiz-3": false },
  });

  const cloud = sanitizeLoadedState({
    completedCheckpoints: ["act1-sliders", "act3-hive-tabs"],
    salVote: null,
    tasteProfile: { ...TASTE_PRESETS.balanced },
    tasteCustomized: false,
    quizAnswers: {
      "quiz-1": { "q1-1": 1, "q1-3": 1 },
      "quiz-2": {},
      "quiz-3": {},
    },
    quizStep: { "quiz-1": 1, "quiz-2": 0, "quiz-3": 0 },
    quizCompleted: { "quiz-1": true, "quiz-2": false, "quiz-3": false },
  });

  const merged = mergeProgressStates(local, cloud);

  assert.deepEqual(
    [...merged.completedCheckpoints].sort(),
    ["act1-sliders", "act3-hive-tabs", "overview-sal-poll"]
  );
  assert.equal(merged.salVote, "wrong");
  assert.equal(merged.tasteCustomized, true);
  assert.deepEqual(merged.tasteProfile, TASTE_PRESETS.libertarian);
  assert.deepEqual(merged.quizAnswers["quiz-1"], {
    "q1-1": 1,
    "q1-2": 2,
    "q1-3": 1,
  });
  assert.deepEqual(merged.quizAnswers["quiz-2"], { "q2-1": 3 });
  assert.deepEqual(merged.quizStep, { "quiz-1": 2, "quiz-2": 1, "quiz-3": 0 });
  assert.deepEqual(merged.quizCompleted, {
    "quiz-1": true,
    "quiz-2": true,
    "quiz-3": false,
  });
});

test("mergeProgressStates prefers cloud tasteProfile when both cloud and local are customized", () => {
  const local = sanitizeLoadedState({
    tasteProfile: { ...TASTE_PRESETS.liberal },
    tasteCustomized: true,
  });
  const cloud = sanitizeLoadedState({
    tasteProfile: { ...TASTE_PRESETS.conservative },
    tasteCustomized: true,
  });

  const merged = mergeProgressStates(local, cloud);
  assert.deepEqual(merged.tasteProfile, TASTE_PRESETS.conservative);
});

test("computeQuizScores and sanitizeQuizAnswersForQuizzes ignore unknown IDs and compute exact percentages", () => {
  const filtered = sanitizeQuizAnswersForQuizzes(
    {
      "quiz-1": { "q1-1": 0, "q1-2": 2, "q1-3": 0, "q1-fake": 0 },
      "quiz-2": { "q2-1": 3 },
      "quiz-3": {},
    },
    SAMPLE_QUIZZES
  );

  assert.deepEqual(filtered["quiz-1"], { "q1-1": 0, "q1-2": 2, "q1-3": 0 });

  const scores = computeQuizScores(filtered, SAMPLE_QUIZZES);
  assert.deepEqual(scores["quiz-1"], { correct: 2, total: 3, pct: 67 });
  assert.deepEqual(scores["quiz-2"], { correct: 1, total: 1, pct: 100 });
  assert.deepEqual(scores["quiz-3"], { correct: 0, total: 1, pct: 0 });
});

test("areProgressStatesEqual ignores checkpoint ordering and detects meaningful diffs", () => {
  const a = sanitizeLoadedState({
    ...DEFAULT_STATE,
    completedCheckpoints: ["act1-sliders", "overview-sal-poll"],
  });
  const b = sanitizeLoadedState({
    ...DEFAULT_STATE,
    completedCheckpoints: ["overview-sal-poll", "act1-sliders"],
  });
  const c = sanitizeLoadedState({
    ...DEFAULT_STATE,
    completedCheckpoints: ["overview-sal-poll", "act1-sliders"],
    salVote: "fine",
  });

  assert.equal(areProgressStatesEqual(a, b), true);
  assert.equal(areProgressStatesEqual(a, c), false);
});

test("sanitizeCommunityStats normalizes null and malformed RPC responses", () => {
  const empty = sanitizeCommunityStats(null);
  assert.equal(empty.totalLearners, 0);
  assert.equal(empty.salPoll.total, 0);
  assert.equal(empty.tasteProfile.respondents, 0);
  assert.equal(empty.quizzes["quiz-1"].averagePct, 0);

  const normalized = sanitizeCommunityStats({
    totalLearners: 12.8,
    salPoll: { total: 10, wrong: 6, gross: 3, fine: 1 },
    tasteProfile: {
      respondents: 5,
      averages: { care: 82.4, fairness: 105, loyalty: -3 },
    },
    quizzes: {
      "quiz-1": { completions: 4, averagePct: 78.6 },
    },
  });

  assert.equal(normalized.totalLearners, 12);
  assert.deepEqual(normalized.salPoll, { total: 10, wrong: 6, gross: 3, fine: 1 });
  assert.equal(normalized.tasteProfile.averages.care, 82);
  assert.equal(normalized.tasteProfile.averages.fairness, 100);
  assert.equal(normalized.tasteProfile.averages.loyalty, 0);
  assert.deepEqual(normalized.quizzes["quiz-1"], { completions: 4, averagePct: 79 });
});
