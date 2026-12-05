import Details from "./Details.tsx";

import { useState } from "react";
import { Outlet, useNavigate, useOutletContext } from "react-router";

import useSwipe from "~/features/app/hooks/useSwipe";
import useKeyboardNavigation from "~/features/app/hooks/useKeyboardNavigation";
import { getAdjacentSongId } from "./utils/getAdjacentSongId";

export type DetailOutletContext = {
  song?: any;
  collection?: string;
};

type CollectionOutletContext = {
  songs: any;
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
    navigate(`../${rightId}`, { replace: true });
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
    navigate(`../${leftId}`, { replace: true });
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
        <p>
          Song not found.
        </p>
    );
  }

 const slideAnimationClass =
    direction === "left"
      ? "animate-slide-in-right"
      : direction === "right"
        ? "animate-slide-in-left"
        : "";

  return (
    <>
      <div
        role="dialog"
        aria-modal="true"
        aria-label={song.Header.Title}
        data-swipe-direction={direction || undefined}
        className="fixed top-16 right-0 bottom-0 left-0 z-50 overflow-y-auto overscroll-contain bg-white"
      >

        <div
          className="flex-1 touch-pan-y"
          onTouchStart={onTouchStart}
          onTouchMove={onTouchMove}
          onTouchEnd={onTouchEnd}
          style={{
            transform:
              offsetX !== 0 ? `translate3d(${offsetX}px, 0, 0)` : undefined,
            transition: isDragging
              ? "none"
              : "transform 0.22s cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        >
          <div
            key={song.Header.ID}
            onAnimationEnd={() => setDirection("")}
            className={`min-h-full ${slideAnimationClass}`}
          >
            <Details song={song} />
          </div>
        </div>
      </div>

      <Outlet context={{ song, collection }} />
    </>
  );
}
