"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, ExternalLink, Search } from "lucide-react";
import { DiagonalCard } from "@/components/ui/DiagonalCard";
import { SectionProgressBar } from "@/components/ui/SectionProgressBar";
import { YouTubeFacade } from "@/components/ui/YouTubeFacade";
import { ElephantRiderSvg } from "@/components/visuals/FlatIllustrations";
import {
  CHECKPOINT_IDS,
  type SalVote,
  useCourseProgress,
} from "@/context/CourseProgressContext";
import {
  ACT_SUMMARIES,
  CHAPTERS,
  VIDEO_META,
  youtubeTimestampUrl,
} from "@/data/videoData";

const SAL_RESPONSES: Record<Exclude<SalVote, null>, { heading: string; body: string }> = {
  wrong: {
    heading: "Your elephant just rang the alarm bell.",
    body: "Most viewers feel an immediate flash of horror at eating Sal. Now try explaining why without inventing a harm: Sal died peacefully, suffered zero pain, was safely cooked, and everyone agreed. That awkward pause is moral dumbfounding.",
  },
  gross: {
    heading: "You separated disgust from harm.",
    body: "That puts you alongside most upper-class WEIRD respondents in Haidt's US and Brazil studies. Notice, though, that your gut still wrinkled its nose before your rational brain stepped in to approve the story.",
  },
  fine: {
    heading: "Pure John Stuart Mill logic—or a calm elephant.",
    body: "Strict harm-based reasoning struggles to fault the family. Yet across the world, many people treat this as deeply immoral because sacred bonds and loyalty count as real moral territory too.",
  },
};

