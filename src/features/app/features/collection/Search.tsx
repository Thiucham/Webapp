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
    <>
      <div className="px-4 pb-4">
        <input
          ref={inputRef}
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search"
          className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 placeholder:text-gray-400 focus:border-[#1c1d7b] focus:outline-none"
        />
      </div>

      {!query ? (
        <p className="py-8 text-center text-sm text-gray-500">
          Search by song ID, title, or translation.
        </p>
      ) : results.length === 0 ? (
        <p className="py-8 text-center text-sm text-gray-500">
          No songs found.
        </p>
      ) : (
        <List headers={results} />
      )}
    </>
  );
}
