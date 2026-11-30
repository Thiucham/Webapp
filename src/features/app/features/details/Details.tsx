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
      <article className="mx-auto min-h-full w-full max-w-reading px-4 py-6 pb-28 text-ink font-sans space-y-6">
        {/* Song Header & Actions */}
        <header className="space-y-3 border-b border-border pb-5">
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-1.5">
              <span className="inline-block px-2.5 py-0.5 rounded-pill bg-accent/15 text-ink text-caption font-medium tracking-wide">
                #{header.ID}
              </span>
              <h1 className="text-h1 text-ink leading-tight">
                {header.Title}
              </h1>
              {header.Translation && (
                <p className="text-small text-ink-muted italic">
                  {header.Translation}
                </p>
              )}
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                aria-label="Toggle favourites"
                onClick={() => toggleFavourite(header.ID)}
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-pill border border-border bg-surface text-ink hover:bg-surface-hover transition-colors duration-150 ease-snappy"
              >
                {isFavourite(header.ID) ? "⭐" : "☆"}
              </button>

              <button
                type="button"
                onClick={() => navigate("Tools")}
                aria-label="More actions"
                title="More actions"
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-pill border border-border bg-surface text-ink text-h4 hover:bg-surface-hover transition-colors duration-150 ease-snappy"
              >
                ⋮
              </button>
            </div>
          </div>

          {/* Musical Metadata (Key & Time) */}
          <div className="flex flex-wrap items-center gap-2 pt-1">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-pill bg-surface border border-border">
              <span className="text-caption uppercase tracking-wider text-ink-muted">
                Key
              </span>
              <span className="text-small font-medium text-ink">
                {header.Key || "—"}
              </span>
            </div>

            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-pill bg-surface border border-border">
              <span className="text-caption uppercase tracking-wider text-ink-muted">
                Time
              </span>
              <span className="text-small font-medium text-ink">
                {header.Time || "—"}
              </span>
            </div>
          </div>
        </header>

        {/* Lyrics Sections */}
        <section
          aria-label="Song lyrics"
          onDoubleClick={() => navigate("Presentation")}
          className="space-y-6 select-text"
        >
          {sections.map(({ key, text }) => (
            <div
              key={key}
              className="whitespace-pre-line text-body leading-relaxed text-ink"
            >
              {text}
            </div>
          ))}
        </section>
      </article>

      {/* Floating Presentation Button */}
      <button
        type="button"
        className="fixed right-5 bottom-5 z-20 flex h-12 w-12 cursor-pointer items-center justify-center rounded-pill bg-brand text-brand-ink shadow-float transition-colors duration-200 ease-snappy hover:bg-brand-hover"
        onClick={() => navigate("Presentation")}
        aria-label="Open presentation"
      >
        <ProjectionIcon />
      </button>
    </>
  );
}
