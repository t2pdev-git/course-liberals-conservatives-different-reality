"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2, ExternalLink, RotateCw } from "lucide-react";
import { DiagonalCard } from "@/components/ui/DiagonalCard";
import { SectionProgressBar } from "@/components/ui/SectionProgressBar";
import { ElephantRiderSvg, RuleSplitSvg } from "@/components/visuals/FlatIllustrations";
import {
  CHECKPOINT_IDS,
  useCourseProgress,
} from "@/context/CourseProgressContext";
import { TABOO_SCENARIOS, youtubeTimestampUrl } from "@/data/videoData";

interface RuleRow {
  id: string;
  scenario: string;
  normalVerdict: string;
  teacherSaysOk: string;
  cultureNote: string;
}

const RULE_ROWS: RuleRow[] = [
  {
    id: "uniform",
    scenario: "Wearing regular clothes instead of a school uniform",
    normalVerdict: "Rule broken (social convention)",
    teacherSaysOk: "Kids say: OK now!",
    cultureNote: "Treated as flexible in both Chicago and Orissa.",
  },
  {
    id: "swing",
    scenario: "Pushing another kid off a playground swing",
    normalVerdict: "Morally wrong (physical harm)",
    teacherSaysOk: "Kids say: STILL WRONG!",
    cultureNote: "Rationalists treated this harm verdict as universal morality.",
  },
  {
    id: "widow-fish",
    scenario: "A widow eating fish in Orissa, India",
    normalVerdict: "Chicago: personal choice · Orissa: moral violation",
    teacherSaysOk: "Orissa: STILL WRONG (sacred duty)",
    cultureNote: "Believed to stir libido and tear at the community's moral fabric.",
  },
  {
    id: "sal",
    scenario: "Eating beloved pet dog Sal after natural death",
    normalVerdict: "Harm-free, yet triggers instant disgust",
    teacherSaysOk: "Most still feel uneasy",
    cultureNote: "Exposes the gap between rationalist rules and gut intuition.",
  },
];

const RATIONALIST_CARDS = [
  {
    id: "turiel",
    frontTag: "Ch 2 · 02:46",
    frontTitle: "Elliot Turiel's Claim",
    frontPrompt: "Click to reveal what kids supposedly built morality on.",
    backText:
      "Kids distinguish teacher-changeable conventions (uniforms) from unchangeable harm rules (pushing off a swing). 20th-century rationalists concluded harm was the rock-solid universal core.",
  },
  {
    id: "ninety-six",
    frontTag: "Ch 3 · 04:22",
    frontTitle: "The 96% Blind Spot",
    frontPrompt: "Click to reveal who dominated psychology labs.",
    backText:
      "Roughly 96% of psychological research drew on Western (European and American) subjects—mistaking an individualistic slice of humanity for the universal default.",
  },
  {
    id: "shweder",
    frontTag: "Ch 3 · 04:32",
    frontTitle: "Chicago vs. Orissa",
    frontPrompt: "Click to reveal what changed across cultures.",
    backText:
      "In sociocentric Orissa, India, community cohesion comes first. Food and clothing rules weren't trivia—violating them tore at the social fabric and counted as real moral harm.",
  },
];

const EMPIRICAL_STUDIES = [
  {
    id: "damasio",
    tag: "Ch 5 · 08:29",
    title: "Antonio Damasio",
    hook: "Zero emotion, normal IQ—what happened at lunch?",
    detail:
      "Patients with ventromedial prefrontal cortex damage passed written moral tests easily, yet spent half an hour paralyzed deciding between a turkey or ham sandwich. Without the elephant's gut cues, every choice felt identical.",
  },
  {
    id: "todorov",
    tag: "Ch 5 · 09:26",
    title: "Alex Todorov",
    hook: "How fast can a photo predict a Senate race?",
    detail:
      "Flashing candidate photos for just one-tenth of a second—barely long enough to process hair—yielded gut impressions that accurately predicted Senate and congressional race outcomes.",
  },
  {
    id: "disgust",
    tag: "Ch 5 · 10:02",
    title: "Fart Spray & Hypnosis",
    hook: "Can a bad smell rewrite your moral verdict?",
    detail:
      "Unrelated disgust triggers—bad odor spray in the room or hypnotically pairing disgust with a mundane word like 'take'—made people judge harmless scenarios and decent characters far more harshly.",
  },
  {
    id: "perkins",
    tag: "Ch 7 · 12:01",
    title: "David Perkins",
    hook: "Does high IQ protect you from confirmation bias?",
    detail:
      "No. Smart participants built far more elaborate my-side justifications for their own view, yet were no better than average-IQ people at generating arguments for the opposing side.",
  },
];

