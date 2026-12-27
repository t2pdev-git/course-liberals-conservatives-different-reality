"use client";

import React, { useState } from "react";
import { ExternalLink, Play } from "lucide-react";
import { VIDEO_META, youtubeTimestampUrl } from "@/data/videoData";

interface YouTubeFacadeProps {
  startSeconds?: number;
  title?: string;
  subtitle?: string;
}

export function YouTubeFacade({
  startSeconds = 0,
  title = VIDEO_META.title,
  subtitle = `${VIDEO_META.channel} · ${VIDEO_META.duration}`,
}: YouTubeFacadeProps) {
  const [loaded, setLoaded] = useState(false);

  const embedUrl = `https://www.youtube-nocookie.com/embed/${VIDEO_META.id}?autoplay=1&rel=0&start=${startSeconds}`;
  const outUrl = youtubeTimestampUrl(startSeconds);

  return (
    <div className="overflow-hidden border border-charcoal bg-ivory card-diag-b">
      {!loaded ? (
        <div className="relative flex aspect-video flex-col items-center justify-center gap-4 bg-sage p-6 text-center">
          {/* Subtle decorative flat vector background bands */}
          <svg
            className="pointer-events-none absolute inset-0 h-full w-full opacity-40"
            viewBox="0 0 640 360"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <rect x="0" y="0" width="640" height="360" fill="#C7DCD7" />
            <polygon points="0,260 220,160 430,270 640,140 640,360 0,360" fill="#E9CD92" />
            <circle cx="520" cy="82" r="44" fill="#FAF5EB" stroke="#222222" strokeWidth="1.5" />
            <rect x="46" y="44" width="120" height="12" rx="6" fill="#1A6B66" opacity="0.28" />
            <rect x="46" y="66" width="84" height="10" rx="5" fill="#222222" opacity="0.16" />
          </svg>

          <div className="relative z-10 flex max-w-md flex-col items-center gap-3">
            <span className="micro-label rounded-full border border-charcoal bg-ivory px-3 py-1 text-charcoal">
              Optional Video Embed
            </span>
            <p className="text-lg font-extrabold tracking-tight text-charcoal sm:text-xl">
              {title}
            </p>
            <p className="text-xs font-semibold text-stone">{subtitle}</p>
            <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
              <button
                type="button"
                onClick={() => setLoaded(true)}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-charcoal bg-pine px-5 py-2.5 text-sm font-bold text-ivory transition-colors hover:bg-pine-dark"
              >
                <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                Load YouTube Player
              </button>
              <a
                href={outUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-charcoal bg-ivory px-4 py-2.5 text-sm font-bold text-charcoal transition-colors hover:bg-ochre"
              >
                Open on YouTube
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
            <p className="text-[11px] text-stone">
              Loads only when clicked so the rest of this guide stays fast and offline-ready.
            </p>
          </div>
        </div>
      ) : (
        <div className="aspect-video w-full bg-charcoal">
          <iframe
            className="h-full w-full"
            src={embedUrl}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      )}
    </div>
  );
}
