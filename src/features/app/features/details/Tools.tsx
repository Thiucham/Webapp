import { useState } from "react";
import { useNavigate, useOutletContext } from "react-router";
import ScreenBackDrop from "~/features/app/components/ui/ScreenBackDrop";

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
    <ScreenBackDrop onClose={() => navigate(-1)}
    >
      <div
        className="absolute top-30 max-w-md max-h-[calc(100dvh-7.5rem)] flex-col gap-1 overflow-y-auto overscroll-contain border-y border-[#e6b048]/40 bg-[#f8f7f2] p-4"
      >
        <div className="flex items-start justify-between gap-3 pb-3"
        >
          <div>
            <p className="text-xs text-gray-500">
            {collection}
            </p>
            <h2 className="text-2xl font-semibold">
              {songId}. {title}
            </h2>
          </div>

          <button
            type="button"
            onClick={() => navigate(-1)}
            aria-label="Close tools"
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-pill border border-border bg-bg hover:bg-surface-hover transition-colors"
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
            <span className="text-gray-500">→</span>
          </button>

          <button
            type="button"
            onClick={() => goToTool("Presentation")}
            className="flex w-full cursor-pointer items-center justify-between rounded-card border border-border bg-bg px-4 py-3 text-left text-body font-medium text-ink hover:bg-surface-hover transition-colors"
          >
            <span>Presentation</span>
            <span className="text-gray-500">→</span>
          </button>

          <div>
            <button
              type="button"
              aria-expanded={isShareOpen}
              onClick={() => setIsShareOpen((prev) => !prev)}
              className="flex w-full cursor-pointer items-center justify-between rounded-card border border-border bg-bg px-4 py-3 text-left text-body font-medium text-ink hover:bg-surface-hover transition-colors"
            >
              <span>Share</span>
              <span className="text-gray-500">{isShareOpen ? "−" : "+"}</span>
            </button>

            {isShareOpen && (
              <ShareSongPdf song={song} collection={collection} />
            )}
          </div>
        </div>
      </div>
    </ScreenBackDrop>
  );
}
