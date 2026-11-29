import { useFavourites } from "~/features/app/contexts/FavouritesProvider";
import List from "~/features/app/components/ui/List";

type FavouritesProps = {
  songs: any;
  collection: string;
};

export default function Favourites({ songs, collection }: FavouritesProps) {
  const { isFavourite } = useFavourites();

  const favouriteHeaders = songs
    .filter((song) => isFavourite(song.Header.ID))
    .map((song) => song.Header);

  if (favouriteHeaders.length === 0) {
    return (
      <div className="mx-auto flex w-full max-w-page flex-col items-center justify-center px-4 py-12 text-center">
        <div className="w-full max-w-md rounded-card border border-border bg-surface p-6 shadow-card">
          <h2 className="text-h2 text-ink">No favourites yet</h2>
          <p className="mt-2 text-body text-ink-muted">
            You have no favourite songs in this{" "}
            <strong className="font-semibold text-ink">{collection}</strong>.
          </p>
        </div>
      </div>
    );
  }

  return <List headers={favouriteHeaders} />;
}