export function Act1Interactive() {
  const { markCheckpoint } = useCourseProgress();
  const [authorityAllows, setAuthorityAllows] = useState(false);
  const [flippedRational, setFlippedRational] = useState<Record<string, boolean>>({});
  const [activeTaboo, setActiveTaboo] = useState<"dog" | "chicken" | "flag">("dog");
  const [refutedIds, setRefutedIds] = useState<string[]>([]);
  const [flippedStudies, setFlippedStudies] = useState<Record<string, boolean>>({});
  const [accountability, setAccountability] = useState(70);
  const [iqLevel, setIqLevel] = useState(65);
  const [thoughtView, setThoughtView] = useState<"all" | "exploratory" | "confirmatory">("all");

  const taboo = TABOO_SCENARIOS.find((t) => t.id === activeTaboo) ?? TABOO_SCENARIOS[0];
  const isRefuted = refutedIds.includes(taboo.id);

  // Derived qualitative indicators (not claiming exact lab percentages!)
  const spinStrength = Math.round(accountability * 0.55 + iqLevel * 0.45);
  const lawyerLabel =
    spinStrength >= 75
      ? "Elite Press Secretary: effortless my-side fort"
      : spinStrength >= 45
        ? "Busy Defense Attorney: selective evidence search"
        : "Quieter Rider: more room for exploratory curiosity";

  return (
    <div className="space-y-12">
      {/* Act Hero */}
      <header className="grid items-center gap-8 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-7">
          <div className="flex flex-wrap items-center gap-2">
            <span className="micro-label rounded-full border border-charcoal bg-ochre px-3 py-1 text-charcoal">
              Act I · Chapters 1–7
            </span>
            <a
              href={youtubeTimestampUrl(0)}
              target="_blank"
              rel="noopener noreferrer"
              className="micro-label inline-flex items-center gap-1 rounded-full border border-hairline bg-ivory px-3 py-1 text-pine hover:border-charcoal"
            >
              00:00–13:09
              <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </a>
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-charcoal sm:text-5xl">
            Intuition First, Reason Second
          </h1>
          <p className="text-base leading-relaxed text-stone sm:text-lg">
            We like to picture ourselves as calm courtroom judges weighing facts before deciding.
            Act I shows why moral psychology flipped that script upside down: gut reactions fire
            in milliseconds, and conscious reasoning arrives afterward to defend the verdict.
          </p>
        </div>

        <div className="lg:col-span-5">
          <DiagonalCard variant="ochre" corner="b" border="charcoal" className="p-4">
            <ElephantRiderSvg />
          </DiagonalCard>
        </div>
      </header>

      <SectionProgressBar
        label="Act I Interactive Progress"
        checkpointIds={CHECKPOINT_IDS.act1}
      />

      {/* Section 1.1 */}
      <section className="space-y-5">
        <div>
          <span className="micro-label text-pine">Section 1.1 · Chapters 1–3</span>
          <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-charcoal sm:text-3xl">
            Do We Learn Morality Through Reason?
          </h2>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-stone">
            Toggle the teacher&apos;s permission switch below to test Elliot Turiel&apos;s classic
            split between social conventions and harm rules—then flip each card to see why
            Richard Shweder broke that tidy model wide open.
          </p>
        </div>

        <RuleSplitSvg />

        {/* Interactive Rule-Sorting Table */}
        <DiagonalCard variant="ivory" corner="a" border="charcoal" className="overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-charcoal bg-sage p-4">
            <div>
              <div className="micro-label text-pine">Interactive Table</div>
              <div className="text-sm font-extrabold text-charcoal">
                Rule-Sorting Test: Convention vs. Moral Violation
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                setAuthorityAllows((prev) => !prev);
                markCheckpoint("act1-rule-table");
              }}
              className={`cursor-pointer rounded-full border border-charcoal px-4 py-2 text-xs font-bold transition-colors ${
                authorityAllows
                  ? "bg-pine text-ivory"
                  : "bg-ivory text-charcoal hover:bg-ochre"
              }`}
            >
              Authority Permits: {authorityAllows ? "ON" : "OFF"}
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-hairline bg-parchment">
                  <th className="px-4 py-3 micro-label text-charcoal">Scenario</th>
                  <th className="px-4 py-3 micro-label text-charcoal">
                    {authorityAllows ? "If Teacher / Authority Says It's OK" : "Default Verdict"}
                  </th>
                  <th className="px-4 py-3 micro-label text-charcoal">Why It Matters</th>
                </tr>
              </thead>
              <tbody>
                {RULE_ROWS.map((row) => (
                  <tr key={row.id} className="border-b border-hairline last:border-b-0">
                    <td className="px-4 py-3 font-bold text-charcoal">{row.scenario}</td>
                    <td className="px-4 py-3">
                      <span
                        className={`inline-flex rounded-full border px-3 py-1 text-xs font-bold ${
                          authorityAllows && row.id === "uniform"
                            ? "border-pine bg-pine-soft text-pine"
                            : "border-hairline bg-ochre-soft text-charcoal"
                        }`}
                      >
                        {authorityAllows ? row.teacherSaysOk : row.normalVerdict}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-xs text-stone">{row.cultureNote}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </DiagonalCard>

        {/* 3 Click-to-Reveal Rationalist Flipcards */}
        <div className="grid gap-4 md:grid-cols-3">
          {RATIONALIST_CARDS.map((card, i) => {
            const open = Boolean(flippedRational[card.id]);
            return (
              <button
                key={card.id}
                type="button"
                onClick={() => {
                  setFlippedRational((prev) => ({ ...prev, [card.id]: !prev[card.id] }));
                  markCheckpoint("act1-rationalist-cards");
                }}
                className={`flex min-h-[172px] cursor-pointer flex-col justify-between border border-charcoal p-5 text-left transition-colors ${
                  i === 1 ? "card-diag-b" : "card-diag-a"
                } ${open ? "bg-ivory" : i % 2 === 0 ? "bg-sage" : "bg-ochre-soft"}`}
              >
                <div className="flex w-full items-center justify-between gap-2">
                  <span className="micro-label text-pine">{card.frontTag}</span>
                  <RotateCw className="h-3.5 w-3.5 text-stone" aria-hidden="true" />
                </div>
                {!open ? (
                  <div className="mt-3 space-y-1.5">
                    <h3 className="text-lg font-extrabold text-charcoal">{card.frontTitle}</h3>
                    <p className="text-xs font-medium text-stone">{card.frontPrompt}</p>
                  </div>
                ) : (
                  <p className="mt-3 text-xs leading-relaxed text-charcoal animate-slide-reveal">
                    {card.backText}
                  </p>
                )}
                <span className="mt-3 text-[11px] font-bold text-pine">
                  {open ? "Click to flip back" : "Click to reveal"}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Section 1.2 */}
      <section className="space-y-5">
        <div>
          <span className="micro-label text-pine">Section 1.2 · Chapter 4</span>
          <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-charcoal sm:text-3xl">
            Moral Dumbfounding: When Logic Hits a Wall
          </h2>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-stone">
            Haidt deliberately designed harmless taboo scenarios to strip away every victim. Pick
            a story below, then click to refute the invented harm participants typically grab for.
          </p>
        </div>

        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Harmless taboo scenarios">
          {TABOO_SCENARIOS.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={activeTaboo === item.id}
              onClick={() => {
                setActiveTaboo(item.id);
                markCheckpoint("act1-taboo-tabs");
              }}
              className={`cursor-pointer rounded-full border px-4 py-2 text-xs font-bold transition-colors sm:text-sm ${
                activeTaboo === item.id
                  ? "border-charcoal bg-pine text-ivory"
                  : "border-hairline bg-ivory text-charcoal hover:border-charcoal hover:bg-ochre-soft"
              }`}
            >
              {item.title}
            </button>
          ))}
        </div>

        <DiagonalCard variant="ochre" corner="b" border="charcoal" className="p-6">
          <div className="grid gap-6 md:grid-cols-12">
            <div className="space-y-3 md:col-span-7">
              <div className="flex flex-wrap items-center gap-2">
                <span className="micro-label text-pine">{taboo.chapter}</span>
                <a
                  href={youtubeTimestampUrl(taboo.timestamp)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-full border border-hairline bg-ivory px-2.5 py-0.5 text-[11px] font-bold text-pine hover:border-charcoal"
                >
                  Watch clip
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              </div>
              <h3 className="text-xl font-extrabold text-charcoal">{taboo.title}</h3>
              <p className="text-sm leading-relaxed text-charcoal">{taboo.summary}</p>
              <div className="border border-hairline bg-ivory p-4 callout-diag">
                <div className="micro-label text-pine">Why No Physical Victim Exists</div>
                <p className="mt-1 text-xs leading-relaxed text-stone">{taboo.whyHarmless}</p>
              </div>
            </div>

            <div className="flex flex-col justify-between gap-4 border border-charcoal bg-ivory p-5 md:col-span-5 callout-diag">
              <div className="space-y-2">
                <div className="micro-label text-terracotta">Typical Invented Harm</div>
                <p className="text-sm font-bold text-charcoal">
                  &ldquo;{taboo.commonInvention}&rdquo;
                </p>
              </div>

              {!isRefuted ? (
                <button
                  type="button"
                  onClick={() => {
                    setRefutedIds((prev) => [...prev, taboo.id]);
                    markCheckpoint("act1-dumbfounding-refuter");
                  }}
                  className="cursor-pointer rounded-full border border-charcoal bg-pine px-4 py-2.5 text-xs font-bold text-ivory hover:bg-pine-dark"
                >
                  Refute This Invented Harm
                </button>
              ) : (
                <div className="space-y-2 animate-slide-reveal">
                  <div className="border border-pine bg-pine-soft p-3 text-xs font-semibold text-pine callout-diag">
                    <strong>Refuted:</strong> {taboo.refutation}
                  </div>
                  <p className="text-xs leading-relaxed text-stone">
                    <strong className="text-charcoal">Dumbfounding effect:</strong>{" "}
                    {taboo.dumbfoundingNote}
                  </p>
                </div>
              )}
            </div>
          </div>
        </DiagonalCard>
      </section>

      {/* Section 1.3 */}
      <section className="space-y-5">
        <div>
          <span className="micro-label text-pine">Section 1.3 · Chapters 5–7</span>
          <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-charcoal sm:text-3xl">
            Evidence Behind the Press Secretary Mind
          </h2>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-stone">
            Four landmark findings explain why smart, accountable people often argue harder for
            their first gut impression instead of uncovering truth.
          </p>
        </div>

        {/* 4 Flipcards */}
        <div className="grid gap-4 sm:grid-cols-2">
          {EMPIRICAL_STUDIES.map((study, idx) => {
            const flipped = Boolean(flippedStudies[study.id]);
            return (
              <button
                key={study.id}
                type="button"
                onClick={() => {
                  setFlippedStudies((prev) => ({ ...prev, [study.id]: !prev[study.id] }));
                  markCheckpoint("act1-study-cards");
                }}
                className={`flex min-h-[164px] cursor-pointer flex-col justify-between border border-charcoal p-5 text-left transition-colors ${
                  idx % 2 === 0 ? "card-diag-a bg-sage" : "card-diag-b bg-ochre-soft"
                } ${flipped ? "!bg-ivory" : ""}`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="micro-label text-pine">{study.tag}</span>
                  <CheckCircle2
                    className={`h-4 w-4 ${flipped ? "text-pine" : "text-hairline"}`}
                    aria-hidden="true"
                  />
                </div>
                {!flipped ? (
                  <div className="mt-2 space-y-1">
                    <h3 className="text-lg font-extrabold text-charcoal">{study.title}</h3>
                    <p className="text-xs font-medium text-stone">{study.hook}</p>
                  </div>
                ) : (
                  <p className="mt-2 text-xs leading-relaxed text-charcoal animate-slide-reveal">
                    <strong className="text-pine">{study.title}:</strong> {study.detail}
                  </p>
                )}
                <span className="mt-3 text-[11px] font-bold text-pine">
                  {flipped ? "Flip back" : "Click to inspect study"}
                </span>
              </button>
            );
          })}
        </div>

        {/* Adjustable Accountability & IQ Sliders */}
        <DiagonalCard variant="sage" corner="a" border="charcoal" className="p-6">
          <div className="grid gap-6 md:grid-cols-12 md:items-center">
            <div className="space-y-4 md:col-span-7">
              <div>
                <span className="micro-label text-pine">Adjustable Conceptual Simulator</span>
                <h3 className="text-xl font-extrabold text-charcoal">
                  Tetlock + Perkins Spin Meter
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-stone">
                  Slide both levers to visualize the video&apos;s qualitative thesis: higher social
                  accountability plus sharper IQ upgrades your inner defense attorney rather than
                  silencing your elephant.
                </p>
              </div>

              <label className="block space-y-1.5">
                <div className="flex justify-between text-xs font-bold text-charcoal">
                  <span>Accountability Pressure (Tetlock)</span>
                  <span className="text-pine">{accountability}%</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={accountability}
                  onChange={(e) => {
                    setAccountability(Number(e.target.value));
                    markCheckpoint("act1-sliders");
                  }}
                  className="flat-slider"
                />
              </label>

              <label className="block space-y-1.5">
                <div className="flex justify-between text-xs font-bold text-charcoal">
                  <span>Analytical Intelligence / IQ (Perkins)</span>
                  <span className="text-pine">{iqLevel}%</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={iqLevel}
                  onChange={(e) => {
                    setIqLevel(Number(e.target.value));
                    markCheckpoint("act1-sliders");
                  }}
                  className="flat-slider"
                />
              </label>
            </div>

            <div className="space-y-3 border border-charcoal bg-ivory p-5 md:col-span-5 callout-diag">
              <div className="micro-label text-pine">Confirmatory Spin Output</div>
              <div className="text-lg font-extrabold text-charcoal">{lawyerLabel}</div>
              <div className="h-4 w-full overflow-hidden rounded-full border border-charcoal bg-parchment">
                <div
                  className={`h-full transition-all duration-200 ${
                    spinStrength >= 75 ? "bg-terracotta" : "bg-pine"
                  }`}
                  style={{ width: `${spinStrength}%` }}
                />
              </div>
              <p className="text-xs leading-relaxed text-stone">
                Conceptual illustration only (not a lab metric). Watch your elephant when everyone
                is listening—especially when you feel smartest in the room.
              </p>
            </div>
          </div>
        </DiagonalCard>

        {/* Exploratory vs Confirmatory Table */}
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-lg font-extrabold text-charcoal">
              Exploratory vs. Confirmatory Thought
            </h3>
            <div className="flex flex-wrap gap-2">
              {(["all", "exploratory", "confirmatory"] as const).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => {
                    setThoughtView(mode);
                    markCheckpoint("act1-thought-table");
                  }}
                  className={`cursor-pointer rounded-full border px-3.5 py-1 text-xs font-bold capitalize transition-colors ${
                    thoughtView === mode
                      ? "border-charcoal bg-pine text-ivory"
                      : "border-hairline bg-ivory text-charcoal hover:border-charcoal"
                  }`}
                >
                  {mode}
                </button>
              ))}
            </div>
          </div>

          <div className="overflow-x-auto border border-charcoal bg-ivory card-diag-b">
            <table className="w-full min-w-[560px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-charcoal bg-ochre-soft">
                  <th className="px-4 py-3 micro-label text-charcoal">Dimension</th>
                  {(thoughtView === "all" || thoughtView === "exploratory") && (
                    <th className="px-4 py-3 micro-label text-pine">Exploratory Thought</th>
                  )}
                  {(thoughtView === "all" || thoughtView === "confirmatory") && (
                    <th className="px-4 py-3 micro-label text-terracotta">Confirmatory Thought</th>
                  )}
                </tr>
              </thead>
              <tbody>
                {[
                  ["Goal", "Find the best truth across views", "Defend a pre-chosen conclusion"],
                  ["Metaphor", "Impartial scientist or judge", "Defense attorney or press secretary"],
                  ["Opposite View", "Genuinely explored and steelmanned", "Refuted, mocked, or ignored"],
                  ["Trigger", "Low social stake & genuine curiosity", "Accountability to an audience or tribe"],
                ].map(([dim, exp, conf]) => (
                  <tr key={dim} className="border-b border-hairline last:border-b-0">
                    <td className="px-4 py-3 font-bold text-charcoal">{dim}</td>
                    {(thoughtView === "all" || thoughtView === "exploratory") && (
                      <td className="px-4 py-3 text-xs text-stone">{exp}</td>
                    )}
                    {(thoughtView === "all" || thoughtView === "confirmatory") && (
                      <td className="px-4 py-3 text-xs text-stone">{conf}</td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Bottom Route Nav */}
      <nav className="flex flex-wrap items-center justify-between gap-4 border-t border-hairline pt-6">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full border border-charcoal bg-ivory px-5 py-2.5 text-sm font-bold text-charcoal hover:bg-ochre-soft"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Overview
        </Link>
        <Link
          href="/act-2"
          className="inline-flex items-center gap-2 rounded-full border border-charcoal bg-pine px-6 py-2.5 text-sm font-bold text-ivory hover:bg-pine-dark"
        >
          Continue to Act II
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </nav>
    </div>
  );
}
