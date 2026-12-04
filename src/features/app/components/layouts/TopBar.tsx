
import { useEffect, useState } from "react";
import { NavLink, useLocation, useNavigate } from "react-router";
import ScreenBackDrop from "~/features/app/components/ui/ScreenBackDrop";

const navItemBase =
  "flex items-center gap-2 rounded-lg px-4 py-3 text-xl text-gray-900 no-underline cursor-pointer hover:bg-[#d1d2db]";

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

  const displayTitle = collection ? collection.replace(/-/g, " ") : "";

  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [routerLocation.pathname]);

  return (
    <>
      <header className="fixed top-0 right-0 left-0 z-80 flex h-13 items-center border-b border-[#ddd] bg-white">
        <button
          type="button"
          className="h-full min-w-[4.5rem] cursor-pointer border-0 bg-transparent text-[1.4rem] "
          onClick={() =>
            showMenu ? setIsMenuOpen(true) : navigate(-1)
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
              ? navigate(-1)
              : navigate(`/app/${collection}/Search`)
          }
        >
          {isSearchPage ? "✕" : "🔍"}
        </button>
      </header>

      {isMenuOpen && (
        <ScreenBackDrop onClose={() => setIsMenuOpen(false)}>
          <aside
          className="absolute top-13 max-w-[75%] max-h-full flex-col gap-1 overflow-y-auto overscroll-contain border-r border-[#e6b048]/40 bg-[#f8f7f2] p-2">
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
              href="/Webapp/Publisher-prefaces"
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
