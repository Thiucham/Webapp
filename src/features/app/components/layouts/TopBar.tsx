import { useEffect, useState } from "react";
import { NavLink, useLocation, useNavigate } from "react-router";
import ScreenBackDrop from "~/features/app/components/ui/ScreenBackDrop";

const navItemBase =
  "flex items-center rounded-3xl px-4 py-3 text-base no-underline cursor-pointer hover:bg-gray-100";

function getNavItemClass({ isActive }: { isActive: boolean }) {
  return isActive ? `${navItemBase} bg-[#ffe7ba]` : navItemBase;
}

export default function TopBar() {
  const navigate = useNavigate();
  const routerLocation = useLocation();

  const path = routerLocation.pathname.split("/").filter(Boolean);
  const collection = path[1];
  const showMenu = path.length <= 3;
  const isSearchPage = path[2] === "Search";

  const displayTitle = collection?.replace(/-/g, " ") ?? "";
  
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const hasPreviousEntry = window.history.state?.idx > 0;

  useEffect(() => {
    setIsMenuOpen(false);
  }, [routerLocation.pathname]);

  return (
    <>
      <header className="fixed top-0 right-0 left-0 z-80 flex h-13 items-center border-b border-[#ddd] bg-white">
        <button
          type="button"
          className="h-full min-w-[4.5rem] cursor-pointer border-0 bg-transparent text-[1.4rem]"
          onClick={() =>
  showMenu
    ? setIsMenuOpen(true)
    : hasPreviousEntry
      ? navigate(-1)
      : navigate(`/app/${collection}/AllList`, { replace: true })
          }
        >
          {showMenu ? "☰" : "〈"}
        </button>

        <div className="min-w-0 flex-1 truncate text-center">
          {displayTitle}
        </div>

        <button
          type="button"
          className="h-full min-w-[4.5rem] cursor-pointer border-0 bg-transparent text-[1.4rem]"
          onClick={() =>
  isSearchPage
    ? hasPreviousEntry
      ? navigate(-1)
      : navigate(`/app/${collection}/Search`, { replace: true })
    : navigate(`/app/${collection}/Search`)
          }
        >
          {isSearchPage ? "✕" : "🔍"}
        </button>
      </header>

      {isMenuOpen && (
        <ScreenBackDrop onClose={() => setIsMenuOpen(false)}>
          <aside className="absolute top-13 max-h-full max-w-[75%] flex-col gap-1 overflow-y-auto overscroll-contain border-r border-[#e6b048]/40 bg-[#f8f7f2] p-2">
            <NavLink
              to="/app/Hiuna-Khomlui/AllList"
              className={getNavItemClass}
            >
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
