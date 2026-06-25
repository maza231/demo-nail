"use client";

import { useState } from "react";
import Link from "next/link";
import Button from "@/components/ui/Button";
import { siteConfig, whatsappUrl } from "@/data/siteConfig";

const navLinks = [
  { href: "#servizi", label: "Servizi" },
  { href: "#gallery", label: "Gallery" },
  { href: "#recensioni", label: "Recensioni" },
  { href: "#dove-siamo", label: "Dove siamo" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-nude/60 bg-cream/80 backdrop-blur-md">
      <div className="container-max container-px flex h-16 items-center justify-between">
        <Link href="#top" className="flex flex-col leading-none">
          <span className="font-display text-lg text-wine">
            {siteConfig.businessName}
          </span>
          <span className="text-[11px] uppercase tracking-[0.18em] text-mauve">
            {siteConfig.tagline}
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm text-ink/70 transition-colors hover:text-wine"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:block">
          <Button href={whatsappUrl()} variant="primary" external>
            {siteConfig.primaryCTA}
          </Button>
        </div>

        <button
          type="button"
          className="md:hidden"
          aria-label="Apri menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <div className="space-y-1.5">
            <span className={`block h-0.5 w-6 bg-ink transition ${open ? "translate-y-2 rotate-45" : ""}`} />
            <span className={`block h-0.5 w-6 bg-ink transition ${open ? "opacity-0" : ""}`} />
            <span className={`block h-0.5 w-6 bg-ink transition ${open ? "-translate-y-2 -rotate-45" : ""}`} />
          </div>
        </button>
      </div>

      {open && (
        <div className="border-t border-nude/60 bg-cream md:hidden">
          <nav className="container-max container-px flex flex-col py-4">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="py-3 text-base text-ink/80"
              >
                {l.label}
              </a>
            ))}
            <Button
              href={whatsappUrl()}
              variant="primary"
              external
              className="mt-3 w-full"
            >
              {siteConfig.primaryCTA}
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
}
