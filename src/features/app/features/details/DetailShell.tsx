import Details from "./Details.tsx";

import { useState } from "react";
import { Outlet, useNavigate, useOutletContext } from "react-router";
import type { AppLoaderData } from "~/features/app/components/layouts/AppLayout";

import useSwipe from "~/features/app/hooks/useSwipe";
import useKeyboardNavigation from "~/features/app/hooks/useKeyboardNavigation";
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
      <div className="fixed inset-0 z-30 flex items-center justify-center overflow-x-hidden bg-bg p-4 text-ink">
        <p className="rounded-card border border-border bg-surface px-6 py-4 text-body text-ink-muted shadow-card">
          Song not found.
        </p>
      </div>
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
        className="fixed inset-0 z-30 flex flex-col overflow-x-hidden overflow-y-auto bg-bg text-ink font-sans"
      >
        {/* Interactive finger-tracking drag layer */}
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
          {/* Keyed per song so React triggers the enter animation on route change */}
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
