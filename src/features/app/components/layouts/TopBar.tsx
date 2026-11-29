import { useEffect, useState } from "react";
import { NavLink, useLocation, useNavigate } from "react-router";
import ScreenBackDrop from "../ui/ScreenBackDrop";

const navItemBase =
  "flex items-center gap-2 rounded-card px-3 py-2.5 text-h6 text-ink-muted transition-colors hover:bg-surface-hover hover:text-ink";

function getNavItemClass({ isActive }: { isActive: boolean }) {
  return isActive
    ? `${navItemBase} bg-surface-hover text-brand`
    : navItemBase;
}

export default function TopBar() {
  const navigate = useNavigate();
  const routerLocation = useLocation();

  const path = routerLocation.pathname.split("/").filter(Boolean);
  const collection = path[1];
  const showMenu = path.length <= 3;
  const isSearchPage = path[1] === "search";
  const isFavourites = collection === "Favourites";

  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [routerLocation.pathname]);

  return (
    <>
      <header className="fixed top-0 right-0 left-0 z-30 flex h-topbar items-center justify-between border-b border-border bg-surface px-4 text-ink">
        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded-card text-h4 text-ink transition-colors hover:bg-surface-hover"
          onClick={() =>
            showMenu ? setIsMenuOpen((prev) => !prev) : navigate(-1)
          }
        >
          {showMenu ? "☰" : "〈"}
        </button>

        <div className="truncate text-h5 text-ink">{collection}</div>

        {!isFavourites ? (
          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded-card text-h4 text-ink transition-colors hover:bg-surface-hover"
            onClick={() =>
              isSearchPage
                ? navigate(-1)
                : navigate(`/app/${collection}/Search`)
            }
          >
            {isSearchPage ? "✕" : "🔍"}
          </button>
        ) : (
          <span className="h-10 w-10" aria-hidden="true" />
        )}
      </header>

      {isMenuOpen && (
        <ScreenBackDrop onClose={() => setIsMenuOpen(false)}>
          <aside className="fixed top-topbar bottom-0 left-0 z-40 flex w-sidebar flex-col gap-1 border-r border-border bg-surface p-3 shadow-float">
            <NavLink to="/app/Hiuna-Khomlui/AllList" className={getNavItemClass}>
              ⊞ Hiuna Khomlui
            </NavLink>

            <NavLink
              to="/app/Khristen-Madui-Lui/AllList"
              className={getNavItemClass}
            >
              ⊞ Khristen Madui Lui
            </NavLink>

            <NavLink to="/app/Luisan/AllList" className={getNavItemClass}>
              ⊞ Luisan
            </NavLink>

            <NavLink to="/app/" end className={getNavItemClass}>
              ⌂ Home
            </NavLink>

            <a
              className={navItemBase}
              href="https://sites.google.com/view/thiucham/content-info"
              target="_blank"
              rel="noopener noreferrer"
            >
              ▸ App Info
            </a>
          </aside>
        </ScreenBackDrop>
      )}
    </>
  );
}
