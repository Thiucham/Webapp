import { SONG_LIST_STORAGE_PREFIX } from "~/features/app/components/ui/List";

type GetAdjacentSongIdParams = {
  songs: any;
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
  
  let orderedIds = [];

  if (typeof window !== "undefined") {
    try {
      const raw = window.sessionStorage.getItem(
        `${SONG_LIST_STORAGE_PREFIX}${collection}`,
      );
      if (raw) {
        orderedIds = raw.split(",");
      }
    } catch {
      orderedIds = [];
    }
  }

  const navigableIds =
    orderedIds.length > 0
      ? orderedIds
      : songs.map((item) => String(item.Header.ID));

  const currentIndex = navigableIds.indexOf(songId);

  if (currentIndex === -1) return undefined;

  const targetIndex =
    direction === "next" ? currentIndex + 1 : currentIndex - 1;

  if (targetIndex < 0 || targetIndex >= navigableSongs.length) {
    return undefined;
  }

  return navigableIds[targetIndex];
}
