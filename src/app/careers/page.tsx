import type { Metadata } from "next";
import Headline from "@/components/Headline";
import { MiniWall } from "@/components/Wall";
import { CONTACT_EMAIL } from "@/lib/divisions";

export const metadata: Metadata = {
  title: "Careers",
  description: "Careers at Bloomgard are coming soon. We're open to ideas and collaborations.",
};

export default function Careers() {
  return (
    <main className="grid border-b lg:min-h-[calc(100svh-46px)] lg:grid-cols-2">
      <div className="flex flex-col justify-between gap-15 px-5 py-15 sm:px-10">
        <Headline as="h1" subject="Careers" className="t-cover">
          Coming soon
        </Headline>
        <div>
          <p className="t-read max-w-[46ch]">
            We aren&apos;t hiring right now. But we&apos;re always open to new ideas and collaborations. If you have
            something you&apos;d like to build with us, we&apos;d love to hear it.
          </p>
          <p className="t-read mt-5">
            Share your idea at{" "}
            <a href={`mailto:${CONTACT_EMAIL}`} className="gh-link font-bold">
              {CONTACT_EMAIL}
            </a>
          </p>
        </div>
      </div>
      <MiniWall lit="life" className="hidden border-l lg:grid" />
    </main>
  );
}
