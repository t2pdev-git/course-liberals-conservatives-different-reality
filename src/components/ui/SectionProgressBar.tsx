"use client";

import React from "react";
import { CheckCircle2 } from "lucide-react";
import { useCourseProgress } from "@/context/CourseProgressContext";

interface SectionProgressBarProps {
  label: string;
  checkpointIds: readonly string[];
  className?: string;
}

export function SectionProgressBar({
  label,
  checkpointIds,
  className = "",
}: SectionProgressBarProps) {
  const { hydrated, getSectionProgress } = useCourseProgress();
  const { done, total, pct } = hydrated
    ? getSectionProgress(checkpointIds)
    : { done: 0, total: checkpointIds.length, pct: 0 };

  return (
    <div
      className={`border border-hairline bg-ivory p-4 callout-diag ${className}`}
      aria-live="polite"
    >
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <CheckCircle2
            className={`h-4 w-4 ${pct === 100 ? "text-pine" : "text-stone"}`}
            aria-hidden="true"
          />
          <span className="micro-label text-charcoal">{label}</span>
        </div>
        <span className="rounded-full border border-hairline bg-ochre-soft px-2.5 py-0.5 text-xs font-bold text-charcoal">
          {done} / {total} explored · {pct}%
        </span>
      </div>
      <div
        className="h-3 w-full overflow-hidden rounded-full border border-charcoal bg-parchment"
        role="progressbar"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={pct}
      >
        <div
          className="h-full bg-pine transition-all duration-300"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
