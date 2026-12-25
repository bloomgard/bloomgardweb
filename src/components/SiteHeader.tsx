"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { CONTACT_EMAIL, DOCS_URL, divisions } from "@/lib/divisions";

/** The wordmark at the top of a page, and the icon once the page has scrolled. */
function Logo({ scrolled, onClick }: { scrolled: boolean; onClick?: () => void }) {
  const fade = "transition-opacity duration-[120ms] motion-reduce:transition-none dark:invert";

  return (
    <Link href="/" onClick={onClick} aria-label="Bloomgard home" className="relative flex shrink-0 items-center">
      <Image
        src="/wordmark.png"
        alt=""
        width={896}
        height={171}
        priority
        className={`h-6 w-auto ${fade} ${scrolled ? "opacity-0" : ""}`}
      />
      <Image
        src="/icon-light.png"
        alt=""
        width={512}
        height={512}
        priority
        className={`absolute left-0 size-7 brightness-0 ${fade} ${scrolled ? "" : "opacity-0"}`}
      />
    </Link>
  );
}

function NavLinks({ bar = false, onNavigate }: { bar?: boolean; onNavigate?: () => void }) {
  const pathname = usePathname();
  const link = (href: string, label: string) => (
    <Link key={href} href={href} onClick={onNavigate} aria-current={pathname === href ? "page" : undefined}>
      {label}
    </Link>
  );

  return (
    <nav className={bar ? "gh-nav gh-nav-bar" : "gh-nav"} aria-label="Main">
      {link("/", "Home")}
      {link("/#about", "About us")}
      {link("/#vision", "Vision")}
      {link("/careers", "Careers")}
      <a href={DOCS_URL} target="_blank" rel="noopener noreferrer">
        Docs
      </a>
      {bar ? <span className="mx-2 h-5 border-l" aria-hidden="true" /> : <p>Divisions</p>}
      {divisions.map((d) => link(`/${d.slug}`, d.name))}
    </nav>
  );
}

/** The glass bar above the work: logo, every page, then Contact. Narrow screens get a menu. */
export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const close = () => setOpen(false);

  return (
    <div className="sticky top-0 z-50" onKeyDown={(e) => e.key === "Escape" && close()}>
      <header className="gh-glass flex h-[46px] items-center gap-2 border-b px-5">
        <Logo scrolled={scrolled} onClick={close} />
        {/* Beside the wordmark at the top of a page, and in the centre of the screen once it scrolls. */}
        <div
          className={`absolute hidden transition-[left,translate] duration-[120ms] ease-out motion-reduce:transition-none lg:block ${
            scrolled ? "left-1/2 -translate-x-1/2" : "left-[166px] translate-x-0"
          }`}
        >
          <NavLinks bar />
        </div>
        <a href={`mailto:${CONTACT_EMAIL}`} className="gh-btn second ml-auto">
          Contact
        </a>
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="site-menu"
          className="gh-btn quiet -mr-2.5 lg:hidden"
        >
          {open ? "Close" : "Menu"}
        </button>
      </header>

      {open && (
        <div
          id="site-menu"
          className="gh-glass absolute right-2.5 top-[52px] max-h-[calc(100svh-62px)] w-60 overflow-y-auto rounded-[11px] py-[5px] shadow-[var(--shadow-menu)] lg:hidden"
        >
          <NavLinks onNavigate={close} />
        </div>
      )}
    </div>
  );
}
