import { useState } from "react";
import { useNavigate, useOutletContext } from "react-router";
import type { AppLoaderData } from "~/features/app/components/layouts/AppLayout";

import { useFavourites } from "~/features/app/contexts/FavouritesProvider";

import useSwipe from "~/features/app/hooks/useSwipe";
import useKeyboardNavigation from "~/features/app/hooks/useKeyboardNavigation";
import useLyricsSections from "./hooks/useLyricsSections";
import { getAdjacentSongId } from "./utils/getAdjacentSongId";

import ScreenBackDrop from "~/features/app/components/ui/ScreenBackDrop";
import DetailHeader from "./components/DetailHeader";
import DetailActions from "./components/DetailActions";
import LyricsContent from "./components/LyricsContent";
import MoreOptions from "./components/MoreOptions";
import ProjectionIcon from "~/features/app/components/ui/icons/ProjectionIcon";

import "./Details.css";

type CollectionOutletContext = {
  songs: AppLoaderData["songs"][string];
  collection: string;
  view: string | undefined;
  songId: string | undefined;
};

export default function Details() {
  const navigate = useNavigate();
  const { songs = [], collection = "", view, songId } =
    useOutletContext<CollectionOutletContext>();
  const { isFavourite, toggleFavourite } = useFavourites();

  const [moreOptions, setMoreOptions] = useState(false);
  const [direction, setDirection] = useState("");

  const song = songs.find((item) => String(item.Header.ID) === songId);
  const songHeader = song?.Header;
  const songLyrics = song?.Lyrics;

  const sections = useLyricsSections(songLyrics ?? {});

  function closeDetails() {
    navigate(-1);
  }

  function openProjection() {
    if (!songLyrics) return;
    navigate("projection", {
      state: { lyrics: songLyrics },
    });
  }

  function nextSong() {
    const nextId = getAdjacentSongId({
      songs,
      collection,
      view,
      direction: "next",
      songId,
    });
    if (!nextId) return;

    setDirection("left");
    navigate(`../${nextId}`, { replace: true });
  }

  function previousSong() {
    const previousId = getAdjacentSongId({
      songs,
      collection,
      view,
      direction: "previous",
      songId,
    });
    if (!previousId) return;

    setDirection("right");
    navigate(`../${previousId}`, { replace: true });
  }

  useKeyboardNavigation({
    onNext: nextSong,
    onPrevious: previousSong,
    onClose: closeDetails,
    onEnter: openProjection,
  });

  const {
    onTouchStart,
    onTouchMove,
    onTouchEnd,
    offsetX,
    isDragging,
  } = useSwipe({
    onSwipeLeft: nextSong,
    onSwipeRight: previousSong,
  });

  if (!song || !songHeader) {
    return (
      <div className="fullscreen-overlay">
        <main className="details">
          <p>Song not found.</p>
        </main>
      </div>
    );
  }

  return (
    <>
      {moreOptions && (
        <ScreenBackDrop onClose={() => setMoreOptions(false)}>
          <MoreOptions onClose={() => setMoreOptions(false)} />
        </ScreenBackDrop>
      )}

      <div className="fullscreen-overlay">
        <main
          className={`details${direction}`}
          onTouchStart={onTouchStart}
          onTouchMove={onTouchMove}
          onTouchEnd={onTouchEnd}
          style={{
            transform: `translate3d(${offsetX}px, 0, 0)`,
            transition: isDragging
              ? "none"
              : "transform 0.22s cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        >
          <DetailHeader header={songHeader} />

          <DetailActions
            isFavourite={isFavourite(songHeader.ID)}
            onToggle={() => toggleFavourite(songHeader.ID)}
            onMore={() => setMoreOptions(true)}
          />

          <LyricsContent
            sections={sections}
            onDoubleClick={openProjection}
          />
        </main>

        <button
          className="projection"
          onClick={openProjection}
          aria-label="Open projection"
        >
          <ProjectionIcon />
        </button>
      </div>
    </>
  );
}