export function OverviewInteractive() {
  const {
    state,
    markCheckpoint,
    setSalVote,
    communityStats,
    statsConfigured,
    authConfigured,
    user,
  } = useCourseProgress();
  const salVote = state.salVote;
  const salPoll = communityStats.salPoll;
  const [activeAct, setActiveAct] = useState<1 | 2 | 3>(1);
  const [chapterFilter, setChapterFilter] = useState<0 | 1 | 2 | 3>(0);
  const [query, setQuery] = useState("");

  const activeSummary = ACT_SUMMARIES.find((a) => a.act === activeAct) ?? ACT_SUMMARIES[0];

  const filteredChapters = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CHAPTERS.filter((ch) => {
      if (chapterFilter !== 0 && ch.act !== chapterFilter) return false;
      if (!q) return true;
      return (
        ch.title.toLowerCase().includes(q) ||
        ch.takeaway.toLowerCase().includes(q) ||
        ch.keywords.some((k) => k.toLowerCase().includes(q))
      );
    });
  }, [chapterFilter, query]);

  return (
    <div className="space-y-12">
      {/* Hero */}
      <section className="grid items-center gap-8 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-7">
          <div className="flex flex-wrap items-center gap-2">
            <span className="micro-label rounded-full border border-charcoal bg-ochre px-3 py-1 text-charcoal">
              Moral Psychology Guide
            </span>
            <span className="micro-label rounded-full border border-hairline bg-ivory px-3 py-1 text-stone">
              {VIDEO_META.duration} · 19 Chapters · 3 Quizzes
            </span>
          </div>

          <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-charcoal sm:text-5xl">
            Why Liberals and Conservatives See a Different Reality
          </h1>

          <p className="max-w-2xl text-base leading-relaxed text-stone sm:text-lg">
            Two decent, smart people read the exact same headline and walk away convinced the
            other side is clueless or evil. This interactive course unpacks{" "}
            <strong className="text-charcoal">{VIDEO_META.channel}</strong>&apos;s deep dive into
            Jonathan Haidt&apos;s <em>The Righteous Mind</em>—using flat-vector diagrams, hands-on
            simulators, and 35 approved quiz questions.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link
              href="/act-1"
              className="inline-flex items-center gap-2 rounded-full border border-charcoal bg-pine px-6 py-3 text-sm font-bold text-ivory transition-colors hover:bg-pine-dark"
            >
              Start Act I
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/quizzes"
              className="inline-flex items-center gap-2 rounded-full border border-charcoal bg-ivory px-6 py-3 text-sm font-bold text-charcoal transition-colors hover:bg-ochre"
            >
              Jump to 3 Quizzes
            </Link>
          </div>
        </div>

        <div className="lg:col-span-5">
          <DiagonalCard variant="ochre" corner="a" border="charcoal" className="p-4">
            <ElephantRiderSvg />
            <p className="mt-3 text-center text-xs font-semibold text-stone">
              Core thesis: your gut moves first; your inner lawyer argues afterward.
            </p>
          </DiagonalCard>
        </div>
      </section>

      <SectionProgressBar
        label="Overview Exploration Progress"
        checkpointIds={CHECKPOINT_IDS.overview}
      />

      {/* Sal the Dog Gut Check + Optional Video Embed */}
      <section className="grid gap-6 lg:grid-cols-12">
        <DiagonalCard
          variant="sage"
          corner="a"
          border="neutral"
          className="flex flex-col justify-between gap-5 p-6 lg:col-span-6"
        >
          <div className="space-y-3">
            <span className="micro-label text-pine">Interactive Gut Check · Ch 1 (00:00)</span>
            <h2 className="text-2xl font-extrabold tracking-tight text-charcoal">
              The Sal the Dog Dilemma
            </h2>
            <p className="text-sm leading-relaxed text-charcoal">
              A friendly family&apos;s beloved dog Sal dies peacefully in his sleep. After reading
              that dog meat is eaten in other cultures, the family agrees to honor Sal by cooking
              him thoroughly and sharing a quiet banquet, burying the rest under a painted rock.
            </p>
            <p className="text-sm font-bold text-charcoal">
              Instant verdict—before overthinking: what did that family do?
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {(
              [
                { id: "wrong", label: "Morally wrong" },
                { id: "gross", label: "Gross, not immoral" },
                { id: "fine", label: "Totally fine" },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => {
                  setSalVote(opt.id);
                }}
                className={`cursor-pointer rounded-full border px-4 py-2 text-xs font-bold transition-colors sm:text-sm ${
                  salVote === opt.id
                    ? "border-charcoal bg-pine text-ivory"
                    : "border-charcoal bg-ivory text-charcoal hover:bg-ochre"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          {salVote ? (
            <div className="space-y-3 border border-pine bg-ivory p-4 callout-diag animate-slide-reveal">
              <div>
                <div className="text-sm font-extrabold text-pine">
                  {SAL_RESPONSES[salVote].heading}
                </div>
                <p className="mt-1 text-xs leading-relaxed text-stone">
                  {SAL_RESPONSES[salVote].body}
                </p>
              </div>

              {(statsConfigured || salPoll.total > 0) && (
                <div className="space-y-2 border-t border-hairline pt-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="micro-label text-pine">Community Verdict</span>
                    <span className="text-[11px] font-semibold text-stone">
                      {salPoll.total} signed-in {salPoll.total === 1 ? "vote" : "votes"}
                    </span>
                  </div>
                  {salPoll.total > 0 ? (
                    <div className="space-y-1.5">
                      {(
                        [
                          { id: "wrong", label: "Morally wrong", count: salPoll.wrong },
                          { id: "gross", label: "Gross, not immoral", count: salPoll.gross },
                          { id: "fine", label: "Totally fine", count: salPoll.fine },
                        ] as const
                      ).map((row) => {
                        const pct = Math.round((row.count / salPoll.total) * 100);
                        return (
                          <div key={row.id} className="space-y-0.5">
                            <div className="flex justify-between text-[11px] font-bold text-charcoal">
                              <span>{row.label}</span>
                              <span>{pct}%</span>
                            </div>
                            <div className="h-2 w-full overflow-hidden rounded-full border border-charcoal/40 bg-parchment">
                              <div
                                className={`h-full transition-all duration-300 ${
                                  row.id === salVote ? "bg-pine" : "bg-ochre"
                                }`}
                                style={{ width: `${pct}%` }}
                              />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <p className="text-[11px] text-stone">
                      No signed-in votes recorded yet.
                    </p>
                  )}
                  {authConfigured && !user && (
                    <p className="text-[11px] font-medium text-stone">
                      Sign in from the header to count your vote in the community tally.
                    </p>
                  )}
                </div>
              )}
            </div>
          ) : (
            <div className="border border-hairline bg-ivory/80 p-3.5 text-xs font-medium text-stone callout-diag">
              Pick one reaction to unlock the psychological breakdown.
            </div>
          )}
        </DiagonalCard>

        <div className="lg:col-span-6">
          <YouTubeFacade
            startSeconds={0}
            title={VIDEO_META.title}
            subtitle={`${VIDEO_META.channel} · Published ${VIDEO_META.uploadDate} · ${VIDEO_META.duration}`}
          />
        </div>
      </section>

      {/* 3-Act Summary Capsule Pill Tabs */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="micro-label text-pine">Executive Summary</span>
            <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-charcoal sm:text-3xl">
              The Entire Video in Three Acts
            </h2>
          </div>
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Video acts">
            {ACT_SUMMARIES.map((act) => {
              const isSelected = activeAct === act.act;
              return (
                <button
                  key={act.act}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => {
                    setActiveAct(act.act);
                    markCheckpoint("overview-act-tabs");
                  }}
                  className={`cursor-pointer rounded-full border px-4 py-2 text-xs font-bold transition-colors sm:text-sm ${
                    isSelected
                      ? "border-charcoal bg-pine text-ivory"
                      : "border-hairline bg-ivory text-charcoal hover:border-charcoal hover:bg-ochre-soft"
                  }`}
                >
                  {act.label}: {act.range}
                </button>
              );
            })}
          </div>
        </div>

        <DiagonalCard
          variant={activeAct === 2 ? "ochre" : "sage"}
          corner={activeAct === 2 ? "b" : "a"}
          border="charcoal"
          className="p-6 sm:p-8"
        >
          <div className="grid gap-6 md:grid-cols-12">
            <div className="space-y-3 md:col-span-8">
              <div className="flex flex-wrap items-center gap-2">
                <span className="micro-label rounded-full border border-charcoal bg-ivory px-3 py-1 text-charcoal">
                  {activeSummary.chapters}
                </span>
                <span className="micro-label text-pine">{activeSummary.range}</span>
              </div>
              <h3 className="text-2xl font-extrabold tracking-tight text-charcoal">
                {activeSummary.label}: {activeSummary.title}
              </h3>
              <p className="text-sm font-bold italic text-pine">
                &ldquo;{activeSummary.hook}&rdquo;
              </p>
              <p className="text-sm leading-relaxed text-charcoal sm:text-base">
                {activeSummary.summary}
              </p>
            </div>

            <div className="flex flex-col justify-between gap-4 md:col-span-4">
              <div className="space-y-2 border border-hairline bg-ivory p-4 callout-diag">
                <div className="micro-label text-pine">Key Takeaways</div>
                <ul className="space-y-2">
                  {activeSummary.keyIdeas.map((idea) => (
                    <li key={idea} className="flex items-start gap-2 text-xs leading-relaxed text-charcoal">
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-pine" aria-hidden="true" />
                      <span>{idea}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <Link
                href={activeSummary.route}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-charcoal bg-pine px-5 py-2.5 text-sm font-bold text-ivory transition-colors hover:bg-pine-dark"
              >
                Explore {activeSummary.label}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </DiagonalCard>
      </section>

      {/* Interactive 19-Chapter Table */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="micro-label text-pine">Interactive Index</span>
            <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-charcoal">
              All 19 Video Chapters
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  markCheckpoint("overview-chapter-explorer");
                }}
                placeholder="Search researcher or topic..."
                aria-label="Search video chapters"
                className="w-56 rounded-full border border-charcoal bg-ivory py-1.5 pl-9 pr-4 text-xs font-medium text-charcoal placeholder:text-stone sm:w-64"
              />
            </div>

            {([0, 1, 2, 3] as const).map((actFilter) => (
              <button
                key={actFilter}
                type="button"
                onClick={() => {
                  setChapterFilter(actFilter);
                  markCheckpoint("overview-chapter-explorer");
                }}
                className={`cursor-pointer rounded-full border px-3 py-1.5 text-xs font-bold transition-colors ${
                  chapterFilter === actFilter
                    ? "border-charcoal bg-pine text-ivory"
                    : "border-hairline bg-ivory text-charcoal hover:border-charcoal"
                }`}
              >
                {actFilter === 0 ? "All" : `Act ${actFilter}`}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto border border-charcoal bg-ivory card-diag-a">
          <table className="w-full min-w-[680px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-charcoal bg-ochre-soft">
                <th className="px-4 py-3 micro-label text-charcoal">#</th>
                <th className="px-4 py-3 micro-label text-charcoal">Time</th>
                <th className="px-4 py-3 micro-label text-charcoal">Act</th>
                <th className="px-4 py-3 micro-label text-charcoal">Chapter &amp; Summary</th>
                <th className="px-4 py-3 text-right micro-label text-charcoal">Jump</th>
              </tr>
            </thead>
            <tbody>
              {filteredChapters.map((ch) => (
                <tr
                  key={ch.number}
                  className="border-b border-hairline last:border-b-0 hover:bg-parchment"
                >
                  <td className="px-4 py-3 text-xs font-bold text-stone">{ch.number}</td>
                  <td className="px-4 py-3 font-mono text-xs font-bold text-pine">
                    {ch.timestamp}
                  </td>
                  <td className="px-4 py-3">
                    <Link
                      href={`/act-${ch.act}`}
                      className="inline-flex rounded-full border border-hairline bg-sage px-2.5 py-0.5 text-[11px] font-bold text-charcoal hover:border-charcoal"
                    >
                      Act {ch.act}
                    </Link>
                  </td>
                  <td className="px-4 py-3">
                    <div className="font-bold text-charcoal">{ch.title}</div>
                    <div className="mt-0.5 text-xs text-stone">{ch.takeaway}</div>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <a
                      href={youtubeTimestampUrl(ch.seconds)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-full border border-charcoal bg-ivory px-3 py-1 text-xs font-bold text-charcoal hover:bg-ochre"
                    >
                      Watch
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  </td>
                </tr>
              ))}
              {filteredChapters.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-4 py-8 text-center text-sm font-medium text-stone">
                    No chapters match &ldquo;{query}&rdquo;. Try clearing your search filter.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
