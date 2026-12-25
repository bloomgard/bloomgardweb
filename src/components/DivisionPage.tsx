import Link from "next/link";
import CrmShowcase from "@/components/CrmShowcase";
import Headline from "@/components/Headline";
import JsonLd from "@/components/JsonLd";
import RubrikscubeShowcase from "@/components/RubrikscubeShowcase";
import { UpcomingShowcase } from "@/components/Upcoming";
import { MiniWall } from "@/components/Wall";
import { CONTACT_EMAIL, divisions, getDivision, type DivisionSlug } from "@/lib/divisions";
import { upcomingFor } from "@/lib/upcoming";

export default function DivisionPage({
  slug,
  schema,
}: {
  slug: DivisionSlug;
  schema: Record<string, unknown>;
}) {
  const d = getDivision(slug);
  const i = divisions.indexOf(d);
  const next = divisions[(i + 1) % divisions.length];
  const soon = upcomingFor(slug);
  const [plan, ...details] = d.body;

  return (
    <main>
      <JsonLd data={schema} />

      {/* Cover, with details at the right */}
      <section className="grid border-b lg:grid-cols-[minmax(0,1fr)_340px]">
        <div className="flex flex-col justify-between gap-15 px-5 py-15 sm:px-10">
          <Headline as="h1" subject={d.name} className="t-cover max-w-[14em]">
            {d.lede}
          </Headline>
          <p className="t-title max-w-[24em]">{d.ledeEm}</p>
        </div>
        <aside className="flex flex-col border-t bg-dew lg:border-l lg:border-t-0">
          <MiniWall lit={d.slug} className="hidden border-b lg:grid lg:min-h-80 lg:flex-1" />
          <dl className="grid grid-cols-[88px_1fr] gap-y-2 px-5 py-5 sm:px-10 lg:px-5">
            <dt className="text-moss">Division</dt>
            <dd>
              {i + 1} of {divisions.length}
            </dd>
            <dt className="text-moss">Products</dt>
            <dd>
              {d.products?.map((p) => (
                <span key={p} className="block">
                  {p}
                </span>
              ))}
              {soon.map((p) => (
                <a key={p.id} href={`#${p.id}`} className="block hover:underline">
                  {p.name} <span className="text-moss">soon</span>
                </a>
              ))}
              {!d.products && soon.length === 0 && "None yet"}
            </dd>
            <dt className="text-moss">Building</dt>
            <dd>
              {d.pillars.map((p) => (
                <span key={p.title} className="block">
                  {p.title}
                </span>
              ))}
            </dd>
          </dl>
        </aside>
      </section>

      {/* Plan */}
      <section className="grid gap-5 border-b px-5 py-15 sm:px-10 lg:grid-cols-[220px_1fr] lg:gap-10">
        <h2 className="font-bold">The plan</h2>
        <div className="max-w-[720px] space-y-5">
          <p className="t-title">{plan}</p>
          {details.map((para) => (
            <p key={para} className="t-read text-moss">
              {para}
            </p>
          ))}
        </div>
      </section>

      {d.slug === "enterprise" && <CrmShowcase />}
      {d.slug === "education" && <RubrikscubeShowcase />}
      <UpcomingShowcase slug={d.slug} />

      {/* Pillars */}
      <section className="border-b">
        <Headline subject="Pillars" className="t-display px-5 pb-10 pt-15 sm:px-10">
          What we&apos;re building
        </Headline>
        <div className="grid gap-px border-t bg-bar md:grid-cols-3">
          {d.pillars.map((p) => (
            <div key={p.title} className="bg-snow px-5 py-10 sm:px-10 md:px-5 lg:px-10">
              <h3 className="t-title font-bold">{p.title}</h3>
              <p className="t-read mt-5 text-moss">{p.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Vision */}
      <section className="border-b px-5 py-15 sm:px-10 sm:py-25">
        <Headline subject="Vision" className="t-cover max-w-[14em]">
          {d.vision.headline} {d.vision.headlineEm.replace(/\.$/, "")}
        </Headline>
        <p className="t-read mt-10 max-w-[60ch]">{d.vision.body}</p>
      </section>

      {/* Contact and next division */}
      <section className="grid border-b md:grid-cols-2">
        <div className="px-5 py-10 sm:px-10">
          <Headline subject="Get in touch" className="t-title">
            Build {d.name} with us
          </Headline>
          <a
            href={`mailto:${CONTACT_EMAIL}?subject=Bloomgard%20${encodeURIComponent(d.name)}`}
            className={`gh-btn mt-5 ${d.products ? "second" : ""}`}
          >
            Write to us
          </a>
        </div>
        <Link
          href={`/${next.slug}`}
          className="border-t px-5 py-10 hover:bg-dew sm:px-10 md:border-l md:border-t-0"
        >
          <Headline as="p" subject={next.name} className="t-title">
            Next division
          </Headline>
          <p className="mt-5 max-w-[44ch] text-moss">{next.summary}</p>
        </Link>
      </section>
    </main>
  );
}
