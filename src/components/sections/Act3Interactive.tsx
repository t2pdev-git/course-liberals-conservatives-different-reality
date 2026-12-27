"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Check, ExternalLink } from "lucide-react";
import { DiagonalCard } from "@/components/ui/DiagonalCard";
import { SectionProgressBar } from "@/components/ui/SectionProgressBar";
import {
  ChimpBeeSvg,
  ConversationFlowSvg,
  SimulationRankSvg,
} from "@/components/visuals/FlatIllustrations";
import {
  CHECKPOINT_IDS,
  useCourseProgress,
} from "@/context/CourseProgressContext";
import { youtubeTimestampUrl } from "@/data/videoData";

const HIVE_TRIGGERS = [
  {
    id: "911",
    label: "Crisis & Patriotism (9/11)",
    chapter: "Ch 15 · 24:17",
    body: "Jonathan Haidt describes himself as a liberal, individualistic academic who rarely felt patriotic. After 9/11, the alarm glass broke and he suddenly felt an urge to put an American flag decal on his car—without writing a single pros-and-cons list.",
    effect: "Threat flips the hive switch instantaneously, binding the tribe into shared solidarity.",
  },
  {
    id: "awe",
    label: "Awe in Nature",
    chapter: "Ch 15 · 24:50",
    body: "Standing at the edge of the Grand Canyon or looking up at a star-filled sky confronts the brain with vastness it struggles to fit inside ordinary ego categories.",
    effect: "The petty self shrinks and you feel plugged into something far larger than your job or status.",
  },
  {
    id: "sync",
    label: "Synchronized Movement",
    chapter: "Ch 15 · 25:07",
    body: "Choirs singing in tight harmony, military units marching in step, or teenagers pulsing together at an electronic music rave all rely on the exact same physical mechanism.",
    effect: "Moving together aligns the elephants emotionally, creating Durkheim's collective effervescence.",
  },
] as const;

const RELIGION_DEBATE = [
  {
    lens: "Core Metaphor",
    atheists: "A dangerous delusion or 'mind virus'",
    durkheim: "A crab's hard outer 'moral exoskeleton'",
  },
  {
    lens: "What They Focus On",
    atheists: "Whether ancient texts are scientifically true",
    durkheim: "How rituals bind selfish chimps into high-trust groups",
  },
  {
    lens: "Key Examples",
    atheists: "Doctrinal errors and religious conflict",
    durkheim: "Fasting, kneeling, singing, sacred shared holidays",
  },
  {
    lens: "Main Trade-Off",
    atheists: "Values scientific accuracy; misses group cohesion",
    durkheim: "Explains high trust; warns morality also blinds outsiders",
  },
];

const THANKSGIVING_QUOTES = [
  {
    id: "flag-quote",
    statement: "“It feels disrespectful when people stay silent or kneel during the anthem.”",
    receptor: "Loyalty / Betrayal (+ Sanctity)",
    nuance:
      "Rather than debating whether anyone was physically hurt, recognize they are defending a sacred symbol of shared team identity.",
  },
  {
    id: "eco-quote",
    statement: "“Developing that pristine old-growth forest feels like desecrating something pure.”",
    receptor: "Unlabeled Sanctity (Liberal Trigger)",
    nuance:
      "Proof of Chapter 18's twist: liberals rarely use the word 'sanctity,' yet their elephant fires the exact same purity alarm around unspoiled nature.",
  },
  {
    id: "tax-quote",
    statement: "“It just isn't fair to take from the person working 60 hours to hand it to someone who won't try.”",
    receptor: "Proportional Fairness (Karma)",
    nuance:
      "Both sides care deeply about fairness. Here the alarm is tuned to effort-and-reward rather than equal outcomes.",
  },
];

const CHECKLIST_ITEMS = [
  {
    id: "step-pause",
    label: "Pause before unleashing my inner press secretary.",
  },
  {
    id: "step-spot",
    label: "Name which of the 6 moral taste receptors is firing in the other person.",
  },
  {
    id: "step-appreciate",
    label: "Find at least one valid human concern inside their moral foundation.",
  },
];

