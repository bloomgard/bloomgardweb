import Link from "next/link";
import MumbaiClock from "@/components/MumbaiClock";
import { BEC_URL, CONTACT_EMAIL, CRM_URL, DOCS_URL, RUBRIKSCUBE_URL, divisions } from "@/lib/divisions";
import { upcoming } from "@/lib/upcoming";

const products = [
  { href: CRM_URL, label: "Bloomgard CRM" },
  { href: BEC_URL, label: "Bloomgard for eCommerce" },
  { href: RUBRIKSCUBE_URL, label: "Rubrikscube" },
];

const linkClass = "text-moss hover:text-iron pointer-coarse:inline-block pointer-coarse:py-2";

export default function SiteFooter() {
  return (
    <footer className="bg-dew">
      <div className="grid gap-10 px-5 py-10 sm:grid-cols-3 sm:px-10 lg:grid-cols-[2fr_1fr_1fr_1fr]">
        <p className="t-title sm:col-span-3 lg:col-span-1">
          <b>Built in Mumbai.</b> <span className="text-moss">Made for the world</span>
        </p>
        <div>
          <h2 className="font-bold">Divisions</h2>
          <ul>
            {divisions.map((d) => (
              <li key={d.slug}>
                <Link href={`/${d.slug}`} className={linkClass}>
                  {d.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="font-bold">Products</h2>
          <ul>
            {products.map((p) => (
              <li key={p.href}>
                <a href={p.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  {p.label}
                </a>
              </li>
            ))}
            {upcoming.map((p) => (
              <li key={p.id}>
                <Link href={`/${p.division}#${p.id}`} className={linkClass}>
                  {p.name} (soon)
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="font-bold">Company</h2>
          <ul>
            <li>
              <Link href="/#vision" className={linkClass}>
                Vision
              </Link>
            </li>
            <li>
              <Link href="/careers" className={linkClass}>
                Careers
              </Link>
            </li>
            <li>
              <a href={DOCS_URL} target="_blank" rel="noopener noreferrer" className={linkClass}>
                Docs
              </a>
            </li>
            <li>
              <a href={`mailto:${CONTACT_EMAIL}`} className={linkClass}>
                Contact
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="t-label flex flex-wrap justify-between gap-x-10 gap-y-1 border-t px-5 py-3.5 text-moss sm:px-10">
        <p>© {new Date().getFullYear()} Bloomgard Group</p>
        <p className="flex flex-wrap gap-x-5">
          <span>19.0760° N, 72.8777° E</span>
          <MumbaiClock />
        </p>
      </div>
    </footer>
  );
}
