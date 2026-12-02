import { useEffect, useState, type ChangeEvent } from "react";
import { useNavigate, useOutletContext } from "react-router";

import { API_URL } from "~/features/app/api/config.ts";
import type { DetailOutletContext } from "~/features/app/features/details/DetailShell";

export default function Editor() {
  const navigate = useNavigate();
  const { song, collection = "" } = useOutletContext<DetailOutletContext>();

  const songId = song?.Header?.ID ?? "";
  const title = song?.Header?.Title ?? "";
  const originalLyrics = Object.values(song?.Lyrics ?? {}).join("\n\n");

  const [lyrics, setLyrics] = useState(originalLyrics);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  function handleChange(event: ChangeEvent<HTMLTextAreaElement>) {
    setLyrics(event.target.value);
  }

  async function handleSubmit() {
    if (!song) return;

    if (lyrics === originalLyrics) {
      alert(
        "No changes have been made. Please make some changes before submitting.",
      );
      return;
    }

    const identityToken = localStorage.getItem("identityToken");

    const submission = {
      identityToken,
      collection,
      songId,
      originalLyrics,
      correctedLyrics: lyrics,
    };

    setLoading(true);

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        body: JSON.stringify({
          path: "correction",
          ...submission,
        }),
      });

      const result = await response.json();

      if (result.success) {
        setSubmitted(true);
      } else {
        if (result.error === "Invalid identity token") {
          localStorage.removeItem("identityToken");
        }

        alert(result.error || "Failed to submit correction.");
      }
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Failed to submit correction.";
      alert(message);
    } finally {
      setLoading(false);
    }
  }

  if (!song) {
    return <div className="correction-empty">No correction session found.</div>;
  }

    return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="correction-heading"
      className="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-bg text-ink font-sans"
    >
      <main className="mx-auto flex min-h-full w-full max-w-reading flex-1 flex-col px-4 py-6 sm:px-6 sm:py-10">
        {!submitted ? (
          <div className="flex flex-1 flex-col space-y-5">
            {/* Top Bar with Cancel Action */}
            <div className="flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => navigate(-1)}
                disabled={loading}
                className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-pill border border-border bg-surface px-3.5 text-small font-medium text-ink hover:bg-surface-hover disabled:opacity-50 transition-colors duration-150 ease-snappy"
              >
                <span aria-hidden="true">←</span>
                <span>Cancel</span>
              </button>

              <span className="rounded-pill bg-accent/15 px-3 py-1 text-caption font-medium uppercase tracking-wider text-ink">
                Suggest Correction
              </span>
            </div>

            {/* Song Title & Instructions */}
            <header className="space-y-1 border-b border-border pb-4">
              <h1 id="correction-heading" className="text-h2 text-ink">
                <span className="text-ink-muted font-medium">#{songId}</span>{" "}
                {title}
              </h1>
              <p className="text-small text-ink-muted">
                Edit the lyrics below to fix spelling, line breaks, or missing
                verses.
              </p>
            </header>

            {/* Lyrics Form */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSubmit();
              }}
              className="flex flex-1 flex-col space-y-5"
            >
              <div className="flex flex-1 flex-col space-y-2">
                <label
                  htmlFor="correction-lyrics"
                  className="text-caption font-medium uppercase tracking-wider text-ink-muted"
                >
                  Lyrics Text
                </label>
                <textarea
                  id="correction-lyrics"
                  value={lyrics}
                  onChange={handleChange}
                  disabled={loading}
                  spellCheck={false}
                  rows={14}
                  className="min-h-80 w-full flex-1 resize-y rounded-card border border-border bg-surface p-4 sm:p-5 text-body leading-relaxed text-ink shadow-card placeholder:text-ink-muted focus:border-brand focus:outline-none disabled:opacity-60 transition-colors duration-150 ease-snappy"
                />
              </div>

              {/* Action Footer */}
              <div className="flex items-center justify-end gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => navigate(-1)}
                  disabled={loading}
                  className="rounded-pill border border-border bg-surface px-5 py-2.5 text-h6 text-ink hover:bg-surface-hover disabled:opacity-50 transition-colors duration-150 ease-snappy cursor-pointer"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={loading}
                  className="rounded-pill bg-brand px-6 py-2.5 text-h6 text-brand-ink shadow-card hover:bg-brand-hover disabled:opacity-60 disabled:cursor-not-allowed transition-colors duration-200 ease-snappy cursor-pointer"
                >
                  {loading ? "Submitting..." : "Submit Correction"}
                </button>
              </div>
            </form>
          </div>
        ) : (
          /* Centered Confirmation Card */
          <div className="my-auto flex items-center justify-center py-8">
            <div className="w-full rounded-card border border-border bg-surface p-6 sm:p-8 text-center shadow-card space-y-4">
              <div
                aria-hidden="true"
                className="mx-auto flex h-12 w-12 items-center justify-center rounded-pill bg-accent/20 text-h3 text-ink"
              >
                ✓
              </div>

              <div className="space-y-1.5">
                <h2 id="correction-heading" className="text-h2 text-ink">
                  Correction Submitted
                </h2>
                <p className="text-body leading-relaxed text-ink-muted">
                  Thank you. Your correction has been submitted for review.
                </p>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => navigate(-1)}
                  className="w-full sm:w-auto rounded-pill bg-brand px-8 py-2.5 text-h6 text-brand-ink shadow-card hover:bg-brand-hover transition-colors duration-200 ease-snappy cursor-pointer"
                >
                  Done
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );

}
