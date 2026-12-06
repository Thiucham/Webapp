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
      className="rounded-card border-border bg-bg/60 mt-2 flex flex-col gap-2 border p-3"
    >
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        <button
          type="button"
          onClick={handleLinkOnly}
          disabled={isGenerating}
          className="rounded-pill border-border bg-surface text-small font-medium text-ink hover:bg-surface-hover ease-snappy cursor-pointer border px-4 py-2 transition-colors duration-150 disabled:cursor-not-allowed disabled:opacity-50"
        >
          Link only
        </button>

        <button
          type="button"
          onClick={handlePdfAndLink}
          disabled={isGenerating}
          className="rounded-pill bg-brand text-small font-medium text-brand-ink shadow-card hover:bg-brand-hover ease-snappy cursor-pointer px-4 py-2 transition-colors duration-150 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isGenerating ? "Preparing PDF..." : "PDF and link"}
        </button>
      </div>

      {status && (
        <p role="status" className="text-caption text-ink-muted text-center">
          {status}
        </p>
      )}
    </div>
  );
}
