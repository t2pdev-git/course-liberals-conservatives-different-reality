import React from "react";
import type { FoundationId } from "@/context/CourseProgressContext";
import { FOUNDATIONS } from "@/data/videoData";

/**
 * 1. Divided Mind: Massive Intuitive Elephant + Tiny Rider (Press Secretary)
 */
export function ElephantRiderSvg({ className = "w-full h-auto" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 560 280"
      className={className}
      role="img"
      aria-label="Flat vector illustration of Haidt's Elephant and Rider metaphor: a large sage-teal elephant representing automatic intuition carrying a small rider representing conscious reasoning."
    >
      <rect x="0" y="0" width="560" height="280" rx="18" fill="#FBF8F1" stroke="#C7BFA9" strokeWidth="1.5" />
      {/* Ground line */}
      <line x1="28" y1="236" x2="532" y2="236" stroke="#222222" strokeWidth="2" />
      {/* Direction Arrow */}
      <path d="M 380 120 L 512 120" stroke="#1A6B66" strokeWidth="4" strokeLinecap="round" />
      <polygon points="504,108 526,120 504,132" fill="#1A6B66" stroke="#222222" strokeWidth="1.5" />
      <text x="452" y="102" textAnchor="middle" fill="#1A6B66" fontSize="11" fontWeight="800" letterSpacing="1.6">
        GUT FIRST
      </text>

      {/* Massive Elephant Body */}
      <g>
        {/* Back Legs */}
        <rect x="116" y="176" width="38" height="60" rx="10" fill="#A9C6BE" stroke="#222222" strokeWidth="2" />
        <rect x="236" y="176" width="38" height="60" rx="10" fill="#A9C6BE" stroke="#222222" strokeWidth="2" />
        {/* Tail */}
        <path d="M 96 140 Q 72 166 78 190" fill="none" stroke="#222222" strokeWidth="2.5" strokeLinecap="round" />
        {/* Torso */}
        <rect x="96" y="96" width="212" height="106" rx="44" fill="#C7DCD7" stroke="#222222" strokeWidth="2" />
        {/* Head */}
        <circle cx="318" cy="136" r="46" fill="#C7DCD7" stroke="#222222" strokeWidth="2" />
        {/* Trunk */}
        <path
          d="M 358 142 Q 392 150 382 192 Q 376 208 360 202"
          fill="none"
          stroke="#C7DCD7"
          strokeWidth="22"
          strokeLinecap="round"
        />
        <path
          d="M 358 142 Q 392 150 382 192 Q 376 208 360 202"
          fill="none"
          stroke="#222222"
          strokeWidth="2"
          strokeLinecap="round"
        />
        {/* Ear */}
        <ellipse cx="292" cy="132" rx="22" ry="30" fill="#EFE3C8" stroke="#222222" strokeWidth="2" />
        {/* Eye */}
        <circle cx="334" cy="126" r="3.5" fill="#222222" />
        {/* Tusk */}
        <path d="M 352 158 Q 376 168 386 156" fill="none" stroke="#FAF5EB" strokeWidth="6" strokeLinecap="round" />
        <path d="M 352 158 Q 376 168 386 156" fill="none" stroke="#222222" strokeWidth="1.5" strokeLinecap="round" />
        {/* Front Legs */}
        <rect x="148" y="182" width="38" height="54" rx="10" fill="#C7DCD7" stroke="#222222" strokeWidth="2" />
        <rect x="266" y="182" width="38" height="54" rx="10" fill="#C7DCD7" stroke="#222222" strokeWidth="2" />
        {/* Label inside elephant */}
        <text x="192" y="146" textAnchor="middle" fill="#222222" fontSize="14" fontWeight="800" letterSpacing="1">
          ELEPHANT
        </text>
        <text x="192" y="164" textAnchor="middle" fill="#474642" fontSize="11" fontWeight="700">
          Automatic Intuition · ~99%
        </text>
      </g>

      {/* Saddle Blanket */}
      <rect x="172" y="90" width="76" height="24" rx="8" fill="#E9CD92" stroke="#222222" strokeWidth="2" />

      {/* Tiny Rider / Press Secretary */}
      <g>
        <circle cx="206" cy="54" r="14" fill="#E9CD92" stroke="#222222" strokeWidth="2" />
        <path d="M 192 92 Q 192 70 206 70 Q 220 70 220 92 Z" fill="#1A6B66" stroke="#222222" strokeWidth="2" />
        {/* Speech megaphone pointing backward */}
        <polygon points="188,52 162,40 162,64" fill="#FAF5EB" stroke="#222222" strokeWidth="2" />
        {/* Callout badge */}
        <rect x="28" y="28" width="126" height="44" rx="10" fill="#EFE3C8" stroke="#222222" strokeWidth="1.5" />
        <text x="91" y="47" textAnchor="middle" fill="#222222" fontSize="11" fontWeight="800">
          RIDER (~1%)
        </text>
        <text x="91" y="62" textAnchor="middle" fill="#474642" fontSize="10" fontWeight="600">
          &quot;Press Secretary&quot;
        </text>
      </g>

      <text x="280" y="262" textAnchor="middle" fill="#474642" fontSize="11" fontWeight="700">
        Intuition steers first · Reasoning explains afterward
      </text>
    </svg>
  );
}

