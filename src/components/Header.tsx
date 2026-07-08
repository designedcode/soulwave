"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const NAV_LINKS = [
  { href: "/tarot", label: "Tarot" },
  { href: "/astrology", label: "Astrology" },
  { href: "/birth-chart", label: "Birth Chart" },
  { href: "/horoscope", label: "Horoscope" },
  { href: "/numerology", label: "Numerology" },
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-ink/10 bg-cream/90 backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2">
          <Image src="/assets/zodiachat/icon.svg" alt="" width={28} height={28} className="h-7 w-7" />
          <span className="font-serif text-xl font-normal tracking-tight text-ink">Soul Wave</span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-lg px-3 py-2 text-sm text-ink/70 transition hover:bg-ink/5 hover:text-ink"
            >
              {link.label}
            </Link>
          ))}
          <Link href="/find-reader" className="ml-2 btn-pill text-sm !py-2 !px-5">
            Find a psychic
          </Link>
        </nav>

        <button
          onClick={() => setOpen(!open)}
          className="rounded-lg p-2 text-ink/70 hover:bg-ink/5 md:hidden"
          aria-label="Toggle menu"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <nav className="border-t border-ink/10 bg-cream px-4 py-4 md:hidden">
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-3 text-ink/80 hover:bg-ink/5"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/find-reader"
              onClick={() => setOpen(false)}
              className="mt-2 btn-pill text-center"
            >
              Find a psychic
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
