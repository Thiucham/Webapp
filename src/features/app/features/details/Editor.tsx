import { useEffect, useState, type ChangeEvent } from "react";
import { useNavigate, useOutletContext } from "react-router";

import "./CorrectionPage.css";
import { API_URL } from "~/features/app/api/config.ts";

type DetailOutletContext = {
  song: any;
  collection: string;
};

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
    <div className="fullscreen-overlay">
      <main className="correction">
        {!submitted ? (
          <>
            <h3>
              {songId}. {title}
            </h3>

            <form className="correction-editor">
              <textarea value={lyrics} onChange={handleChange} />

              <button type="button" onClick={handleSubmit} disabled={loading}>
                {loading ? "Submitting..." : "Submit"}
              </button>
            </form>
          </>
        ) : (
          <div className="correction-success">
            <h3>Correction submitted</h3>

            <p>Thank you. Your correction has been submitted for review.</p>

            <button type="button" onClick={() => navigate(-1)}>
              OK
            </button>
          </div>
        )}
      </main>
    </div>
  );
}
