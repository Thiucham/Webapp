import { useState } from "react";
import { useNavigate, useOutletContext } from "react-router";
import type { DetailOutletContext } from "~/features/app/features/details/DetailShell";
import { ShareSongPdf } from "./components/ShareSongPdf";

export default function Tools() {
  const navigate = useNavigate();
  const { song, collection = "" } = useOutletContext<DetailOutletContext>();
  const [isShareOpen, setIsShareOpen] = useState(false);

  const title = song?.Header?.Title ?? "Song";
  const songId = song?.Header?.ID ?? "";

  function goToTool(target: "Editor" | "Presentation") {
    navigate(`../${target}`);
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Tools for ${title}`}
      className="fixed inset-0 z-40 flex items-end justify-center bg-black/50 p-4 sm:items-center"
      onClick={() => navigate(-1)}
    >
      <div
        className="w-full max-w-md rounded-card border border-border bg-surface p-5 text-ink shadow-card space-y-4"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3 border-b border-border pb-3">
          <div>
            <p className="text-caption uppercase tracking-wider text-ink-muted">
              Tools {collection ? `· ${collection}` : ""}
            </p>
            <h2 className="text-h3 text-ink">
              {songId ? `#${songId} · ` : ""}
              {title}
            </h2>
          </div>

          <button
            type="button"
            onClick={() => navigate(-1)}
            aria-label="Close tools"
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-pill border border-border bg-bg text-ink hover:bg-surface-hover transition-colors"
          >
            ✕
          </button>
        </div>

        <div className="flex flex-col gap-2">
          <button
            type="button"
            onClick={() => goToTool("Editor")}
            className="flex w-full cursor-pointer items-center justify-between rounded-card border border-border bg-bg px-4 py-3 text-left text-body font-medium text-ink hover:bg-surface-hover transition-colors"
          >
            <span>Editor</span>
            <span className="text-ink-muted">→</span>
          </button>

          <button
            type="button"
            onClick={() => goToTool("Presentation")}
            className="flex w-full cursor-pointer items-center justify-between rounded-card border border-border bg-bg px-4 py-3 text-left text-body font-medium text-ink hover:bg-surface-hover transition-colors"
          >
            <span>Presentation</span>
            <span className="text-ink-muted">→</span>
          </button>

          <div>
            <button
              type="button"
              aria-expanded={isShareOpen}
              onClick={() => setIsShareOpen((prev) => !prev)}
              className="flex w-full cursor-pointer items-center justify-between rounded-card border border-border bg-bg px-4 py-3 text-left text-body font-medium text-ink hover:bg-surface-hover transition-colors"
            >
              <span>Share</span>
              <span className="text-ink-muted">{isShareOpen ? "−" : "+"}</span>
            </button>

            {isShareOpen && (
              <ShareSongPdf song={song} collection={collection} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