/**
 * 2. Turiel's Convention vs. Moral Rule Split
 */
export function RuleSplitSvg({ className = "w-full h-auto" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 560 210"
      className={className}
      role="img"
      aria-label="Diagram comparing social conventions, Western harm rules, and sociocentric community or purity rules."
    >
      <rect x="0" y="0" width="560" height="210" rx="16" fill="#FBF8F1" stroke="#C7BFA9" strokeWidth="1.5" />

      {/* Left Column: Social Convention */}
      <rect x="20" y="24" width="160" height="162" rx="12" fill="#EFE3C8" stroke="#222222" strokeWidth="1.5" />
      <text x="100" y="48" textAnchor="middle" fill="#222222" fontSize="11" fontWeight="800" letterSpacing="1">
        CONVENTION
      </text>
      <rect x="74" y="66" width="52" height="54" rx="8" fill="#FAF5EB" stroke="#222222" strokeWidth="1.5" />
      <path d="M 86 66 L 100 84 L 114 66" fill="none" stroke="#1A6B66" strokeWidth="2.5" />
      <text x="100" y="142" textAnchor="middle" fill="#222222" fontSize="12" fontWeight="700">
        School Uniform
      </text>
      <text x="100" y="160" textAnchor="middle" fill="#474642" fontSize="10" fontWeight="600">
        Authority can change it
      </text>

      {/* Center Column: Harm Rule */}
      <rect x="200" y="24" width="160" height="162" rx="12" fill="#C7DCD7" stroke="#222222" strokeWidth="1.5" />
      <text x="280" y="48" textAnchor="middle" fill="#222222" fontSize="11" fontWeight="800" letterSpacing="1">
        HARM RULE
      </text>
      <circle cx="280" cy="92" r="26" fill="#FAF5EB" stroke="#222222" strokeWidth="1.5" />
      <path d="M 268 92 L 292 92 M 280 80 L 280 104" stroke="#9B3B26" strokeWidth="4" strokeLinecap="round" transform="rotate(45 280 92)" />
      <text x="280" y="142" textAnchor="middle" fill="#222222" fontSize="12" fontWeight="700">
        Push Off Swing
      </text>
      <text x="280" y="160" textAnchor="middle" fill="#474642" fontSize="10" fontWeight="600">
        Always wrong (injury)
      </text>

      {/* Right Column: Expanded Moral Domain */}
      <rect x="380" y="24" width="160" height="162" rx="12" fill="#E9CD92" stroke="#222222" strokeWidth="1.5" />
      <text x="460" y="48" textAnchor="middle" fill="#222222" fontSize="11" fontWeight="800" letterSpacing="1">
        SOCIOCENTRIC
      </text>
      <circle cx="460" cy="92" r="28" fill="#1A6B66" stroke="#222222" strokeWidth="1.5" />
      <circle cx="460" cy="92" r="14" fill="#FAF5EB" stroke="#222222" strokeWidth="1.5" />
      <text x="460" y="142" textAnchor="middle" fill="#222222" fontSize="12" fontWeight="700">
        Purity &amp; Fabric
      </text>
      <text x="460" y="160" textAnchor="middle" fill="#474642" fontSize="10" fontWeight="600">
        Disrupts group order
      </text>
    </svg>
  );
}

