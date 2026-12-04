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
setSubmitted(true);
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
    className="fixed inset-x-0 top-10 bottom-0 z-60 overflow-y-auto bg-white"
  >
    <main className="mx-auto flex min-h-full w-full max-w-reading flex-col px-4 py-6 sm:px-6 sm:py-10">

      {!submitted ? (
        <div className="flex flex-1 flex-col gap-5">

          <header className="space-y-2 border-b border-border pb-4">
            <span className="text-caption font-medium uppercase tracking-wider text-ink">
              Suggest Correction
            </span>

            <h1 id="correction-heading" className="text-h2 text-ink">
              <span className="text-ink-muted font-normal">
                {songId}. {title}
              </span>
            </h1>

            <p className="text-small text-ink-muted">
              Edit the lyrics below to fix spelling, line breaks, or missing
              verses.
            </p>
          </header>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSubmit();
            }}
            className="flex flex-1 flex-col gap-5"
          >
            <div className="flex flex-1 flex-col gap-2">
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
                className="min-h-80 w-full flex-1 resize-y rounded-card border border-border bg-surface p-4 text-body leading-relaxed text-ink focus:border-brand focus:outline-none disabled:opacity-60"
              />
            </div>

            <div className="flex justify-end">
              <button
                type="submit"
                disabled={loading}
                className="rounded-pill bg-brand px-6 py-2.5 text-h6 text-brand-ink hover:bg-brand-hover disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "Submitting..." : "Submit Correction"}
              </button>
            </div>
          </form>
        </div>
      ) : (
        <div className="my-auto flex items-center justify-center py-8">
          <div className="w-full space-y-4 rounded-card border border-border bg-surface p-6 text-center sm:p-8">

            <div className="text-h3 text-ink" aria-hidden="true">
              ✓
            </div>

            <h2 id="correction-heading" className="text-h2 text-ink">
              Correction Submitted
            </h2>

            <p className="text-body leading-relaxed text-ink-muted">
              Thank you. Your correction has been submitted for review.
            </p>

            <button
              type="button"
              onClick={() => navigate(-1)}
              className="w-full rounded-pill bg-brand px-8 py-2.5 text-h6 text-brand-ink hover:bg-brand-hover sm:w-auto"
            >
              Done
            </button>
          </div>
        </div>
      )}
    </main>
  </div>
);

}
