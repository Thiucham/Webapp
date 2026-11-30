import Details from "./Details.tsx";

import { useState } from "react";
import { useNavigate, useOutletContext } from "react-router";
import type { AppLoaderData } from "~/features/app/components/layouts/AppLayout";

import { useFavourites } from "~/features/app/contexts/FavouritesProvider";

import useSwipe from "~/features/app/hooks/useSwipe";
import useKeyboardNavigation from "~/features/app/hooks/useKeyboardNavigation";
import useLyricsSections from "./hooks/useLyricsSections";
import { getAdjacentSongId } from "./utils/getAdjacentSongId";


type CollectionOutletContext = {
  songs: AppLoaderData["songs"][string];
  collection: string;
  songId: string | undefined;
};

export default function DetailShell() {
const navigate = useNavigate();
  const {
    songs = [],
    collection = "",
    songId,
  } = useOutletContext<CollectionOutletContext>();
  
  const [direction, setDirection] = useState("");

  const song = songs.find((item) => String(item.Header.ID) === songId);
  
  function closeDetails() {
    navigate(-1);
  }

  function openProjection() {
    navigate("Presentation");
  }

  function rightSong() {
    const rightId = getAdjacentSongId({
      songs,
      collection,
      direction: "right",
      songId,
    });
    if (!rightId) return;

    setDirection("left");
    navigate(`../${nextId}`, { replace: true });
  }

  function leftSong() {
    const leftId = getAdjacentSongId({
      songs,
      collection,
      direction: "left",
      songId,
    });
    if (!leftId) return;

    setDirection("right");
    navigate(`../${previousId}`, { replace: true });
  }

  useKeyboardNavigation({
    onNext: rightSong,
    onPrevious: leftSong,
    onClose: closeDetails,
    onEnter: openProjection,
  });

  const { onTouchStart, onTouchMove, onTouchEnd, offsetX, isDragging } =
    useSwipe({
      onSwipeLeft: rightSong,
      onSwipeRight: leftSong,
    });

  if (!song) {
    return (
      <div className="fixed inset-0 z-30 flex items-center justify-center overflow-x-hidden bg-bg p-4 text-ink">
        <p className="rounded-card border border-border bg-surface px-6 py-4 text-body text-ink-muted shadow-card">
          Song not found.
        </p>
      </div>
    );
  }

  return (
    <div
      data-swipe-direction={direction || undefined}
      className="relative flex min-h-full w-full flex-col overflow-x-hidden pb-16"
    >
      <div
        className="flex-1 touch-pan-y"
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
        <Details song={song}/>
      </div>

      <Outlet context={{ song, collection }} />
    </div>
  );
}
