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
    <article className="px-4 pb-28">

<header className="mb-6 border-b border-gray-200 pb-4">
  {/* Top row: ID and actions */}
  <div className="flex items-center justify-between">
    <span className="text-xl font-medium">
      #{header.ID}
    </span>

    <div className="flex gap-2">
      <button
        type="button"
        aria-label="Toggle favourites"
        onClick={() => toggleFavourite(header.ID)}
        className="flex h-9 w-14 items-center cursor-pointer justify-center rounded-full border border-gray-200 hover:bg-gray-100"
      >
        {isFavourite(header.ID) ? "⭐" : "☆"}
      </button>

      <button
        type="button"
        onClick={() => navigate("Tools")}
        aria-label="More actions"
        title="More actions"
        className="flex h-9 w-14 items-center cursor-pointer justify-center rounded-3xl border border-gray-200 hover:bg-gray-100"
      >
        ⋮
      </button>
    </div>
  </div>

  {/* Song details */}
  <div  className="mt-3">
    <h1 className="text-xl font-semibold">
      {header.Title}
    </h1>

    {header.Translation && (
      <p className="text-sm italic text-gray-500">
        {header.Translation}
      </p>
    )}

    {/* Musical metadata */}
    <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm">
      <span>
        <span className="text-gray-500">Key:</span>{" "}
        <span className="font-medium">{header.Key || "—"}</span>
      </span>

      <span>
        <span className="text-gray-500">Time:</span>{" "}
        <span className="font-medium">{header.Time || "—"}</span>
      </span>
    </div>
  </div>
</header>

      <section
  aria-label="Song lyrics"
  onDoubleClick={() => navigate("Presentation")}
  className="space-y-6"
>
  {sections.map(({ key, text }) => (
    <div
      key={key}
      className="whitespace-pre-line text-2xl font-normal leading-relaxed"
    >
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
