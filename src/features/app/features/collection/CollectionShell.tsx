import { useState } from "react";
import {
  NavLink,
  Outlet,
  useParams,
  useNavigate,
  useOutletContext,
} from "react-router";
import type { AppLoaderData } from "~/features/app/components/layouts/AppLayout";

import AllList from "./AllList.tsx";
import Categories from "./Categories.tsx";
import Favourites from "./Favourites.tsx";
import Search from "./Search.tsx";

import useSwipe from "~/features/app/hooks/useSwipe.ts";

const Views = {
  AllList,
  Categories,
  Favourites,
  Search,
};

const viewOrder = Object.keys(Views) as Array<keyof typeof Views>;

const viewLabels: Record<keyof typeof Views, string> = {
  AllList: "⊞",
  Categories: "▾☰",
  Favourites: "⭐",
  Search: "🔍",
};

const navItemBase =
  "flex h-10 flex-1 items-center justify-center rounded-card text-h4 text-ink-muted transition-colors hover:bg-surface-hover hover:text-ink";

function getNavItemClass({ isActive }: { isActive: boolean }) {
  return isActive
    ? `${navItemBase} bg-surface-hover text-brand`
    : navItemBase;
}

export default function CollectionShell() {
  const navigate = useNavigate();
  const { collection = "", view, songId } = useParams();
  const appData = useOutletContext<AppLoaderData | undefined>();
  const [direction, setDirection] = useState("");

  const songs = appData?.songs?.[collection] ?? [];

  const currentIndex = view
    ? viewOrder.indexOf(view as keyof typeof Views)
    : -1;
  const View = currentIndex >= 0 ? Views[viewOrder[currentIndex]] : undefined;

  const goToIndex = (targetIndex: number) => {
    if (
      targetIndex < 0 ||
      targetIndex >= viewOrder.length ||
      targetIndex === currentIndex
    ) {
      return;
    }

    if (currentIndex !== -1) {
      setDirection(targetIndex > currentIndex ? "right" : "left");
    }

    navigate(`/app/${collection}/${viewOrder[targetIndex]}`);
  };

  const nextView = () => goToIndex(currentIndex + 1);
  const previousView = () => goToIndex(currentIndex - 1);

  const { onTouchStart, onTouchMove, onTouchEnd, offsetX, isDragging } =
    useSwipe({
      onSwipeLeft: nextView,
      onSwipeRight: previousView,
    });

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
        {View && <View songs={songs} collection={collection} />}
      </div>

      {!songId && (
        <nav
          aria-label="Collection views"
          className="fixed right-0 bottom-0 left-0 z-20 mx-auto flex h-14 max-w-page items-center justify-around gap-1 border-t border-border bg-surface px-2 shadow-card"
        >
          {viewOrder.map((viewName, index) => (
            <NavLink
              key={viewName}
              to={`/app/${collection}/${viewName}`}
              onClick={() => {
                if (currentIndex !== -1 && index !== currentIndex) {
                  setDirection(index > currentIndex ? "right" : "left");
                }
              }}
              className={getNavItemClass}
            >
              {viewLabels[viewName]}
            </NavLink>
          ))}
        </nav>
      )}

      <Outlet context={{ songs, collection, view, songId }} />
    </div>
  );
}
