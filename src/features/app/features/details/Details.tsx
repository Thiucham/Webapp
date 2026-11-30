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
      <div className="mx-auto min-h-full w-full max-w-reading px-4 py-6 pb-24">
        <div className="detail-head">
        <div>{header.ID}</div>
        <div>{header.Title}</div>
      </div>

      {header.Translation && (
        <div className="translation">{header.Translation}</div>
      )}

      <div className="detail-meta-info">
        <div className="song-meta-item">
          <span className="song-meta-label">KEY</span>
          <span className="song-meta-value">{header.Key || "⚪"}</span>
        </div>

        <div className="song-meta-item">
          <span className="song-meta-label">TIME</span>
          <span className="song-meta-value">{header.Time || "⚪"}</span>
        </div>
      </div>
        
        <div className="detail-actions">
      <button aria-label="Toggle favourites" onClick={onToggle}>
        {isFavourite ? "⭐" : "☆"}
      </button>

      <button onClick={() => navigate("Tools")}
          aria-label="More actions" title="More actions">
        ⋮
      </button>
    </div>
        
<div className="lyrics-container" onDoubleClick={onDoubleClick}>
      {sections.map(({ key, text }) => (
        <div key={key} className="lyrics">
          {text}
        </div>
      ))}
    </div>
        
        </div>
     <button
          type="button"
          className="fixed right-5 bottom-5 z-20 flex h-12 w-12 cursor-pointer items-center justify-center rounded-pill bg-brand text-brand-ink shadow-float transition-colors hover:bg-brand-hover"
          onClick={() => navigate("Presentation")}
          aria-label="Open presentation"
        >
          <ProjectionIcon />
        </button>
    </>
  );
}