/**
 * 3. Shweder's Three Global Ethics Triad
 */
export function ThreeEthicsSvg({ className = "w-full h-auto" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 560 220"
      className={className}
      role="img"
      aria-label="Diagram of Richard Shweder's Three Ethics: Autonomy, Community, and Divinity."
    >
      <rect x="0" y="0" width="560" height="220" rx="16" fill="#FBF8F1" stroke="#C7BFA9" strokeWidth="1.5" />

      {/* Connecting lines */}
      <line x1="115" y1="110" x2="445" y2="110" stroke="#222222" strokeWidth="2" strokeDasharray="6 6" />

      {/* Autonomy */}
      <g>
        <rect x="30" y="46" width="146" height="128" rx="16" fill="#C7DCD7" stroke="#222222" strokeWidth="2" />
        <circle cx="103" cy="84" r="16" fill="#1A6B66" stroke="#222222" strokeWidth="1.5" />
        <text x="103" y="120" textAnchor="middle" fill="#222222" fontSize="13" fontWeight="800">
          AUTONOMY
        </text>
        <text x="103" y="138" textAnchor="middle" fill="#474642" fontSize="10" fontWeight="600">
          Individual rights
        </text>
        <text x="103" y="153" textAnchor="middle" fill="#474642" fontSize="10" fontWeight="600">
          Care · Fairness · Liberty
        </text>
        <text x="103" y="34" textAnchor="middle" fill="#1A6B66" fontSize="10" fontWeight="800" letterSpacing="1.2">
          WEIRD DEFAULT
        </text>
      </g>

      {/* Community */}
      <g>
        <rect x="207" y="46" width="146" height="128" rx="16" fill="#E9CD92" stroke="#222222" strokeWidth="2" />
        <circle cx="268" cy="84" r="12" fill="#FAF5EB" stroke="#222222" strokeWidth="1.5" />
        <circle cx="292" cy="84" r="12" fill="#1A6B66" stroke="#222222" strokeWidth="1.5" />
        <text x="280" y="120" textAnchor="middle" fill="#222222" fontSize="13" fontWeight="800">
          COMMUNITY
        </text>
        <text x="280" y="138" textAnchor="middle" fill="#474642" fontSize="10" fontWeight="600">
          Duty &amp; institutions
        </text>
        <text x="280" y="153" textAnchor="middle" fill="#474642" fontSize="10" fontWeight="600">
          Loyalty · Authority
        </text>
      </g>

      {/* Divinity */}
      <g>
        <rect x="384" y="46" width="146" height="128" rx="16" fill="#EFE3C8" stroke="#222222" strokeWidth="2" />
        <polygon points="457,66 474,94 440,94" fill="#FAF5EB" stroke="#222222" strokeWidth="1.5" />
        <text x="457" y="120" textAnchor="middle" fill="#222222" fontSize="13" fontWeight="800">
          DIVINITY
        </text>
        <text x="457" y="138" textAnchor="middle" fill="#474642" fontSize="10" fontWeight="600">
          Sacred &amp; purity
        </text>
        <text x="457" y="153" textAnchor="middle" fill="#474642" fontSize="10" fontWeight="600">
          Sanctity / Degradation
        </text>
      </g>
    </svg>
  );
}

/**
 * 4. Dynamic 6-Foundation Moral Palette Flat Bar Chart
 */
