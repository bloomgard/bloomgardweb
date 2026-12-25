import { divisions, type DivisionSlug } from "@/lib/divisions";

const span = (slug: DivisionSlug) => (slug === "enterprise" ? "col-span-2" : "");

/** A wall of panes, one per division, with a light in the one it is about. */
export function MiniWall({ lit, className = "" }: { lit?: DivisionSlug; className?: string }) {
  return (
    <div className={`grid grid-cols-2 grid-rows-4 gap-px bg-bar ${className}`} aria-hidden="true">
      {divisions.map((d) => (
        <div
          key={d.slug}
          data-lit={d.slug === lit || undefined}
          className={`wall-pane grid min-h-12 place-items-center bg-dew ${span(d.slug)}`}
        >
          <span className="wall-light" />
        </div>
      ))}
    </div>
  );
}
