import Link from "next/link";
import { CrmScreen } from "@/components/CrmShowcase";
import Headline from "@/components/Headline";
import JsonLd from "@/components/JsonLd";
import { ProductSection } from "@/components/Product";
import { DivisionWall } from "@/components/Wall";
import { CRM_URL, divisions } from "@/lib/divisions";

const principles = [
  {
    title: "Infrastructure first",
    body: "We build for power grids, data centres, banks and big organisations, where reliability matters more than novelty.",
  },
  {
    title: "Built for India's scale",
    body: "If a system works across a billion people, it will work anywhere. We design from Mumbai for the world's most demanding environments.",
  },
  {
    title: "People at the centre",
    body: "AI should take on the complex, the dangerous and the repetitive, so people have more time for creativity, connection and progress.",
  },
];

export default function Home() {
  const orgSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Bloomgard Corporation",
    url: "https://bloomgard.co",
    logo: "https://bloomgard.co/logo.png",
    description: "Mumbai-based AI company building AI systems for global infrastructure.",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Mumbai",
      addressRegion: "Maharashtra",
      addressCountry: "IN",
    },
  };

  return (
    <main>
      <JsonLd data={orgSchema} />

      {/* Cover */}
      <section className="grid border-b lg:min-h-[calc(100svh-46px)] lg:grid-cols-2">
        <div className="flex flex-col justify-between gap-15 px-5 py-15 sm:px-10">
          <Headline as="h1" subject="Intelligence" className="t-cover max-w-[10em]">
            For the systems that run the world
          </Headline>
          <div>
            <p className="t-read max-w-[46ch]">
              Bloomgard is an AI company from Mumbai. We build software for the systems societies depend on:
              enterprise, energy, data, quantum, finance, education and healthcare.
            </p>
            <div className="mt-10 flex flex-wrap gap-2">
              <a href={CRM_URL} target="_blank" rel="noopener noreferrer" className="gh-btn">
                Try Bloomgard CRM
              </a>
              <Link href="#divisions" className="gh-btn second">
                Explore the divisions
              </Link>
            </div>
          </div>
        </div>
        <DivisionWall className="border-t lg:border-l lg:border-t-0" />
      </section>

      {/* Who we are */}
      <section id="about" className="border-b px-5 py-15 sm:px-10 sm:py-25">
        <Headline subject="One company, seven divisions" className="t-cover max-w-[15em]">
          One aim: put AI to work in the systems people depend on every day, starting with the ones that keep
          India running
        </Headline>
      </section>

      {/* Divisions */}
      <section id="divisions" className="border-b">
        <div className="px-5 pb-10 pt-15 sm:px-10">
          <Headline subject="Divisions">Seven systems, one AI core</Headline>
        </div>
        <ul className="border-t">
          {divisions.map((d) => (
            <li key={d.slug} className="border-b last:border-b-0">
              <Link
                href={`/${d.slug}`}
                className="grid gap-x-10 gap-y-1 px-5 py-5 hover:bg-dew sm:px-10 md:grid-cols-[180px_1fr] md:items-baseline lg:grid-cols-[220px_1fr_200px]"
              >
                <h3 className="t-title font-bold">{d.name}</h3>
                <p className="t-read">{d.summary}</p>
                <p className="text-moss md:col-start-2 lg:col-start-auto">{d.products?.join(", ")}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* What's live */}
      <ProductSection
        subject="Bloomgard CRM"
        rest="Start with what's live"
        body="Bloomgard CRM captures every interaction, scores every lead and forecasts every deal. Your team can start using it today."
        href={CRM_URL}
        action="Open Bloomgard CRM"
        primary
      >
        <CrmScreen />
      </ProductSection>

      {/* How we build */}
      <section className="border-b">
        <Headline subject="Principles" className="t-display px-5 pb-10 pt-15 sm:px-10">
          How we build
        </Headline>
        <div className="grid gap-px border-t bg-bar md:grid-cols-3">
          {principles.map((p) => (
            <div key={p.title} className="bg-snow px-5 py-10 sm:px-10 md:px-5 lg:px-10">
              <h3 className="t-title font-bold">{p.title}</h3>
              <p className="t-read mt-5 text-moss">{p.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Vision */}
      <section id="vision" className="border-b px-5 py-15 sm:px-10 sm:py-25">
        <Headline subject="Vision" className="t-cover max-w-[12em]">
          Bringing AI and humanity closer
        </Headline>
        <p className="t-read mt-10 max-w-[60ch]">
          The real promise of AI goes beyond computation. It&apos;s in what AI frees people to do. By automating the
          complex, the dangerous and the repetitive across the world&apos;s infrastructure, we want to give people more
          time for creativity, connection and progress.
        </p>
        <p className="t-read mt-10">
          <span lang="sa">वसुधैव कुटुम्बकम्</span>
          <span className="block text-moss">The world is one family</span>
        </p>
      </section>
    </main>
  );
}
