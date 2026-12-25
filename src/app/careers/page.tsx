import type { Metadata } from "next";
import Bloom from "@/components/Bloom";
import Headline from "@/components/Headline";
import { UpcomingList } from "@/components/Upcoming";
import { CONTACT_EMAIL } from "@/lib/divisions";

export const metadata: Metadata = {
  title: "Careers",
  description: "Bloomgard isn't hiring right now, but we're open to ideas and collaborations. See what we're building next.",
};

const letter = [
  { title: "What you'd build", body: "The problem you want to solve, and who has it today." },
  { title: "What you've made", body: "A link, a file or a photo. Finished or not." },
  { title: "Where it fits", body: "The product or division you'd like to work with, if you have one in mind." },
];

export default function Careers() {
  return (
    <main>
      {/* Cover */}
      <section className="grid border-b lg:min-h-[calc(100svh-46px)] lg:grid-cols-2">
        <div className="flex flex-col justify-between gap-15 px-5 py-15 sm:px-10">
          <Headline as="h1" subject="Careers" className="t-cover max-w-[10em]">
            Build it with us
          </Headline>
          <div>
            <p className="t-read max-w-[46ch]">
              We aren&apos;t hiring right now. But we&apos;re always open to new ideas and collaborations. If you have
              something you&apos;d like to build with us, we&apos;d love to hear it.
            </p>
            <a href={`mailto:${CONTACT_EMAIL}?subject=An%20idea%20for%20Bloomgard`} className="gh-btn mt-10">
              Share your idea
            </a>
          </div>
        </div>
        <Bloom className="aspect-square lg:aspect-auto" />
      </section>

      {/* The work */}
      <section className="border-b">
        <Headline subject="The work" className="t-display px-5 pb-10 pt-15 sm:px-10">
          What we&apos;re building next
        </Headline>
        <UpcomingList />
      </section>

      {/* How to write */}
      <section className="grid gap-10 border-b px-5 py-15 sm:px-10 lg:grid-cols-[2fr_3fr]">
        <div>
          <Headline subject="Write to us">Three things help</Headline>
          <p className="t-read mt-5">
            <a href={`mailto:${CONTACT_EMAIL}`} className="gh-link">
              {CONTACT_EMAIL}
            </a>
          </p>
        </div>
        <dl className="border-t">
          {letter.map((l) => (
            <div key={l.title} className="grid gap-x-10 gap-y-1 border-b py-5 md:grid-cols-[180px_1fr]">
              <dt className="t-read font-bold">{l.title}</dt>
              <dd className="t-read text-moss">{l.body}</dd>
            </div>
          ))}
        </dl>
      </section>
    </main>
  );
}