export function Act3Interactive() {
  const { markCheckpoint } = useCourseProgress();
  const [beePercent, setBeePercent] = useState(10);
  const [activeTrigger, setActiveTrigger] = useState<(typeof HIVE_TRIGGERS)[number]["id"]>("911");
  const [religionView, setReligionView] = useState<"both" | "atheists" | "durkheim">("both");
  const [guess, setGuess] = useState<string | null>(null);
  const [decodedIds, setDecodedIds] = useState<string[]>([]);
  const [checkedSteps, setCheckedSteps] = useState<string[]>([]);

  const trigger =
    HIVE_TRIGGERS.find((t) => t.id === activeTrigger) ?? HIVE_TRIGGERS[0];

  const modeLabel =
    beePercent <= 20
      ? "Everyday Chimp Mode (90/10 baseline)"
      : beePercent <= 55
        ? "Warming Up: team identity & shared norms"
        : "Hive Switch Flipped: sacred collective effervescence";

  return (
    <div className="space-y-12">
      {/* Act Hero */}
      <header className="grid items-center gap-8 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-7">
          <div className="flex flex-wrap items-center gap-2">
            <span className="micro-label rounded-full border border-charcoal bg-ochre px-3 py-1 text-charcoal">
              Act III · Chapters 14–19
            </span>
            <a
              href={youtubeTimestampUrl(1297)}
              target="_blank"
              rel="noopener noreferrer"
              className="micro-label inline-flex items-center gap-1 rounded-full border border-hairline bg-ivory px-3 py-1 text-pine hover:border-charcoal"
            >
              21:37–30:19
              <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </a>
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-charcoal sm:text-5xl">
            Tribalism, the Hive Switch &amp; Bridging the Divide
          </h1>
          <p className="text-base leading-relaxed text-stone sm:text-lg">
            Why do humans fight so fiercely for groups, flags, and rituals? Because evolution
            built us to cooperate like bees when tribes compete—and the same moral matrix that
            binds us tightly inside a team blinds us to everyone outside it.
          </p>
        </div>

        <div className="lg:col-span-5">
          <DiagonalCard variant="ochre" corner="b" border="charcoal" className="p-4">
            <ConversationFlowSvg />
            <p className="mt-3 text-center text-xs font-semibold text-stone">
              Treat righteousness as an evolved feature, not a programming bug.
            </p>
          </DiagonalCard>
        </div>
      </header>

      <SectionProgressBar
        label="Act III Interactive Progress"
        checkpointIds={CHECKPOINT_IDS.act3}
      />

      {/* Section 3.1: 90% Chimp, 10% Bee + Hive Switch */}
      <section className="space-y-5">
        <div>
          <span className="micro-label text-pine">Section 3.1 · Chapters 14–15</span>
          <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-charcoal sm:text-3xl">
            90% Chimp, 10% Bee &amp; the Hive Switch
          </h2>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-stone">
            Chimps use sticks to catch termites, yet you never see two chimps carrying a log
            together. Slide Durkheim&apos;s <em>homo duplex</em> meter below to flip from selfish
            everyday mode into sacred hive mode.
          </p>
        </div>

        <DiagonalCard variant="sage" corner="a" border="charcoal" className="space-y-5 p-6">
          <ChimpBeeSvg beePercent={beePercent} />
          <label className="block space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-charcoal">
              <span>Slide the Hive Switch (Bee Share)</span>
              <span className="rounded-full border border-charcoal bg-ivory px-3 py-0.5 text-pine">
                {modeLabel}
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={100}
              value={beePercent}
              onChange={(e) => {
                setBeePercent(Number(e.target.value));
                markCheckpoint("act3-chimp-bee-slider");
              }}
              className="flat-slider"
            />
          </label>
        </DiagonalCard>

        <div className="space-y-3">
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Hive switch triggers">
            {HIVE_TRIGGERS.map((item) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={activeTrigger === item.id}
                onClick={() => {
                  setActiveTrigger(item.id);
                  markCheckpoint("act3-hive-tabs");
                }}
                className={`cursor-pointer rounded-full border px-4 py-2 text-xs font-bold transition-colors sm:text-sm ${
                  activeTrigger === item.id
                    ? "border-charcoal bg-pine text-ivory"
                    : "border-hairline bg-ivory text-charcoal hover:border-charcoal hover:bg-ochre-soft"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <DiagonalCard variant="ochre" corner="b" border="charcoal" className="p-6">
            <div className="grid gap-4 md:grid-cols-12 md:items-center">
              <div className="space-y-2 md:col-span-8">
                <span className="micro-label text-pine">{trigger.chapter}</span>
                <h3 className="text-xl font-extrabold text-charcoal">{trigger.label}</h3>
                <p className="text-sm leading-relaxed text-charcoal">{trigger.body}</p>
              </div>
              <div className="border border-charcoal bg-ivory p-4 md:col-span-4 callout-diag">
                <div className="micro-label text-pine">Psychological Effect</div>
                <p className="mt-1 text-xs leading-relaxed text-stone">{trigger.effect}</p>
              </div>
            </div>
          </DiagonalCard>
        </div>
      </section>

      {/* Section 3.2: Religion Exoskeleton Table + Simulation Study Predictor */}
      <section className="space-y-5">
        <div>
          <span className="micro-label text-pine">Section 3.2 · Chapters 16–17</span>
          <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-charcoal sm:text-3xl">
            The Moral Exoskeleton &amp; Who Understands Whom
          </h2>
        </div>

        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-lg font-extrabold text-charcoal">
              New Atheists vs. Durkheim on Religion
            </h3>
            <div className="flex flex-wrap gap-2">
              {(
                [
                  { id: "both", label: "Both Lenses" },
                  { id: "atheists", label: "New Atheists" },
                  { id: "durkheim", label: "Durkheim" },
                ] as const
              ).map((mode) => (
                <button
                  key={mode.id}
                  type="button"
                  onClick={() => {
                    setReligionView(mode.id);
                    markCheckpoint("act3-religion-table");
                  }}
                  className={`cursor-pointer rounded-full border px-3.5 py-1 text-xs font-bold transition-colors ${
                    religionView === mode.id
                      ? "border-charcoal bg-pine text-ivory"
                      : "border-hairline bg-ivory text-charcoal hover:border-charcoal"
                  }`}
                >
                  {mode.label}
                </button>
              ))}
            </div>
          </div>

          <div className="overflow-x-auto border border-charcoal bg-ivory card-diag-a">
            <table className="w-full min-w-[560px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-charcoal bg-sage">
                  <th className="px-4 py-3 micro-label text-charcoal">Lens</th>
                  {(religionView === "both" || religionView === "atheists") && (
                    <th className="px-4 py-3 micro-label text-terracotta">
                      New Atheists (Rationalist)
                    </th>
                  )}
                  {(religionView === "both" || religionView === "durkheim") && (
                    <th className="px-4 py-3 micro-label text-pine">
                      Durkheim (Evolutionary)
                    </th>
                  )}
                </tr>
              </thead>
              <tbody>
                {RELIGION_DEBATE.map((row) => (
                  <tr key={row.lens} className="border-b border-hairline last:border-b-0">
                    <td className="px-4 py-3 font-bold text-charcoal">{row.lens}</td>
                    {(religionView === "both" || religionView === "atheists") && (
                      <td className="px-4 py-3 text-xs text-stone">{row.atheists}</td>
                    )}
                    {(religionView === "both" || religionView === "durkheim") && (
                      <td className="px-4 py-3 text-xs text-stone">{row.durkheim}</td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Simulation Study Predictor */}
        <DiagonalCard variant="sage" corner="b" border="charcoal" className="space-y-5 p-6">
          <div className="space-y-2">
            <span className="micro-label text-pine">Guess Before Revealing · Ch 17 (26:59)</span>
            <h3 className="text-xl font-extrabold text-charcoal">
              Who Predicted the Other Side Most Accurately?
            </h3>
            <p className="text-sm text-charcoal">
              Researchers asked liberals, conservatives, and independents to answer moral surveys
              pretending to be the opposite side. Which group scored <strong>most accurate</strong>?
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {["Independents", "Conservatives", "Liberals", "Very Liberal"].map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => {
                  setGuess(option);
                  markCheckpoint("act3-simulation-predictor");
                }}
                className={`cursor-pointer rounded-full border px-4 py-2 text-xs font-bold transition-colors sm:text-sm ${
                  guess === option
                    ? "border-charcoal bg-pine text-ivory"
                    : "border-charcoal bg-ivory text-charcoal hover:bg-ochre"
                }`}
              >
                {option}
              </button>
            ))}
          </div>

          {guess && (
            <div className="space-y-4 animate-slide-reveal">
              <div className="border border-pine bg-ivory p-4 callout-diag">
                <p className="text-sm font-extrabold text-pine">
                  {guess === "Independents"
                    ? "You nailed it! Independents topped the simulation test."
                    : `Good guess—the actual winner was Independents, with Conservatives close behind.`}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-stone">
                  If your moral kitchen holds only Care and Fairness spices, another chef cooking
                  with Loyalty, Authority, and Sanctity looks cruel or irrational instead of
                  differently motivated.
                </p>
              </div>
              <SimulationRankSvg />
            </div>
          )}
        </DiagonalCard>
      </section>

      {/* Section 3.3: Thanksgiving Decoder + 3-Step Checklist */}
      <section className="space-y-5">
        <div>
          <span className="micro-label text-pine">Section 3.3 · Chapters 18–19</span>
          <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-charcoal sm:text-3xl">
            Better Conversations at the Thanksgiving Table
          </h2>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-stone">
            Click each quote to translate it into moral taste receptors—including a reminder that
            liberals carry binding receptors too, just wearing different labels.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {THANKSGIVING_QUOTES.map((item, idx) => {
            const decoded = decodedIds.includes(item.id);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  if (!decoded) setDecodedIds((prev) => [...prev, item.id]);
                  markCheckpoint("act3-thanksgiving-decoder");
                }}
                className={`flex min-h-[196px] cursor-pointer flex-col justify-between border border-charcoal p-5 text-left transition-colors ${
                  idx === 1 ? "card-diag-b bg-ochre-soft" : "card-diag-a bg-ivory"
                }`}
              >
                <span className="micro-label text-pine">Statement {idx + 1}</span>
                <p className="mt-2 text-sm font-bold leading-snug text-charcoal">
                  {item.statement}
                </p>
                {decoded ? (
                  <div className="mt-3 space-y-1 border-t border-hairline pt-3 animate-slide-reveal">
                    <div className="text-xs font-extrabold text-pine">{item.receptor}</div>
                    <p className="text-[11px] leading-relaxed text-stone">{item.nuance}</p>
                  </div>
                ) : (
                  <span className="mt-3 inline-flex w-fit rounded-full border border-charcoal bg-sage px-3 py-1 text-[11px] font-bold text-charcoal">
                    Decode Receptor
                  </span>
                )}
              </button>
            );
          })}
        </div>

        <DiagonalCard variant="sage" corner="a" border="charcoal" className="p-6">
          <div className="grid gap-6 md:grid-cols-12 md:items-center">
            <div className="space-y-2 md:col-span-5">
              <span className="micro-label text-pine">Personal Practice</span>
              <h3 className="text-xl font-extrabold text-charcoal">
                3-Step Elephant Check
              </h3>
              <p className="text-xs leading-relaxed text-stone">
                Check off each habit you want to try the next time politics gets heated. Remember:
                thinking you are the lone exception is probably what your elephant wants.
              </p>
            </div>
            <div className="space-y-2.5 md:col-span-7">
              {CHECKLIST_ITEMS.map((item) => {
                const checked = checkedSteps.includes(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setCheckedSteps((prev) =>
                        prev.includes(item.id)
                          ? prev.filter((id) => id !== item.id)
                          : [...prev, item.id]
                      );
                      markCheckpoint("act3-elephant-checklist");
                    }}
                    className={`flex w-full cursor-pointer items-center gap-3 border px-4 py-3 text-left text-sm font-bold transition-colors callout-diag ${
                      checked
                        ? "border-pine bg-pine-soft text-pine"
                        : "border-charcoal bg-ivory text-charcoal hover:bg-ochre-soft"
                    }`}
                  >
                    <span
                      className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                        checked
                          ? "border-pine bg-pine text-ivory"
                          : "border-charcoal bg-parchment"
                      }`}
                    >
                      {checked && <Check className="h-3 w-3" aria-hidden="true" />}
                    </span>
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </DiagonalCard>
      </section>

      <nav className="flex flex-wrap items-center justify-between gap-4 border-t border-hairline pt-6">
        <Link
          href="/act-2"
          className="inline-flex items-center gap-2 rounded-full border border-charcoal bg-ivory px-5 py-2.5 text-sm font-bold text-charcoal hover:bg-ochre-soft"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Act II
        </Link>
        <Link
          href="/quizzes"
          className="inline-flex items-center gap-2 rounded-full border border-charcoal bg-pine px-6 py-2.5 text-sm font-bold text-ivory hover:bg-pine-dark"
        >
          Take the 3 Quizzes (35 Questions)
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </nav>
    </div>
  );
}
