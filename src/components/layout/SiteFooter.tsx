import React from "react";
import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { VIDEO_META } from "@/data/videoData";

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-hairline bg-ochre-soft/60">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-3">
        <div className="space-y-2">
          <div className="micro-label text-pine">Source Material</div>
          <p className="text-sm font-bold text-charcoal">{VIDEO_META.title}</p>
          <p className="text-xs leading-relaxed text-stone">
            Video essay by{" "}
            <a
              href={VIDEO_META.channelUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-pine underline underline-offset-2 hover:text-pine-dark"
            >
              {VIDEO_META.channel}
            </a>{" "}
            ({VIDEO_META.duration}), discussing Jonathan Haidt&apos;s{" "}
            <em>The Righteous Mind</em>.
          </p>
          <a
            href={VIDEO_META.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-charcoal bg-ivory px-3.5 py-1.5 text-xs font-bold text-charcoal transition-colors hover:bg-ochre"
          >
            Watch on YouTube
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        <div className="space-y-2">
          <div className="micro-label text-pine">Course Routes</div>
          <ul className="space-y-1.5 text-sm font-medium text-charcoal">
            <li>
              <Link href="/" className="hover:text-pine hover:underline underline-offset-2">
                Overview &amp; 19-Chapter Summary
              </Link>
            </li>
            <li>
              <Link href="/act-1" className="hover:text-pine hover:underline underline-offset-2">
                Act I: Intuition First, Reason Second
              </Link>
            </li>
            <li>
              <Link href="/act-2" className="hover:text-pine hover:underline underline-offset-2">
                Act II: Six Moral Taste Receptors
              </Link>
            </li>
            <li>
              <Link href="/act-3" className="hover:text-pine hover:underline underline-offset-2">
                Act III: Tribalism &amp; Bridging the Divide
              </Link>
            </li>
            <li>
              <Link href="/quizzes" className="hover:text-pine hover:underline underline-offset-2">
                Assessment Hub (3 Quizzes · 35 Questions)
              </Link>
            </li>
          </ul>
        </div>

        <div className="space-y-2">
          <div className="micro-label text-pine">Saved Locally</div>
          <p className="text-xs leading-relaxed text-stone">
            Your interactive checkpoints, custom Moral Taste Profile sliders, and all three quiz
            attempts stay privately in your browser&apos;s local storage. Use the Reset button in
            the header anytime to start fresh.
          </p>
          <p className="text-xs font-semibold text-charcoal">
            Built with Next.js 16 · TypeScript · Tailwind CSS 4.0 · Flat Vector UI
          </p>
        </div>
      </div>
    </footer>
  );
}
