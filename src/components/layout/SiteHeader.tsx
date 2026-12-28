"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { RotateCcw } from "lucide-react";
import { AccountControl } from "@/components/auth/AccountControl";
import {
  CHECKPOINT_IDS,
  TOTAL_CHECKPOINTS,
  useCourseProgress,
} from "@/context/CourseProgressContext";
import { QUIZZES, TOTAL_QUIZ_QUESTIONS } from "@/data/quizzesData";

const NAV_ITEMS = [
  { href: "/", label: "Overview" },
  { href: "/act-1", label: "Act I" },
  { href: "/act-2", label: "Act II" },
  { href: "/act-3", label: "Act III" },
  { href: "/quizzes", label: "Quizzes" },
] as const;

function normalizePath(path: string): string {
  if (!path || path === "/") return "/";
  return path.endsWith("/") ? path.slice(0, -1) : path;
}

export function SiteHeader() {
  const pathname = normalizePath(usePathname() || "/");
  const { hydrated, state, resetAllProgress } = useCourseProgress();
  const [confirmReset, setConfirmReset] = useState(false);

  const allCheckpoints = [
    ...CHECKPOINT_IDS.overview,
    ...CHECKPOINT_IDS.act1,
    ...CHECKPOINT_IDS.act2,
    ...CHECKPOINT_IDS.act3,
  ];
  const doneCheckpoints = hydrated
    ? allCheckpoints.filter((id) => state.completedCheckpoints.includes(id)).length
    : 0;

  const answeredQuestions = hydrated
    ? QUIZZES.reduce(
        (sum, q) => sum + Object.keys(state.quizAnswers[q.id]).length,
        0
      )
    : 0;

  const totalUnits = TOTAL_CHECKPOINTS + TOTAL_QUIZ_QUESTIONS;
  const completedUnits = doneCheckpoints + answeredQuestions;
  const overallPct = Math.round((completedUnits / totalUnits) * 100);

  return (
    <header className="sticky top-0 z-40 border-b border-hairline bg-parchment/95 backdrop-blur-sm">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-3 py-3">
          <Link href="/" className="group flex items-center gap-3">
            <span
              className="flex h-9 w-9 shrink-0 items-center justify-center border border-charcoal bg-ochre text-xs font-extrabold tracking-tight text-charcoal card-diag-a"
              aria-hidden="true"
            >
              RM
            </span>
            <div className="leading-tight">
              <div className="micro-label text-pine">Interactive Guide</div>
              <div className="text-sm font-extrabold tracking-tight text-charcoal sm:text-base">
                Different Reality
              </div>
            </div>
          </Link>

          <nav
            aria-label="Course sections"
            className="flex flex-wrap items-center gap-1.5 sm:gap-2"
          >
            {NAV_ITEMS.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`rounded-full border px-3.5 py-1.5 text-xs font-bold tracking-wide transition-colors sm:text-sm ${
                    active
                      ? "border-charcoal bg-pine text-ivory"
                      : "border-hairline bg-ivory text-charcoal hover:border-charcoal hover:bg-ochre-soft"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex flex-wrap items-center gap-2">
            <AccountControl />
            <span className="hidden rounded-full border border-hairline bg-ivory px-3 py-1 text-xs font-bold text-charcoal md:inline-flex">
              {overallPct}% complete
            </span>
            {!confirmReset ? (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-hairline bg-ivory px-3 py-1.5 text-xs font-semibold text-stone transition-colors hover:border-charcoal hover:bg-ochre-soft hover:text-charcoal"
                title="Reset saved progress"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">Reset</span>
              </button>
            ) : (
              <div className="flex items-center gap-1 rounded-full border border-terracotta bg-terracotta-soft px-2.5 py-1">
                <span className="text-xs font-bold text-terracotta">Clear all?</span>
                <button
                  type="button"
                  onClick={() => {
                    resetAllProgress();
                    setConfirmReset(false);
                  }}
                  className="cursor-pointer rounded-full border border-charcoal bg-terracotta px-2.5 py-0.5 text-xs font-bold text-ivory"
                >
                  Yes
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="cursor-pointer rounded-full border border-charcoal bg-ivory px-2.5 py-0.5 text-xs font-bold text-charcoal"
                >
                  No
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Flat global hairline progress bar */}
      <div
        className="h-1.5 w-full border-t border-hairline bg-ochre-soft"
        role="progressbar"
        aria-label="Overall course progress"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={overallPct}
      >
        <div
          className="h-full bg-pine transition-all duration-300"
          style={{ width: `${overallPct}%` }}
        />
      </div>
    </header>
  );
}