export function MoralPaletteSvg({
  profile,
  communityAverage = null,
  className = "w-full h-auto",
}: {
  profile: Record<FoundationId, number>;
  communityAverage?: Record<FoundationId, number> | null;
  className?: string;
}) {
  const chartTop = 36;
  const chartHeight = 168;
  const chartBottom = chartTop + chartHeight;
  const startX = 56;
  const colGap = 82;

  return (
    <svg
      viewBox="0 0 560 256"
      className={className}
      role="img"
      aria-label={
        communityAverage
          ? "Interactive bar chart displaying sensitivity scores across the six moral foundations with community average markers."
          : "Interactive bar chart displaying sensitivity scores across the six moral foundations."
      }
    >
      <rect x="0" y="0" width="560" height="256" rx="16" fill="#FBF8F1" stroke="#C7BFA9" strokeWidth="1.5" />

      {communityAverage && (
        <g>
          <line
            x1="408"
            y1="19"
            x2="432"
            y2="19"
            stroke="#B65A3A"
            strokeWidth="2.5"
            strokeDasharray="4 3"
          />
          <text x="438" y="23" fill="#474642" fontSize="10" fontWeight="700">
            Community avg
          </text>
        </g>
      )}

      {/* Horizontal guide lines */}
      {[0, 25, 50, 75, 100].map((tick) => {
        const y = chartBottom - (tick / 100) * chartHeight;
        return (
          <g key={tick}>
            <line
              x1="44"
              y1={y}
              x2="536"
              y2={y}
              stroke={tick === 0 ? "#222222" : "#DDD5C1"}
              strokeWidth={tick === 0 ? 1.8 : 1}
              strokeDasharray={tick === 0 ? undefined : "4 4"}
            />
            <text x="36" y={y + 4} textAnchor="end" fill="#474642" fontSize="10" fontWeight="600">
              {tick}
            </text>
          </g>
        );
      })}

      {/* Bars */}
      {FOUNDATIONS.map((f, idx) => {
        const value = profile[f.id] ?? 0;
        const barH = Math.max(4, (value / 100) * chartHeight);
        const x = startX + idx * colGap;
        const y = chartBottom - barH;
        const avgValue = communityAverage ? communityAverage[f.id] : null;
        const avgY =
          typeof avgValue === "number"
            ? chartBottom - (Math.max(0, Math.min(100, avgValue)) / 100) * chartHeight
            : null;
        return (
          <g key={f.id}>
            <rect
              x={x}
              y={y}
              width="50"
              height={barH}
              rx="8"
              fill={f.color}
              stroke="#222222"
              strokeWidth="1.5"
            />
            {avgY !== null && (
              <line
                x1={x - 6}
                y1={avgY}
                x2={x + 56}
                y2={avgY}
                stroke="#B65A3A"
                strokeWidth="2.5"
                strokeDasharray="4 3"
              />
            )}
            <text
              x={x + 25}
              y={y - 8}
              textAnchor="middle"
              fill="#222222"
              fontSize="11"
              fontWeight="800"
            >
              {value}
            </text>
            <text
              x={x + 25}
              y={chartBottom + 20}
              textAnchor="middle"
              fill="#222222"
              fontSize="11"
              fontWeight="700"
            >
              {f.name}
            </text>
            <text
              x={x + 25}
              y={chartBottom + 34}
              textAnchor="middle"
              fill="#474642"
              fontSize="9"
              fontWeight="600"
            >
              {f.category === "Individualizing"
                ? "Indiv."
                : f.category === "Binding"
                  ? "Binding"
                  : "6th"}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

/**
 * 5. Mill (Free Atoms) vs Durkheim (Jenga Tower)
 */
export function MillDurkheimSvg({
  intactCount,
  className = "w-full h-auto",
}: {
  intactCount: number;
  className?: string;
}) {
  const towerTilt = Math.max(0, (5 - intactCount) * 2.5);
  return (
    <svg
      viewBox="0 0 560 220"
      className={className}
      role="img"
      aria-label="Comparison between John Stuart Mill's free-floating atoms and Émile Durkheim's Jenga tower of social norms."
    >
      <rect x="0" y="0" width="560" height="220" rx="16" fill="#FBF8F1" stroke="#C7BFA9" strokeWidth="1.5" />

      {/* Divider */}
      <line x1="280" y1="24" x2="280" y2="196" stroke="#C7BFA9" strokeWidth="1.5" strokeDasharray="5 5" />

      {/* Left: Mill */}
      <text x="140" y="38" textAnchor="middle" fill="#1A6B66" fontSize="11" fontWeight="800" letterSpacing="1.4">
        JOHN STUART MILL
      </text>
      <text x="140" y="54" textAnchor="middle" fill="#474642" fontSize="10" fontWeight="600">
        Free-floating autonomous atoms
      </text>
      {[
        [80, 108],
        [142, 92],
        [204, 118],
        [104, 152],
        [178, 158],
      ].map(([cx, cy], i) => (
        <g key={i}>
          <circle cx={cx} cy={cy} r="17" fill="#C7DCD7" stroke="#222222" strokeWidth="1.8" />
          <circle cx={cx} cy={cy} r="5" fill="#1A6B66" />
        </g>
      ))}
      <text x="140" y="194" textAnchor="middle" fill="#222222" fontSize="11" fontWeight="700">
        Goal: Maximize freedom, minimize harm
      </text>

      {/* Right: Durkheim */}
      <text x="420" y="38" textAnchor="middle" fill="#8E692A" fontSize="11" fontWeight="800" letterSpacing="1.4">
        ÉMILE DURKHEIM
      </text>
      <text x="420" y="54" textAnchor="middle" fill="#474642" fontSize="10" fontWeight="600">
        Fragile Jenga tower of traditions
      </text>

      <line x1="340" y1="172" x2="500" y2="172" stroke="#222222" strokeWidth="2" />
      <g transform={`rotate(${towerTilt} 420 172)`}>
        {[0, 1, 2, 3, 4].map((row) => {
          const active = row < intactCount;
          const y = 152 - row * 19;
          return (
            <rect
              key={row}
              x={366}
              y={y}
              width={108}
              height={16}
              rx="4"
              fill={active ? (row % 2 === 0 ? "#E9CD92" : "#C7DCD7") : "none"}
              stroke={active ? "#222222" : "#C7BFA9"}
              strokeWidth={active ? 1.8 : 1.5}
              strokeDasharray={active ? undefined : "4 4"}
            />
          );
        })}
      </g>
      <text x="420" y="194" textAnchor="middle" fill={intactCount <= 2 ? "#9B3B26" : "#222222"} fontSize="11" fontWeight="700">
        {intactCount <= 2
          ? "Risk of normlessness (anomie)"
          : "Goal: Hold community norms together"}
      </text>
    </svg>
  );
}

/**
 * 6. 90% Chimp / 10% Bee + Homo Duplex Switch
 */
export function ChimpBeeSvg({
  beePercent,
  className = "w-full h-auto",
}: {
  beePercent: number;
  className?: string;
}) {
  const chimpWidth = Math.round(((100 - beePercent) / 100) * 440);
  const beeWidth = 440 - chimpWidth;

  return (
    <svg
      viewBox="0 0 560 190"
      className={className}
      role="img"
      aria-label="Dynamic meter illustrating human nature between individual chimp mode and cooperative bee hive mode."
    >
      <rect x="0" y="0" width="560" height="190" rx="16" fill="#FBF8F1" stroke="#C7BFA9" strokeWidth="1.5" />

      <text x="60" y="38" fill="#222222" fontSize="12" fontWeight="800" letterSpacing="1">
        PROFANE (INDIVIDUAL CHIMP)
      </text>
      <text x="500" y="38" textAnchor="end" fill="#1A6B66" fontSize="12" fontWeight="800" letterSpacing="1">
        SACRED (HIVE BEE)
      </text>

      {/* Main stacked bar */}
      <rect x="60" y="54" width="440" height="58" rx="12" fill="#EFE3C8" stroke="#222222" strokeWidth="2" />
      {chimpWidth > 0 && (
        <rect
          x="60"
          y="54"
          width={chimpWidth}
          height="58"
          rx="12"
          fill="#E9CD92"
          stroke="#222222"
          strokeWidth="2"
        />
      )}
      {beeWidth > 0 && (
        <rect
          x={60 + chimpWidth}
          y="54"
          width={beeWidth}
          height="58"
          rx="12"
          fill="#1A6B66"
          stroke="#222222"
          strokeWidth="2"
        />
      )}

      {/* Text readouts inside bars */}
      {chimpWidth >= 70 && (
        <text
          x={60 + chimpWidth / 2}
          y="89"
          textAnchor="middle"
          fill="#222222"
          fontSize="16"
          fontWeight="800"
        >
          {100 - beePercent}%
        </text>
      )}
      {beeWidth >= 56 && (
        <text
          x={60 + chimpWidth + beeWidth / 2}
          y="89"
          textAnchor="middle"
          fill="#FAF5EB"
          fontSize="16"
          fontWeight="800"
        >
          {beePercent}%
        </text>
      )}

      {/* Bottom explanatory line */}
      <text x="60" y="140" fill="#474642" fontSize="11" fontWeight="600">
        Status, reputation, self-interest
      </text>
      <text x="500" y="140" textAnchor="end" fill="#474642" fontSize="11" fontWeight="600">
        Shared goals, awe, collective effervescence
      </text>
      <text x="280" y="168" textAnchor="middle" fill="#222222" fontSize="11" fontWeight="800">
        Durkheim&apos;s Homo Duplex: one mind, two survival gears
      </text>
    </svg>
  );
}

/**
 * 7. Simulation Study Relative Accuracy Chart (NO invented percentages!)
 */
export function SimulationRankSvg({ className = "w-full h-auto" }: { className?: string }) {
  const rows = [
    { label: "Independents / Moderates", rank: "Most Accurate", width: 320, fill: "#1A6B66" },
    { label: "Conservatives", rank: "Close Second", width: 280, fill: "#C7DCD7" },
    { label: "Liberals", rank: "Less Accurate", width: 170, fill: "#E9CD92" },
    { label: "Very Liberal", rank: "Least Accurate", width: 112, fill: "#9B3B26" },
  ];

  return (
    <svg
      viewBox="0 0 560 218"
      className={className}
      role="img"
      aria-label="Qualitative relative accuracy chart from the political simulation study: Independents most accurate, conservatives close behind, liberals less accurate, very liberal least accurate."
    >
      <rect x="0" y="0" width="560" height="218" rx="16" fill="#FBF8F1" stroke="#C7BFA9" strokeWidth="1.5" />
      <text x="24" y="30" fill="#222222" fontSize="11" fontWeight="800" letterSpacing="1.2">
        SIMULATING THE OTHER SIDE (RELATIVE ACCURACY ORDER)
      </text>
      {rows.map((row, idx) => {
        const y = 50 + idx * 38;
        return (
          <g key={row.label}>
            <text x="24" y={y + 18} fill="#222222" fontSize="12" fontWeight="700">
              {row.label}
            </text>
            <rect x="206" y={y} width={row.width} height="26" rx="13" fill={row.fill} stroke="#222222" strokeWidth="1.5" />
            <text
              x={206 + row.width + 10 > 460 ? 206 + row.width - 10 : 206 + row.width + 10}
              y={y + 17}
              textAnchor={206 + row.width + 10 > 460 ? "end" : "start"}
              fill={206 + row.width + 10 > 460 ? "#FAF5EB" : "#474642"}
              fontSize="10"
              fontWeight="800"
            >
              {row.rank}
            </text>
          </g>
        );
      })}
      <text x="24" y="204" fill="#474642" fontSize="10" fontWeight="600">
        Qualitative order reported in Chapter 17 (26:59–27:54); bar lengths illustrate ranking only.
      </text>
    </svg>
  );
}

/**
 * 8. Three-Step Better Conversation Flow
 */
export function ConversationFlowSvg({ className = "w-full h-auto" }: { className?: string }) {
  const steps = [
    { num: "01", title: "Pause", desc: "Stop the press secretary", fill: "#EFE3C8" },
    { num: "02", title: "Spot Receptor", desc: "Name which of the 6 fired", fill: "#C7DCD7" },
    { num: "03", title: "Appreciate One", desc: "Find one valid concern", fill: "#E9CD92" },
  ];

  return (
    <svg
      viewBox="0 0 560 128"
      className={className}
      role="img"
      aria-label="Three-step political conversation flow: Pause, Spot Receptor, Appreciate One valid concern."
    >
      <rect x="0" y="0" width="560" height="128" rx="16" fill="#FBF8F1" stroke="#C7BFA9" strokeWidth="1.5" />
      {steps.map((s, i) => {
        const x = 20 + i * 182;
        return (
          <g key={s.num}>
            <rect x={x} y="22" width="156" height="84" rx="14" fill={s.fill} stroke="#222222" strokeWidth="1.8" />
            <text x={x + 16} y="44" fill="#1A6B66" fontSize="10" fontWeight="800" letterSpacing="1.4">
              STEP {s.num}
            </text>
            <text x={x + 16} y="68" fill="#222222" fontSize="15" fontWeight="800">
              {s.title}
            </text>
            <text x={x + 16} y="88" fill="#474642" fontSize="11" fontWeight="600">
              {s.desc}
            </text>
            {i < 2 && (
              <path
                d={`M ${x + 160} 64 L ${x + 178} 64`}
                stroke="#222222"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            )}
          </g>
        );
      })}
    </svg>
  );
}
