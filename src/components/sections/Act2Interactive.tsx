"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ExternalLink, RotateCcw } from "lucide-react";
import { DiagonalCard } from "@/components/ui/DiagonalCard";
import { SectionProgressBar } from "@/components/ui/SectionProgressBar";
import {
  MillDurkheimSvg,
  MoralPaletteSvg,
  ThreeEthicsSvg,
} from "@/components/visuals/FlatIllustrations";
import {
  CHECKPOINT_IDS,
  type FoundationId,
  type TastePreset,
  useCourseProgress,
} from "@/context/CourseProgressContext";
import { FOUNDATIONS, JENGA_BLOCKS, youtubeTimestampUrl } from "@/data/videoData";

const WEIRD_LETTERS = [
  {
    letter: "W",
    word: "Western",
    desc: "Rooted in European and North American traditions emphasizing personal autonomy over clan obligations.",
  },
  {
    letter: "E",
    word: "Educated",
    desc: "Heavy focus on university populations trained in analytical abstraction and harm-based debate.",
  },
  {
    letter: "I",
    word: "Industrialized",
    desc: "Work and survival rely on specialized markets rather than tight-knit multigenerational village labor.",
  },
  {
    letter: "R",
    word: "Rich",
    desc: "Material security reduces daily dependence on family loyalty and tight group safety nets.",
  },
  {
    letter: "D",
    word: "Democratic",
    desc: "Citizens negotiate rights as individual voters rather than fixed roles in hereditary hierarchies.",
  },
];

const ETHICS_ROWS = [
  {
    ethic: "Autonomy",
    protects: "Individual rights, freedom, welfare",
    foundations: "Care · Fairness · Liberty",
    weirdFocus: "Dominant Western default",
  },
  {
    ethic: "Community",
    protects: "Groups, families, duty, institutions",
    foundations: "Loyalty · Authority",
    weirdFocus: "Often distrusted or downplayed",
  },
  {
    ethic: "Divinity",
    protects: "Body, soul, sacred boundaries",
    foundations: "Sanctity / Degradation",
    weirdFocus: "Frequently dismissed as 'just disgust'",
  },
];

const CAMPAIGN_ROWS = [
  {
    dimension: "Core Pitch",
    kerry: "Detailed 10-point economic and policy plans",
    bush: "Short moral frames hitting gut intuition directly",
  },
  {
    dimension: "Primary Receptors",
    kerry: "Care and equality-based Fairness",
    bush: "Loyalty, Authority, proportional Fairness, plus Care",
  },
  {
    dimension: "Attack Framing",
    kerry: "Critiqued Bush policies as harmful or unfair",
    bush: "Labeled Kerry a 'flip-flopper' (betraying Loyalty/reliability)",
  },
  {
    dimension: "Welfare Framing",
    kerry: "Compassionate aid protecting vulnerable families",
    bush: "Taking from hardworking ants to give to lazy grasshoppers",
  },
];

