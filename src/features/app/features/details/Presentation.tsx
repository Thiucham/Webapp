import { useEffect, useState } from "react";
import { useNavigate, useOutletContext } from "react-router";

import useFullscreen from "~/features/app/hooks/useFullscreen.ts";
import useControlsVisibility from "~/features/app/hooks/useControlsVisibility.ts";
import useSwipe from "~/features/app/hooks/useSwipe.ts";
import useKeyboardNavigation from "~/features/app/hooks/useKeyboardNavigation.ts";


type DetailOutletContext = {
  song?: {
    Lyrics?: Record<string, string>;
  };
  collection?: string;
};

const PROJECTION_ORDER = [
  ["V1", "CH-"],
  ["CH", "V1-"],
  ["V2", "CH-"],
  ["CH", "V2-"],
  ["V3", "CH-"],
  ["CH", "V3-"],
  ["V4", "CH-"],
  ["CH", "V4-"],
  ["V5", "CH-"],
  ["CH", "V5-"],
  ["V6", "CH-"],
  ["CH", "V6-"],
  ["V7", "CH-"],
  ["CH", "V7-"],
  ["V8", "CH-"],
  ["CH", "V8-"],
  ["V9", "CH-"],
  ["CH", "V9-"],
  ["V10", "CH-"],
  ["CH", "V10-"],
  ["V11", "CH-"],
  ["CH", "V11-"],
];

export default function Presentation() {
  const navigate = useNavigate();
  const { song } = useOutletContext<DetailOutletContext>();
  const songLyrics = song?.Lyrics;

  const [currentSlide, setCurrentSlide] = useState(0);
  const [orientationLocked, setOrientationLocked] = useState(false);

  useFullscreen(songLyrics);

  useEffect(() => {
    setCurrentSlide(0);
  }, [songLyrics]);

  async function toggleOrientation() {
    try {
      if (orientationLocked) {
        screen.orientation?.unlock();
        setOrientationLocked(false);
      } else {
        await screen.orientation?.lock("landscape");
        setOrientationLocked(true);
      }
    } catch (error) {
      console.error("Orientation error:", error);
    }
  }

  const { showControls, show } = useControlsVisibility();

  const lyrics: string[] = [];

  let useFirst: boolean | null = null;

  if (songLyrics) {
    for (const [first, second] of PROJECTION_ORDER) {
      if (useFirst === null) {
        if (songLyrics[first]) {
          useFirst = true;
        } else if (songLyrics[second]) {
          useFirst = false;
        } else {
          continue;
        }
      }

      const key = useFirst ? first : second;

      if (!songLyrics[key]) {
        if (key.startsWith("CH")) {
          continue;
        }

        break;
      }

      lyrics.push(songLyrics[key]);
    }
  }

  const totalSlides = lyrics.length;
  const lastSlide = totalSlides - 1;

  function closeProjection() {
    navigate(-1);
  }

  function nextSlide() {
    setCurrentSlide((current) => Math.min(current + 1, lastSlide));
  }

  function previousSlide() {
    setCurrentSlide((current) => Math.max(current - 1, 0));
  }

  useKeyboardNavigation({
    onNext: nextSlide,
    onPrevious: previousSlide,
    onClose: closeProjection,
    mode: "projection",
  });

  const { onTouchStart, onTouchMove, onTouchEnd, offsetX, isDragging } =
    useSwipe({
      onSwipeLeft: nextSlide,
      onSwipeRight: previousSlide,
      threshold: 50,
    });

  if (!songLyrics) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Song presentation"
      className="fixed inset-0 z-50 flex flex-col overflow-hidden bg-bg text-ink font-sans select-none"
    >
      {/* Swipeable Viewport */}
      <div
        className="relative flex-1 w-full overflow-hidden touch-pan-y"
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
      >
        <div
          className="flex h-full w-full will-change-transform"
          style={{
            transform: `translateX(calc(-${currentSlide * 100}% + ${offsetX}px))`,
            transition: isDragging
              ? "none"
              : "transform 350ms cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        >
          {lyrics.map((lyric, index) => (
            <div
              key={index}
              onClick={show}
              className="flex h-full w-full shrink-0 cursor-pointer items-center justify-center overflow-y-auto px-6 py-12 text-center"
            >
              <div className="max-w-reading whitespace-pre-line text-projection font-medium leading-relaxed text-ink">
                {lyric}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Floating Bottom Control Pill */}
      {showControls && (
        <div
          role="toolbar"
          aria-label="Presentation controls"
          className="fixed bottom-6 left-1/2 z-50 flex -translate-x-1/2 items-center gap-1 rounded-pill border border-border bg-surface/95 p-1.5 shadow-float backdrop-blur-sm"
        >
          <button
            type="button"
            onClick={closeProjection}
            aria-label="Close presentation"
            title="Close presentation"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-pill text-ink hover:bg-surface-hover transition-colors duration-150 ease-snappy"
          >
            ✕
          </button>

          <div
            aria-live="polite"
            className="min-w-16 px-3 text-center text-small font-medium tabular-nums text-ink-muted"
          >
            {currentSlide + 1} / {totalSlides}
          </div>

          <button
            type="button"
            onClick={toggleOrientation}
            aria-label="Rotate screen orientation"
            title="Rotate screen orientation"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-pill text-h4 text-ink hover:bg-surface-hover transition-colors duration-150 ease-snappy"
          >
            ↻
          </button>
        </div>
      )}
    </div>
  );
}
