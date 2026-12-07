import { useState } from "react";
import { shareTextOrCopy, sharePdfFile } from "../utils/fileDelivery.ts";
import type { DetailOutletContext } from "~/features/app/features/details/DetailShell";

export function ShareSongPdf({ song, collection }: DetailOutletContext) {
  const [status, setStatus] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  if (!song) return null;
  const { Title, ID } = song.Header ?? {};

  const shareTitle = `${Title} (${collection})`;

  const handleLinkOnly = async () => {
    setIsGenerating(true);
    const shareUrl = `https://thiucham.github.io/Webapp/app/${collection}/AllList/${ID}/`;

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
      const result = await sharePdfFile([song], collection, shareTitle);
      setStatus(result);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
  <div
    role="group"
    aria-label="Share options"
    className="mt-2 flex flex-col gap-2 rounded-lg border border-gray-300 bg-white/60 p-3"
  >
    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
      <button
        type="button"
        onClick={handleLinkOnly}
        disabled={isGenerating}
        className="cursor-pointer rounded-3xl border border-gray-200 px-4 py-2 text-sm font-medium hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-50"
      >
        Link only
      </button>

      <button
        type="button"
        onClick={handlePdfAndLink}
        disabled={isGenerating}
        className="cursor-pointer rounded-3xl bg-[#1c1d7b] px-4 py-2 text-white hover:bg-[#15165f] disabled:cursor-not-allowed disabled:opacity-50"
      >
        {isGenerating ? "Preparing PDF..." : "PDF and link"}
      </button>
    </div>

    {status && (
      <p role="status" className="text-center text-xs text-gray-500">
        {status}
      </p>
    )}
  </div>
);
}
