import { useState } from "react";
import { shareTextOrCopy, sharePdfFile } from "../utils/fileDelivery.ts";
import { buildSongsPdfFile } from "../utils/buildSongsPdfFile.ts";
import type { DetailOutletContext } from "~/features/app/features/details/DetailShell";

export function ShareSongPdf({ song, collection }: DetailOutletContext) {
  const [status, setStatus] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  if (!song) return null;

  const songHeader = song.Header;
  const songTitle = songHeader?.Title || "Untitled Song";
  const shareTitle = collection ? `${songTitle} (${collection})` : songTitle;
  const shareUrl = `https://thiucham.github.io/Webapp/app/${collection}/AllList/${songHeader?.ID}/`;

  const handleLinkOnly = async () => {
    setIsGenerating(true);
    try {
      const result = await shareTextOrCopy(shareUrl, shareTitle);
      setStatus(result);
    } finally {
      setIsGenerating(false);
    }
  };

  const handlePdfAndLink = async () => {
    setIsGenerating(true);
    try {
      const pdfFile = await buildSongsPdfFile([song], collection);
      const result = await sharePdfFile(pdfFile, shareTitle);
      setStatus(result);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div
      role="group"
      aria-label="Share options"
      className="mt-2 flex flex-col gap-2 rounded-card border border-border bg-bg/60 p-3"
    >
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        <button
          type="button"
          onClick={handleLinkOnly}
          disabled={isGenerating}
          className="cursor-pointer rounded-pill border border-border bg-surface px-4 py-2 text-small font-medium text-ink hover:bg-surface-hover disabled:cursor-not-allowed disabled:opacity-50 transition-colors duration-150 ease-snappy"
        >
          Link only
        </button>

        <button
          type="button"
          onClick={handlePdfAndLink}
          disabled={isGenerating}
          className="cursor-pointer rounded-pill bg-brand px-4 py-2 text-small font-medium text-brand-ink shadow-card hover:bg-brand-hover disabled:cursor-not-allowed disabled:opacity-60 transition-colors duration-150 ease-snappy"
        >
          {isGenerating ? "Preparing PDF..." : "PDF and link"}
        </button>
      </div>

      {status && (
        <p role="status" className="text-center text-caption text-ink-muted">
          {status}
        </p>
      )}
    </div>
  );
}