export function Act2Interactive() {
  const {
    state,
    markCheckpoint,
    setFoundationScore,
    applyTastePreset,
    communityStats,
    authConfigured,
    user,
  } = useCourseProgress();
  const communityTaste = communityStats.tasteProfile;
  const [selectedLetter, setSelectedLetter] = useState("W");
  const [ethicsFilter, setEthicsFilter] = useState<"All" | "Autonomy" | "Community" | "Divinity">("All");
  const [activeFoundation, setActiveFoundation] = useState<FoundationId>("care");
  const [activePreset, setActivePreset] = useState<TastePreset | "custom">("balanced");
  const [removedBlocks, setRemovedBlocks] = useState<string[]>([]);
  const [campaignFocus, setCampaignFocus] = useState<"both" | "kerry" | "bush">("both");

  const activeLetterObj =
    WEIRD_LETTERS.find((l) => l.letter === selectedLetter) ?? WEIRD_LETTERS[0];
  const foundation =
    FOUNDATIONS.find((f) => f.id === activeFoundation) ?? FOUNDATIONS[0];
  const filteredEthics =
    ethicsFilter === "All"
      ? ETHICS_ROWS
      : ETHICS_ROWS.filter((row) => row.ethic === ethicsFilter);

  const intactBlocks = JENGA_BLOCKS.filter((b) => !removedBlocks.includes(b.id));
  const stability = intactBlocks.reduce((sum, b) => sum + b.weight, 0);

  return (
    <div className="space-y-12">
      {/* Act Hero */}
      <header className="grid items-center gap-8 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-7">
          <div className="flex flex-wrap items-center gap-2">
            <span className="micro-label rounded-full border border-charcoal bg-ochre px-3 py-1 text-charcoal">
              Act II · Chapters 8–13
            </span>
            <a
              href={youtubeTimestampUrl(789)}
              target="_blank"
              rel="noopener noreferrer"
              className="micro-label inline-flex items-center gap-1 rounded-full border border-hairline bg-ivory px-3 py-1 text-pine hover:border-charcoal"
            >
              13:09–21:37
              <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </a>
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-charcoal sm:text-5xl">
            The Six Moral Taste Receptors
          </h1>
          <p className="text-base leading-relaxed text-stone sm:text-lg">
            If your elephant drives your politics, what flavors set it off? Haidt maps six innate
            moral receptors—showing why liberals often cook with two main ingredients while
            conservatives season across the whole spice rack.
          </p>
        </div>

        <div className="lg:col-span-5">
          <DiagonalCard variant="sage" corner="a" border="charcoal" className="p-4">
            <ThreeEthicsSvg />
          </DiagonalCard>
        </div>
      </header>

      <SectionProgressBar
        label="Act II Interactive Progress"
        checkpointIds={CHECKPOINT_IDS.act2}
      />

      {/* Section 2.1: WEIRD + 3 Ethics */}
      <section className="space-y-5">
        <div>
          <span className="micro-label text-pine">Section 2.1 · Chapter 8</span>
          <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-charcoal sm:text-3xl">
            Why Western Morality Is WEIRD
          </h2>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-stone">
            Tap each letter tile to unpack the acronym, then filter Shweder&apos;s three global
            moral ethics below.
          </p>
        </div>

        <DiagonalCard variant="ochre" corner="a" border="charcoal" className="p-6">
          <div className="grid gap-6 md:grid-cols-12 md:items-center">
            <div className="flex flex-wrap gap-2.5 md:col-span-6">
              {WEIRD_LETTERS.map((item) => {
                const active = selectedLetter === item.letter;
                return (
                  <button
                    key={item.letter}
                    type="button"
                    onClick={() => {
                      setSelectedLetter(item.letter);
                      markCheckpoint("act2-weird-tiles");
                    }}
                    className={`flex h-16 w-16 cursor-pointer flex-col items-center justify-center border border-charcoal text-2xl font-extrabold transition-colors card-diag-a ${
                      active
                        ? "bg-pine text-ivory"
                        : "bg-ivory text-charcoal hover:bg-sage"
                    }`}
                    aria-label={`${item.letter} stands for ${item.word}`}
                  >
                    {item.letter}
                  </button>
                );
              })}
            </div>
            <div className="border border-charcoal bg-ivory p-5 md:col-span-6 callout-diag">
              <div className="micro-label text-pine">Letter {activeLetterObj.letter}</div>
              <h3 className="mt-1 text-xl font-extrabold text-charcoal">
                {activeLetterObj.word}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-stone">
                {activeLetterObj.desc}
              </p>
            </div>
          </div>
        </DiagonalCard>

        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-lg font-extrabold text-charcoal">
              Shweder&apos;s Three Ethics Table
            </h3>
            <div className="flex flex-wrap gap-2">
              {(["All", "Autonomy", "Community", "Divinity"] as const).map((filter) => (
                <button
                  key={filter}
                  type="button"
                  onClick={() => {
                    setEthicsFilter(filter);
                    markCheckpoint("act2-ethics-table");
                  }}
                  className={`cursor-pointer rounded-full border px-3.5 py-1 text-xs font-bold transition-colors ${
                    ethicsFilter === filter
                      ? "border-charcoal bg-pine text-ivory"
                      : "border-hairline bg-ivory text-charcoal hover:border-charcoal"
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>

          <div className="overflow-x-auto border border-charcoal bg-ivory card-diag-b">
            <table className="w-full min-w-[560px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-charcoal bg-sage">
                  <th className="px-4 py-3 micro-label text-charcoal">Ethic</th>
                  <th className="px-4 py-3 micro-label text-charcoal">Core Focus</th>
                  <th className="px-4 py-3 micro-label text-charcoal">Mapped Foundations</th>
                  <th className="px-4 py-3 micro-label text-charcoal">WEIRD Visibility</th>
                </tr>
              </thead>
              <tbody>
                {filteredEthics.map((row) => (
                  <tr key={row.ethic} className="border-b border-hairline last:border-b-0">
                    <td className="px-4 py-3 font-extrabold text-charcoal">{row.ethic}</td>
                    <td className="px-4 py-3 text-xs text-charcoal">{row.protects}</td>
                    <td className="px-4 py-3 text-xs font-bold text-pine">{row.foundations}</td>
                    <td className="px-4 py-3 text-xs text-stone">{row.weirdFocus}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Section 2.2: 6 Moral Foundations + Live Slider Mixer */}
      <section className="space-y-5">
        <div>
          <span className="micro-label text-pine">Section 2.2 · Chapters 9, 10 &amp; 12</span>
          <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-charcoal sm:text-3xl">
            Explore All Six Moral Taste Receptors
          </h2>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-stone">
            Pick a receptor pill to compare its evolutionary trigger against modern politics. Then
            adjust the six sliders below to build your own Moral Taste Profile—saved automatically
            in your browser.
          </p>
        </div>

        {/* Capsule Tab Explorer */}
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Six moral foundations">
          {FOUNDATIONS.map((f) => {
            const selected = activeFoundation === f.id;
            return (
              <button
                key={f.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => {
                  setActiveFoundation(f.id);
                  markCheckpoint("act2-foundation-tabs");
                }}
                className={`cursor-pointer rounded-full border px-4 py-2 text-xs font-bold transition-colors sm:text-sm ${
                  selected
                    ? "border-charcoal bg-pine text-ivory"
                    : "border-hairline bg-ivory text-charcoal hover:border-charcoal hover:bg-ochre-soft"
                }`}
              >
                {f.pair}
              </button>
            );
          })}
        </div>

        <DiagonalCard variant="sage" corner="a" border="charcoal" className="p-6">
          <div className="grid gap-6 md:grid-cols-12">
            <div className="space-y-3 md:col-span-6">
              <div className="flex flex-wrap items-center gap-2">
                <span className="micro-label rounded-full border border-charcoal bg-ivory px-3 py-1 text-charcoal">
                  {foundation.category}
                </span>
                <span className="micro-label text-pine">Ethic of {foundation.ethic}</span>
              </div>
              <h3 className="text-2xl font-extrabold text-charcoal">{foundation.pair}</h3>
              <p className="text-sm leading-relaxed text-charcoal">
                <strong>Evolutionary origin:</strong> {foundation.origin}
              </p>
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="border border-hairline bg-ivory p-3.5 callout-diag">
                  <div className="micro-label text-pine">Original Trigger</div>
                  <p className="mt-1 text-xs text-stone">{foundation.originalTrigger}</p>
                </div>
                <div className="border border-hairline bg-ivory p-3.5 callout-diag">
                  <div className="micro-label text-pine">Modern Trigger</div>
                  <p className="mt-1 text-xs text-stone">{foundation.modernTrigger}</p>
                </div>
              </div>
            </div>

            <div className="grid gap-3 md:col-span-6">
              <div className="border border-charcoal bg-ivory p-4 callout-diag">
                <div className="micro-label text-pine">Liberal Lens</div>
                <p className="mt-1 text-xs leading-relaxed text-charcoal">
                  {foundation.liberalLens}
                </p>
              </div>
              <div className="border border-charcoal bg-ochre-soft p-4 callout-diag">
                <div className="micro-label text-charcoal">Conservative Lens</div>
                <p className="mt-1 text-xs leading-relaxed text-charcoal">
                  {foundation.conservativeLens}
                </p>
              </div>
              <div className="border border-hairline bg-ivory p-3.5 text-xs text-stone callout-diag">
                <strong className="text-charcoal">Video example:</strong> {foundation.videoExample}
              </div>
            </div>
          </div>
        </DiagonalCard>

        {/* 6-Slider Moral Taste Profile Mixer */}
        <DiagonalCard variant="ivory" corner="b" border="charcoal" className="p-6">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="micro-label text-pine">Live Interactive Chart</span>
              <h3 className="text-xl font-extrabold text-charcoal">
                Moral Taste Profile Mixer
              </h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {(
                [
                  { id: "liberal", label: "Typical Liberal" },
                  { id: "conservative", label: "Typical Conservative" },
                  { id: "libertarian", label: "Libertarian" },
                  { id: "balanced", label: "Balanced" },
                ] as const
              ).map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => {
                    applyTastePreset(preset.id);
                    setActivePreset(preset.id);
                    markCheckpoint("act2-taste-mixer");
                  }}
                  className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-bold transition-colors ${
                    activePreset === preset.id
                      ? "border-charcoal bg-pine text-ivory"
                      : "border-hairline bg-parchment text-charcoal hover:border-charcoal"
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
            <div className="space-y-3 lg:col-span-5">
              {FOUNDATIONS.map((f) => (
                <label key={f.id} className="block space-y-1">
                  <div className="flex justify-between text-xs font-bold text-charcoal">
                    <span>{f.pair}</span>
                    <span className="text-pine">{state.tasteProfile[f.id]}</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={state.tasteProfile[f.id]}
                    onChange={(e) => {
                      setFoundationScore(f.id, Number(e.target.value));
                      setActivePreset("custom");
                      markCheckpoint("act2-taste-mixer");
                    }}
                    className="flat-slider"
                  />
                </label>
              ))}
            </div>
            <div className="lg:col-span-7">
              <MoralPaletteSvg
                profile={state.tasteProfile}
                communityAverage={
                  communityTaste.respondents > 0 ? communityTaste.averages : null
                }
              />
              <p className="mt-2 text-center text-[11px] text-stone">
                Presets illustrate the qualitative shapes discussed in Chapters 10 &amp; 12
                (not exact survey scores). Slide any bar to customize your own taste profile.
                {communityTaste.respondents > 0 && (
                  <>
                    {" "}
                    Dashed markers show the average of{" "}
                    <strong className="text-charcoal">
                      {communityTaste.respondents}
                    </strong>{" "}
                    signed-in{" "}
                    {communityTaste.respondents === 1 ? "learner" : "learners"}.
                  </>
                )}
                {authConfigured && !user && (
                  <> Sign in to include your profile in the community average.</>
                )}
              </p>
            </div>
          </div>
        </DiagonalCard>
      </section>

      {/* Section 2.3: Mill vs Durkheim Jenga Simulator + 2004 Campaign Table */}
      <section className="space-y-5">
        <div>
          <span className="micro-label text-pine">Section 2.3 · Chapters 11 &amp; 13</span>
          <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-charcoal sm:text-3xl">
            Free Atoms vs. the Jenga Tower (and 2004 Politics)
          </h2>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-stone">
            Pull blocks out of Durkheim&apos;s tower to see why removing binding traditions feels
            liberating through Mill&apos;s lens yet reckless through Durkheim&apos;s.
          </p>
        </div>

        <DiagonalCard variant="ochre" corner="a" border="charcoal" className="p-6">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <MillDurkheimSvg intactCount={intactBlocks.length} />
            </div>

            <div className="space-y-3 lg:col-span-5">
              <div className="flex items-center justify-between gap-2">
                <span className="micro-label text-pine">
                  Tower Integrity: {stability}%
                </span>
                <button
                  type="button"
                  onClick={() => setRemovedBlocks([])}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-charcoal bg-ivory px-3 py-1 text-xs font-bold text-charcoal hover:bg-sage"
                >
                  <RotateCcw className="h-3 w-3" aria-hidden="true" />
                  Rebuild
                </button>
              </div>
              <div className="h-3 w-full overflow-hidden rounded-full border border-charcoal bg-ivory">
                <div
                  className={`h-full transition-all duration-200 ${
                    stability <= 40 ? "bg-terracotta" : "bg-pine"
                  }`}
                  style={{ width: `${stability}%` }}
                />
              </div>

              <div className="space-y-2">
                {JENGA_BLOCKS.map((block) => {
                  const removed = removedBlocks.includes(block.id);
                  return (
                    <button
                      key={block.id}
                      type="button"
                      onClick={() => {
                        setRemovedBlocks((prev) =>
                          prev.includes(block.id)
                            ? prev.filter((id) => id !== block.id)
                            : [...prev, block.id]
                        );
                        markCheckpoint("act2-jenga-sim");
                      }}
                      className={`w-full cursor-pointer border px-3.5 py-2.5 text-left transition-colors callout-diag ${
                        removed
                          ? "border-dashed border-terracotta bg-terracotta-soft text-terracotta"
                          : "border-charcoal bg-ivory text-charcoal hover:bg-sage"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-extrabold">
                          {removed ? `Removed: ${block.label}` : block.label}
                        </span>
                        <span className="micro-label text-[10px]">{block.foundation}</span>
                      </div>
                      <p className="mt-0.5 text-[11px] opacity-90">{block.description}</p>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </DiagonalCard>

        {/* 2004 Campaign Table */}
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-lg font-extrabold text-charcoal">
              2004 Messaging Comparison: Bush vs. Kerry
            </h3>
            <div className="flex flex-wrap gap-2">
              {(["both", "kerry", "bush"] as const).map((view) => (
                <button
                  key={view}
                  type="button"
                  onClick={() => {
                    setCampaignFocus(view);
                    markCheckpoint("act2-campaign-table");
                  }}
                  className={`cursor-pointer rounded-full border px-3.5 py-1 text-xs font-bold capitalize transition-colors ${
                    campaignFocus === view
                      ? "border-charcoal bg-pine text-ivory"
                      : "border-hairline bg-ivory text-charcoal hover:border-charcoal"
                  }`}
                >
                  {view === "both" ? "Compare Both" : view}
                </button>
              ))}
            </div>
          </div>

          <div className="overflow-x-auto border border-charcoal bg-ivory card-diag-b">
            <table className="w-full min-w-[560px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-charcoal bg-sage">
                  <th className="px-4 py-3 micro-label text-charcoal">Angle</th>
                  {(campaignFocus === "both" || campaignFocus === "kerry") && (
                    <th className="px-4 py-3 micro-label text-pine">John Kerry (2004)</th>
                  )}
                  {(campaignFocus === "both" || campaignFocus === "bush") && (
                    <th className="px-4 py-3 micro-label text-charcoal">George W. Bush (2004)</th>
                  )}
                </tr>
              </thead>
              <tbody>
                {CAMPAIGN_ROWS.map((row) => (
                  <tr key={row.dimension} className="border-b border-hairline last:border-b-0">
                    <td className="px-4 py-3 font-bold text-charcoal">{row.dimension}</td>
                    {(campaignFocus === "both" || campaignFocus === "kerry") && (
                      <td className="px-4 py-3 text-xs text-stone">{row.kerry}</td>
                    )}
                    {(campaignFocus === "both" || campaignFocus === "bush") && (
                      <td className="px-4 py-3 text-xs text-stone">{row.bush}</td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <nav className="flex flex-wrap items-center justify-between gap-4 border-t border-hairline pt-6">
        <Link
          href="/act-1"
          className="inline-flex items-center gap-2 rounded-full border border-charcoal bg-ivory px-5 py-2.5 text-sm font-bold text-charcoal hover:bg-ochre-soft"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Act I
        </Link>
        <Link
          href="/act-3"
          className="inline-flex items-center gap-2 rounded-full border border-charcoal bg-pine px-6 py-2.5 text-sm font-bold text-ivory hover:bg-pine-dark"
        >
          Continue to Act III
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </nav>
    </div>
  );
}
