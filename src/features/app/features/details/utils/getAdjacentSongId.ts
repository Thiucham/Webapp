import { SONG_LIST_STORAGE_PREFIX } from "~/features/app/components/ui/List";

type GetAdjacentSongIdParams = {
  songs: any[];
  collection: string;
  direction: "right" | "left";
  songId?: string;
};

export function getAdjacentSongId({
  songs,
  collection,
  direction,
  songId,
}: GetAdjacentSongIdParams): string | undefined {
  if (!songId) return undefined;

  let orderedIds: string[] = [];

  if (typeof window !== "undefined") {
    try {
      const raw = window.sessionStorage.getItem(
        `${SONG_LIST_STORAGE_PREFIX}${collection}`,
      );
      if (raw) {
        orderedIds = raw.split(",").filter(Boolean);
      }
    } catch {
      orderedIds = [];
    }
  }

  const navigableIds =
    orderedIds.length > 0
      ? orderedIds
      : songs.map((item) => String(item.Header.ID));

  const currentIndex = navigableIds.indexOf(String(songId));
  if (currentIndex === -1) return undefined;

  const targetIndex =
    direction === "right" ? currentIndex + 1 : currentIndex - 1;

  if (targetIndex < 0 || targetIndex >= navigableIds.length) {
    return undefined;
  }

  return navigableIds[targetIndex];
}
