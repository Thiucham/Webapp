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
    <ul className="mx-auto flex w-full max-w-page flex-col gap-2 p-4">
      {headers.map((header) => (
        <li
          key={header.ID}
          onClick={() => openDetails(header.ID)}
          className="flex cursor-pointer flex-wrap items-center gap-x-3 gap-y-1 rounded-card border border-border bg-surface px-4 py-3 text-ink shadow-card transition-colors hover:bg-surface-hover"
        >
          <span className="text-caption text-ink-subtle tabular-nums">
            {header.ID}
          </span>

          <span className="min-w-0 flex-1 text-h5 text-ink">
            {header.Title}
          </span>

          {isFavourite(header.ID) && (
            <span className="text-small text-accent" aria-label="Favourite">
              ⭐
            </span>
          )}

          {header.Translation && (
            <div className="w-full pl-7 text-small text-ink-muted">
              {header.Translation}
            </div>
          )}
        </li>
      ))}
    </ul>
  );
}
