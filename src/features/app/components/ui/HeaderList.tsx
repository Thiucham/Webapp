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
    <div className="mx-auto flex w-full max-w-page flex-col gap-3 p-4">
      {Object.entries(groups).map(([group, headers]) => {
        const isOpen = openGroup === group;

        return (
          <section
            key={group}
            className="overflow-hidden rounded-card border border-border bg-surface shadow-card"
          >
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => toggleGroup(group)}
              className="flex w-full cursor-pointer items-center justify-between px-4 py-3 text-left transition-colors hover:bg-surface-hover"
            >
              <h3 className="text-h4 text-ink">
                {group}{" "}
                <span className="text-small text-ink-muted tabular-nums">
                  ({headers.length})
                </span>
              </h3>

              <span
                aria-hidden="true"
                className={`text-small text-ink-muted transition-transform ${
                  isOpen ? "rotate-180" : ""
                }`}
              >
                ▾
              </span>
            </button>

            {isOpen && (
              <div className="border-t border-border bg-bg">
                <List headers={headers} />
              </div>
            )}
          </section>
        );
      })}
    </div>
  );
}
