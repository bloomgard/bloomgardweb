import Headline from "@/components/Headline";

/** A product: what it does on the left, a picture of it at work on the right. */
export function ProductSection({
  id,
  status,
  subject,
  rest,
  body,
  features,
  href,
  action,
  note,
  primary = false,
  children,
}: {
  id?: string;
  /** Shown above the name, for a product that is not out yet. */
  status?: string;
  subject: string;
  rest: string;
  body: string;
  features?: string[];
  href: string;
  action: string;
  note?: string;
  primary?: boolean;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="grid border-b lg:grid-cols-[2fr_3fr]">
      <div className="px-5 py-15 sm:px-10">
        {status && <p className="mb-2 text-moss">{status}</p>}
        <Headline subject={subject}>{rest}</Headline>
        <p className="t-read mt-5 max-w-[60ch]">{body}</p>
        {features && (
          <ul className="mt-10 max-w-[60ch] border-t">
            {features.map((f) => (
              <li key={f} className="border-b py-2">
                {f}
              </li>
            ))}
          </ul>
        )}
        <a
          href={href}
          {...(href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}
          className={`gh-btn mt-10 ${primary ? "" : "second"}`}
        >
          {action}
        </a>
        {note && <p className="t-label mt-3 max-w-[60ch] text-moss">{note}</p>}
      </div>
      <div className="flex min-w-0 items-center border-t bg-dew p-5 sm:p-10 lg:border-l lg:border-t-0">{children}</div>
    </section>
  );
}

/** The frame around an example screen: a glass-height toolbar, then the work. */
export function Screen({ name, label, children }: { name: string; label: string; children: React.ReactNode }) {
  return (
    <figure className="w-full min-w-0 overflow-hidden rounded-[11px] border bg-snow">
      <figcaption className="flex h-[46px] items-center justify-between gap-5 border-b px-5">
        <span className="truncate text-[15px] tracking-[-0.048em]">
          <b className="tracking-[-0.055em]">Bloomgard.</b> {name}
        </span>
        <span className="t-label shrink-0 text-moss">{label}</span>
      </figcaption>
      {children}
    </figure>
  );
}
