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
import useKeyboardNavigation from "~/features/app/hooks/useKeyboardNavigation";

const Views = {
  AllList,
  Categories,
  Favourites,
  Search,
};

type ViewKey = keyof typeof Views;

const navViews = ["AllList", "Categories", "Favourites"];

const viewLabels = {
  AllList: "⊞",
  Categories: "▾☰",
  Favourites: "⭐",
};

function getNavItemClass({ isActive }: { isActive: boolean }) {
  return isActive
    ? "flex flex-1 items-center justify-center h-full text-[#1c1d7b] text-[1.5rem] border-t-2 border-[#1c1d7b]"
    : "flex flex-1 items-center justify-center h-full  hover:bg-gray-100";
}

export default function CollectionShell() {
  const navigate = useNavigate();
  const { collection = "", view, songId } = useParams();
  const appData = useOutletContext<AppLoaderData | undefined>();
  const [direction, setDirection] = useState("");

  const songs = appData?.songs?.[collection] ?? [];

  const currentNavIndex = view
    ? navViews.indexOf(view as Exclude<ViewKey, "Search">)
    : -1;
  const View = view ? Views[view as ViewKey] : undefined;

  const goToIndex = (targetIndex: number) => {
    if (
      targetIndex < 0 ||
      targetIndex >= navViews.length ||
      targetIndex === currentNavIndex
    ) {
      return;
    }

    if (currentNavIndex !== -1) {
      setDirection(targetIndex > currentNavIndex ? "right" : "left");
    }

    navigate(`/app/${collection}/${navViews[targetIndex]}`);
  };

  const nextView = () => goToIndex(currentNavIndex + 1);
  const previousView = () => goToIndex(currentNavIndex - 1);

  const { onTouchStart, onTouchMove, onTouchEnd, offsetX, isDragging } =
    useSwipe({
      onSwipeLeft: nextView,
      onSwipeRight: previousView,
    });

  useKeyboardNavigation({
    onNext: nextView,
    onPrevious: previousView,
  });

  return (
    <>
      <div className="relative flex min-h-full w-full flex-col overflow-x-hidden pb-16">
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
          {View && <View songs={songs} collection={collection} />}
        </div>

        <nav
          aria-label="Collection views"
          className="fixed right-0 bottom-0 left-0 z-8 flex h-12 items-center justify-around border-t border-gray-300 bg-white px-2"
        >
          {navViews.map((viewName, index) => (
            <NavLink
              key={viewName}
              to={`/app/${collection}/${viewName}`}
              onClick={() => {
                if (currentNavIndex !== -1 && index !== currentNavIndex) {
                  setDirection(index > currentNavIndex ? "right" : "left");
                }
              }}
              className={getNavItemClass}
            >
              {viewLabels[viewName]}
            </NavLink>
          ))}
        </nav>
      </div>
      <Outlet context={{ songs, collection, songId }} />
    </>
  );
}
