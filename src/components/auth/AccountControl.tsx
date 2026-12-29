"use client";

import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Cloud, CloudOff, LogIn, LogOut, Mail, X } from "lucide-react";
import { useCourseProgress } from "@/context/CourseProgressContext";

export function AccountControl() {
  const { authConfigured, authLoading, user, syncStatus, sendMagicLink, signOut } =
    useCourseProgress();

  const [modalOpen, setModalOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [sentTo, setSentTo] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const [authNotice, setAuthNotice] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const url = new URL(window.location.href);
    const err = url.searchParams.get("authError");
    if (err === "invalid_link") {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setAuthNotice("That sign-in link expired or was already used. Request a fresh link.");
      url.searchParams.delete("authError");
      window.history.replaceState({}, "", url.toString());
    }
  }, []);

  useEffect(() => {
    if (!modalOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setModalOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [modalOpen]);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = email.trim();
    if (!trimmed) {
      setFormError("Enter your email address to receive a sign-in link.");
      return;
    }

    setSubmitting(true);
    setFormError(null);
    const result = await sendMagicLink(trimmed);
    setSubmitting(false);

    if (!result.ok) {
      setFormError(result.error ?? "Could not send sign-in link.");
      return;
    }

    setSentTo(trimmed);
    setEmail("");
  };

  const openModal = () => {
    setFormError(null);
    setSentTo(null);
    setModalOpen(true);
  };

  const showControl = authConfigured && !authLoading;

  return (
    <>
      {authNotice && (
        <div
          role="alert"
          className="flex items-center gap-2 rounded-full border border-terracotta bg-terracotta-soft px-3 py-1 text-xs font-semibold text-terracotta"
        >
          <span>{authNotice}</span>
          <button
            type="button"
            onClick={() => setAuthNotice(null)}
            className="cursor-pointer rounded-full p-0.5 hover:bg-ivory/70"
            aria-label="Dismiss sign-in notice"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      )}

      {showControl &&
        (user ? (
          <div className="flex items-center gap-1.5">
            <span
              className="hidden items-center gap-1.5 rounded-full border border-pine bg-pine-soft px-3 py-1 text-xs font-bold text-charcoal lg:inline-flex"
              title={user.email ?? "Signed in"}
            >
              {syncStatus === "error" ? (
                <CloudOff className="h-3.5 w-3.5 text-terracotta" aria-hidden="true" />
              ) : (
                <Cloud className="h-3.5 w-3.5 text-pine" aria-hidden="true" />
              )}
              <span className="max-w-[140px] truncate">{user.email ?? "Signed in"}</span>
              <span className="text-[10px] font-semibold text-stone">
                {syncStatus === "syncing"
                  ? "Saving..."
                  : syncStatus === "error"
                    ? "Retry later"
                    : "Synced"}
              </span>
            </span>
            <button
              type="button"
              onClick={() => void signOut()}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-hairline bg-ivory px-3 py-1.5 text-xs font-semibold text-stone transition-colors hover:border-charcoal hover:bg-ochre-soft hover:text-charcoal"
              title="Sign out"
            >
              <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Sign out</span>
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={openModal}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-charcoal bg-ochre px-3 py-1.5 text-xs font-bold text-charcoal transition-colors hover:bg-ochre-soft"
          >
            <LogIn className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Sign in</span>
          </button>
        ))}

      {modalOpen &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-charcoal/50 p-4 backdrop-blur-[2px]"
            role="dialog"
            aria-modal="true"
            aria-labelledby="magic-link-title"
            onClick={(e) => {
              if (e.target === e.currentTarget) setModalOpen(false);
            }}
          >
            <div className="relative my-auto max-h-[calc(100dvh-2rem)] w-full max-w-md overflow-y-auto border border-charcoal bg-ivory p-6 card-diag-a">
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="absolute right-4 top-4 cursor-pointer rounded-full border border-hairline bg-parchment p-1.5 text-stone hover:border-charcoal hover:text-charcoal"
              aria-label="Close sign-in dialog"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>

            <div className="space-y-4">
              <div className="space-y-1.5 pr-8">
                <span className="micro-label text-pine">Passwordless Sign-In</span>
                <h2
                  id="magic-link-title"
                  className="text-xl font-extrabold tracking-tight text-charcoal"
                >
                  Save your progress across devices
                </h2>
                <p className="text-xs leading-relaxed text-stone">
                  Enter your email for a one-click magic link. Your local progress merges
                  automatically when you sign in, and your responses join the live community
                  totals.
                </p>
              </div>

              {sentTo ? (
                <div className="space-y-3 border border-pine bg-pine-soft p-4 callout-diag">
                  <div className="flex items-center gap-2 text-sm font-extrabold text-pine">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    Check your inbox
                  </div>
                  <p className="text-xs leading-relaxed text-charcoal">
                    We sent a magic sign-in link to <strong>{sentTo}</strong>. Open it in this
                    browser to finish signing in.
                  </p>
                  <button
                    type="button"
                    onClick={() => setModalOpen(false)}
                    className="cursor-pointer rounded-full border border-charcoal bg-pine px-4 py-1.5 text-xs font-bold text-ivory hover:bg-pine-dark"
                  >
                    Done
                  </button>
                </div>
              ) : (
                <form onSubmit={(e) => void handleSubmit(e)} className="space-y-3">
                  <label className="block space-y-1.5">
                    <span className="text-xs font-bold text-charcoal">Email address</span>
                    <input
                      type="email"
                      required
                      autoFocus
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full rounded-full border border-charcoal bg-parchment px-4 py-2.5 text-sm text-charcoal placeholder:text-stone/60 focus:border-pine focus:outline-none"
                    />
                  </label>

                  {formError && (
                    <p
                      role="alert"
                      className="rounded-lg border border-terracotta bg-terracotta-soft px-3 py-2 text-xs font-semibold text-terracotta"
                    >
                      {formError}
                    </p>
                  )}

                  <div className="flex items-center justify-end gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => setModalOpen(false)}
                      className="cursor-pointer rounded-full border border-hairline bg-parchment px-4 py-2 text-xs font-bold text-charcoal hover:border-charcoal"
                    >
                      Keep browsing as guest
                    </button>
                    <button
                      type="submit"
                      disabled={submitting}
                      className={`inline-flex items-center gap-1.5 rounded-full border border-charcoal px-5 py-2 text-xs font-bold transition-colors ${
                        submitting
                          ? "cursor-wait bg-sage text-charcoal"
                          : "cursor-pointer bg-pine text-ivory hover:bg-pine-dark"
                      }`}
                    >
                      <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                      {submitting ? "Sending link..." : "Email magic link"}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
          </div>,
          document.body
        )}
    </>
  );
}
