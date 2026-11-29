import { useEffect, useRef, useState } from "react";
import type {
  Song,
  SongHeader,
} from "~/features/app/loaders/CollectionsLoader";
import List from "~/features/app/components/ui/List";

type SearchProps = {
  songs: Song[];
  collection: string;
};

function normalize(str?: string) {
  return (str || "").toLowerCase().replace(/[ !,.?'-]/g, "");
}

export default function Search({ songs }: SearchProps) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const normalizedQuery = normalize(query);

  const results: SongHeader[] =
    normalizedQuery === ""
      ? []
      : songs
          .filter(
            (song) =>
              String(song.Header.ID).includes(normalizedQuery) ||
              normalize(song.Header.Title).includes(normalizedQuery) ||
              normalize(song.Header.Translation).includes(normalizedQuery),
          )
          .map((song) => song.Header);

  return (
    <div className="mx-auto flex w-full max-w-page flex-col gap-4 p-4">
      <input
        ref={inputRef}
        className="w-full rounded-card border border-border bg-surface px-4 py-3 text-body text-ink placeholder:text-ink-subtle shadow-card transition-colors focus:border-brand focus:bg-surface-hover focus:outline-none"
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Search"
      />

      {!query ? (
        <p className="py-8 text-center text-small text-ink-muted">
          Search by song ID, title, or translation.
        </p>
      ) : results.length === 0 ? (
        <p className="py-8 text-center text-small text-ink-muted">
          No songs found.
        </p>
      ) : (
        <List headers={results} />
      )}
    </div>
  );
}
