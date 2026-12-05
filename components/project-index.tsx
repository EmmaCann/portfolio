"use client";

import { useState, type ReactNode } from "react";

type Entry = { slug: string; link: ReactNode; preview: ReactNode };

export function ProjectIndex({ entries, title, id }: { entries: Entry[]; title: string; id: string }) {
  const [selected, setSelected] = useState(entries[0]?.slug);
  const current = entries.find((entry) => entry.slug === selected);
  if (!current) return null;

  return (
    <div className="project-index" id={id}>
      <div className="index-sidebar">
        <h2>{title}</h2>
        <ul className="index-entries">
          {entries.map((entry) => (
            <li
              key={entry.slug}
              data-selected={entry.slug === current.slug}
              onPointerEnter={(event) => {
                if (event.pointerType === "mouse") setSelected(entry.slug);
              }}
              onFocus={() => setSelected(entry.slug)}
            >
              {entry.link}
            </li>
          ))}
        </ul>
      </div>
      <div className="index-view" data-project={current.slug}>
        <div className="index-preview" key={current.slug}>{current.preview}</div>
      </div>
    </div>
  );
}
