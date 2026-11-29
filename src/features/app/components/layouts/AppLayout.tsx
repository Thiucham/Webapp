import {
  Outlet,
  useLoaderData,
  type ShouldRevalidateFunctionArgs,
} from "react-router";
import type { Route } from "./+types/AppLayout";
import {
  fetchCollectionsFromPublic,
  loadCollectionsFromDisk,
  type SongsByCollection,
} from "~/features/app/loaders/CollectionsLoader.ts";
import FavouritesProvider from "~/features/app/contexts/FavouritesProvider";
import TopBar from "./TopBar";

export type AppLoaderData = { songs: SongsByCollection } | null;

let cachedSongsData: AppLoaderData = null;

export async function loader(): Promise<AppLoaderData> {
  return await loadCollectionsFromDisk();
}

export async function clientLoader({
  params,
  serverLoader,
}: Route.ClientLoaderArgs): Promise<AppLoaderData> {
  if (params.view === "Categories" || params.view === "AllList")
    return await serverLoader<AppLoaderData>();

  if (cachedSongsData) {
    return cachedSongsData;
  }

  const data = await fetchCollectionsFromPublic();
  cachedSongsData = data;
  return data;
}

clientLoader.hydrate = true as const;

export function shouldRevalidate({}: ShouldRevalidateFunctionArgs) {
  return false;
}

export default function AppLayout() {
  const data = useLoaderData() as AppLoaderData | undefined;

  return (
    <FavouritesProvider>
      <div className="flex min-h-screen flex-col bg-bg font-sans text-ink">
        <TopBar />
        <main className="flex-1 pt-topbar">
          <Outlet context={data} />
        </main>
      </div>
    </FavouritesProvider>
  );
}
