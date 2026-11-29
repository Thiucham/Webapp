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
import "./CollectionShell.css";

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

export default function CollectionShell() {
  const navigate = useNavigate();
  const { collection = "", view, songId } = useParams();
  const appData = useOutletContext<AppLoaderData | undefined>();
  const [direction, setDirection] = useState("");

  const songs = appData?.songs?.[collection] ?? [];

  const currentIndex = view ? viewOrder.indexOf(view as keyof typeof Views) : -1;
  const View = currentIndex >= 0 ? Views[viewOrder[currentIndex]] : undefined;

  const goToIndex = (targetIndex: number) => {
    if (targetIndex < 0 || targetIndex >= viewOrder.length || targetIndex === currentIndex) {
      return;
    }

    if (currentIndex !== -1) {
      setDirection(targetIndex > currentIndex ? "right" : "left");
    }

    navigate(`/app/${collection}/${viewOrder[targetIndex]}`);
  };

  const nextView = () => goToIndex(currentIndex + 1);
  const previousView = () => goToIndex(currentIndex - 1);

  const {
    onTouchStart,
    onTouchMove,
    onTouchEnd,
    offsetX,
    isDragging,
  } = useSwipe({
    onSwipeLeft: nextView,
    onSwipeRight: previousView,
  });

  return (
    <div className="collection-scroll">
      <main
        className={`page${direction}`}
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
      </main>

     {!songId && ( <nav className="collection-view-bar" aria-label="Collection views">
        {viewOrder.map((viewName, index) => (
          <NavLink
            key={viewName}
            to={`/app/${collection}/${viewName}`}
            onClick={() => {
              if (currentIndex !== -1 && index !== currentIndex) {
                setDirection(index > currentIndex ? "right" : "left");
              }
            }}
            className="collection-view-bar-items"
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
