import Details from "./Details.tsx";

import { Outlet, useNavigate, useOutletContext } from "react-router";

import useSwipe from "~/features/app/hooks/useSwipe";
import useKeyboardNavigation from "~/features/app/hooks/useKeyboardNavigation";
import { getAdjacentSongId } from "./utils/getAdjacentSongId";
import ProjectionIcon from "~/features/app/components/ui/icons/ProjectionIcon";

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
    return <p>Song not found.</p>;
  }

  return (
    <>
      <div
        role="dialog"
        aria-modal="true"
        aria-label={song.Header.Title}
        className="fixed top-13 right-0 bottom-0 left-0 z-50 overflow-y-auto overscroll-contain bg-white"
      >
        <div
          onTouchStart={onTouchStart}
          onTouchMove={onTouchMove}
          onTouchEnd={onTouchEnd}
          className={`flex-1 touch-pan-y transition-transform duration-200 ease-out ${
            isDragging ? "!transition-none" : ""
          }`}
          style={{
            transform: `translate3d(${offsetX}px, 0, 0)`,
          }}
        >
          <Details song={song} />
        </div>
        <button
          type="button"
          className="fixed right-5 bottom-5 z-20 flex h-12 w-12 cursor-pointer items-center justify-center rounded-full bg-[#1c1d7b] text-white hover:bg-[#15165f]"
          onClick={() => navigate("Presentation")}
          aria-label="Open presentation"
        >
          <ProjectionIcon />
        </button>
      </div>

      <Outlet context={{ song, collection }} />
    </>
  );
}
