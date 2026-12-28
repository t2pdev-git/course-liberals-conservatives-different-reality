import { NextResponse, type NextRequest } from "next/server";
import { QUIZZES } from "@/data/quizzesData";
import {
  computeQuizScores,
  sanitizeLoadedState,
  sanitizeQuizAnswersForQuizzes,
} from "@/lib/progress";
import { createSupabaseServerClient } from "@/lib/supabase/server";

interface CourseProgressRow {
  user_id: string;
  completed_checkpoints: string[];
  sal_vote: string | null;
  taste_profile: Record<string, number>;
  taste_customized: boolean;
  quiz_answers: Record<string, Record<string, number>>;
  quiz_step: Record<string, number>;
  quiz_completed: Record<string, boolean>;
  quiz_scores: Record<string, { correct: number; total: number; pct: number }>;
  updated_at: string;
}

async function requireAuthenticatedClient() {
  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    return {
      errorResponse: NextResponse.json(
        { error: "Supabase is not configured on this server." },
        { status: 503, headers: { "Cache-Control": "no-store" } }
      ),
    };
  }

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) {
    return {
      errorResponse: NextResponse.json(
        { error: "Authentication required." },
        { status: 401, headers: { "Cache-Control": "no-store" } }
      ),
    };
  }

  return { supabase, user };
}

export async function GET() {
  const auth = await requireAuthenticatedClient();
  if ("errorResponse" in auth) return auth.errorResponse;
  const { supabase, user } = auth;

  const { data, error } = await supabase
    .from("course_progress")
    .select(
      "user_id, completed_checkpoints, sal_vote, taste_profile, taste_customized, quiz_answers, quiz_step, quiz_completed, quiz_scores, updated_at"
    )
    .eq("user_id", user.id)
    .maybeSingle<CourseProgressRow>();

  if (error) {
    console.error("Failed to load course progress:", error.message);
    return NextResponse.json(
      { error: "Failed to load progress from database." },
      { status: 500, headers: { "Cache-Control": "no-store" } }
    );
  }

  if (!data) {
    return NextResponse.json(
      { state: null, updatedAt: null },
      { headers: { "Cache-Control": "no-store" } }
    );
  }

  const state = sanitizeLoadedState({
    completedCheckpoints: data.completed_checkpoints,
    salVote: data.sal_vote,
    tasteProfile: data.taste_profile,
    tasteCustomized: data.taste_customized,
    quizAnswers: data.quiz_answers,
    quizStep: data.quiz_step,
    quizCompleted: data.quiz_completed,
  });

  return NextResponse.json(
    { state, updatedAt: data.updated_at },
    { headers: { "Cache-Control": "no-store" } }
  );
}

export async function PUT(request: NextRequest) {
  const auth = await requireAuthenticatedClient();
  if ("errorResponse" in auth) return auth.errorResponse;
  const { supabase, user } = auth;

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON request body." },
      { status: 400, headers: { "Cache-Control": "no-store" } }
    );
  }

  const rawState =
    body && typeof body === "object" && "state" in body
      ? (body as { state: unknown }).state
      : body;

  const baseState = sanitizeLoadedState(rawState);
  const filteredQuizAnswers = sanitizeQuizAnswersForQuizzes(
    baseState.quizAnswers,
    QUIZZES
  );
  const sanitized = {
    ...baseState,
    quizAnswers: filteredQuizAnswers,
  };
  const quizScores = computeQuizScores(sanitized.quizAnswers, QUIZZES);

  const { data, error } = await supabase
    .from("course_progress")
    .upsert(
      {
        user_id: user.id,
        completed_checkpoints: sanitized.completedCheckpoints,
        sal_vote: sanitized.salVote,
        taste_profile: sanitized.tasteProfile,
        taste_customized: sanitized.tasteCustomized,
        quiz_answers: sanitized.quizAnswers,
        quiz_step: sanitized.quizStep,
        quiz_completed: sanitized.quizCompleted,
        quiz_scores: quizScores,
      },
      { onConflict: "user_id" }
    )
    .select("updated_at")
    .single<{ updated_at: string }>();

  if (error) {
    console.error("Failed to save course progress:", error.message);
    return NextResponse.json(
      { error: "Failed to save progress to database." },
      { status: 500, headers: { "Cache-Control": "no-store" } }
    );
  }

  return NextResponse.json(
    { state: sanitized, quizScores, updatedAt: data.updated_at },
    { headers: { "Cache-Control": "no-store" } }
  );
}

export async function DELETE() {
  const auth = await requireAuthenticatedClient();
  if ("errorResponse" in auth) return auth.errorResponse;
  const { supabase, user } = auth;

  const { error } = await supabase
    .from("course_progress")
    .delete()
    .eq("user_id", user.id);

  if (error) {
    console.error("Failed to delete course progress:", error.message);
    return NextResponse.json(
      { error: "Failed to reset cloud progress." },
      { status: 500, headers: { "Cache-Control": "no-store" } }
    );
  }

  return NextResponse.json(
    { ok: true },
    { headers: { "Cache-Control": "no-store" } }
  );
}
