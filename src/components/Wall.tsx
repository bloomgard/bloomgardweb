import Link from "next/link";
import { divisions, type DivisionSlug } from "@/lib/divisions";

const span = (slug: DivisionSlug) => (slug === "enterprise" ? "col-span-2" : "");

/** The wall of panes, one per division. The light starts at Enterprise and follows the pointer. */
export function DivisionWall({ className = "" }: { className?: string }) {
  return (
    <ul className={`wall grid grid-cols-2 gap-px bg-bar ${className}`}>
      {divisions.map((d) => (
        <li key={d.slug} className={`grid ${span(d.slug)}`}>
          <Link
            href={`/${d.slug}`}
            data-lit={d.slug === "enterprise" || undefined}
            className="wall-pane relative grid min-h-[104px] place-items-center bg-dew focus-visible:z-10"
          >
            <span className="wall-light" aria-hidden="true" />
            <span className="absolute inset-x-5 bottom-3.5 flex flex-wrap justify-between gap-x-5">
              <b>{d.name}</b>
              {d.products && <span className="text-moss">{d.products.join(", ")}</span>}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** The same wall without words: a picture of where one division sits. */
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
