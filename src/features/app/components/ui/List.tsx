import { useNavigate, useParams } from "react-router";
import type { SongHeader } from "~/features/app/loaders/CollectionsLoader";
import { useFavourites } from "~/features/app/contexts/FavouritesProvider";

type ListProps = {
  headers?: SongHeader[];
};

export const SONG_LIST_STORAGE_PREFIX = "active-song-ids:";

export default function List({ headers = [] }: ListProps) {
  const navigate = useNavigate();
  const { collection = "" } = useParams();
  const { isFavourite } = useFavourites();

  function openDetails(id: number) {
    const ids = headers.map((header) => String(header.ID)).join(",");
    window.sessionStorage.setItem(
      `${SONG_LIST_STORAGE_PREFIX}${collection}`,
      ids,
    );

    navigate(`${id}`);
  }

  return (
    <ul className="mx-auto flex w-full flex-col gap-2">
      {headers.map((header) => (
        <li
          key={header.ID}
          onClick={() => openDetails(header.ID)}
          className="flex cursor-pointer flex-wrap items-start gap-x-3 gap-y-1 rounded-3xl border border-gray-200 bg-white px-4 py-3 text-gray-900 hover:bg-gray-100"
        >
          <span className="shrink-0 font-bold">{header.ID}</span>

          <span className="min-w-0 flex-1">{header.Title}</span>

          {isFavourite(header.ID) && (
            <span className="shrink-0" aria-label="Favourite">
              ⭐
            </span>
          )}

          {header.Translation && (
            <div className="w-full pt-1 text-center text-sm italic opacity-90">
              {header.Translation}
            </div>
          )}
        </li>
      ))}
    </ul>
  );
}
