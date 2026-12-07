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
  <ScreenBackDrop onClose={() => navigate(-1)}>
    <div className="absolute top-30 max-h-[calc(100dvh-7.5rem)] max-w-md flex-col gap-1 overflow-y-auto overscroll-contain border-y border-amber-500/40 bg-stone-50 p-4">
      <div className="flex items-start justify-between gap-3 pb-3">
        <div>
          <p className="text-xs text-gray-500">{collection}</p>
          <h2 className="text-2xl font-semibold">
            {songId}. {title}
          </h2>
        </div>

        <button
          type="button"
          onClick={() => navigate(-1)}
          aria-label="Close tools"
          className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-3xl border border-gray-200 bg-white hover:bg-gray-100"
        >
          ✕
        </button>
      </div>

      <div className="flex flex-col gap-2">
        <button
          type="button"
          onClick={() => goToTool("Presentation")}
          className="flex w-full cursor-pointer items-center justify-between rounded-3xl border border-gray-200 px-4 py-3 text-left font-medium hover:bg-gray-100"
        >
          <span>Presentation</span>
          <span className="text-gray-500">→</span>
        </button>

        <div>
          <button
            type="button"
            aria-expanded={isShareOpen}
            onClick={() => setIsShareOpen((prev) => !prev)}
            className="flex w-full cursor-pointer items-center justify-between rounded-3xl border border-gray-200 px-4 py-3 text-left font-medium hover:bg-gray-100"
          >
            <span>Share</span>
            <span className="text-gray-500">
              {isShareOpen ? "−" : "+"}
            </span>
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
