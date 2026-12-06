import { useState } from "react";
import type { SongHeader } from "~/features/app/loaders/CollectionsLoader";
import List from "./List";

type HeaderListProps = {
  groups?: Record<string, SongHeader[]>;
};

export default function HeaderList({ groups = {} }: HeaderListProps) {
  const [openGroup, setOpenGroup] = useState<string | null>(null);

  function toggleGroup(group: string) {
    setOpenGroup((current) => (current === group ? null : group));
  }

  return (
    <div className="mx-auto flex w-full flex-col gap-4 p-4">
      {Object.entries(groups).map(([group, headers]) => {
        const isOpen = openGroup === group;

        return (
          <section key={group}>
            <button
              type="button"
              onClick={() => toggleGroup(group)}
              className="flex w-full cursor-pointer border-b border-gray-200 py-2 text-left hover:bg-gray-100"
            >
              <h3 className="text-lg font-semibold">
                {group}{" "}
                <span className="text-sm text-gray-500">
                  ({headers.length})
                </span>
              </h3>
            </button>

            {isOpen && (
              <div className="pt-2">
                <List headers={headers} />
              </div>
            )}
          </section>
        );
      })}
    </div>
  );
}
