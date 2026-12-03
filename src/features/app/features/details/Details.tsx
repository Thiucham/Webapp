import { useNavigate } from "react-router";
import { useFavourites } from "~/features/app/contexts/FavouritesProvider";
import useLyricsSections from "./hooks/useLyricsSections";

import ProjectionIcon from "~/features/app/components/ui/icons/ProjectionIcon";

type DetailsProps = {
  song: any;
};

export default function Details({ song }: DetailsProps) {
  const navigate = useNavigate();
  const { isFavourite, toggleFavourite } = useFavourites();

  const header = song.Header;
  const sections = useLyricsSections(song.Lyrics ?? {});

  return (
  <>
    <article className="mx-auto w-full max-w-3xl px-4 py-6 pb-28">
      {/* Song Header & Actions */}
      <header className="mb-6 border-b border-gray-300 pb-5">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <span className="inline-block rounded-md bg-[#e6b048]/20 px-2 py-1 text-sm font-medium">
              #{header.ID}
            </span>

            <h1 className="mt-2 text-2xl font-bold leading-tight text-gray-900">
              {header.Title}
            </h1>

            {header.Translation && (
              <p className="mt-1 text-sm italic text-gray-600">
                {header.Translation}
              </p>
            )}
          </div>

          <div className="flex shrink-0 gap-2">
            <button
              type="button"
              aria-label="Toggle favourites"
              onClick={() => toggleFavourite(header.ID)}
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-gray-300 hover:bg-gray-100"
            >
              {isFavourite(header.ID) ? "⭐" : "☆"}
            </button>

            <button
              type="button"
              onClick={() => navigate("Tools")}
              aria-label="More actions"
              title="More actions"
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-gray-300 text-xl hover:bg-gray-100"
            >
              ⋮
            </button>
          </div>
        </div>

        {/* Musical Metadata */}
        <div className="mt-4 flex flex-wrap gap-2">
          <div className="flex items-center gap-2 rounded-md border border-gray-200 px-3 py-1">
            <span className="text-xs text-gray-500">KEY</span>
            <span className="text-sm font-medium">{header.Key || "—"}</span>
          </div>

          <div className="flex items-center gap-2 rounded-md border border-gray-200 px-3 py-1">
            <span className="text-xs text-gray-500">TIME</span>
            <span className="text-sm font-medium">{header.Time || "—"}</span>
          </div>
        </div>
      </header>

      {/* Lyrics */}
      <section
        aria-label="Song lyrics"
        onDoubleClick={() => navigate("Presentation")}
        className="space-y-6 select-text"
      >
        {sections.map(({ key, text }) => (
          <div key={key} className="whitespace-pre-line text-base leading-relaxed">
            {text}
          </div>
        ))}
      </section>
    </article>

    {/* Presentation Button */}
    <button
      type="button"
      className="fixed bottom-5 right-5 z-20 flex h-12 w-12 cursor-pointer items-center justify-center rounded-full bg-[#1c1d7b] text-white hover:bg-[#15165f]"
      onClick={() => navigate("Presentation")}
      aria-label="Open presentation"
    >
      <ProjectionIcon />
    </button>
  </>
);
}
