"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Logo } from "@/components/BrandDecor";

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
    <header className="sticky top-0 z-50 border-b border-sandstone/40 bg-ivory/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3">
          <Logo className="h-9 w-9 sm:h-10 sm:w-10" />
          <div className="leading-tight">
            <span className="font-display text-lg font-semibold tracking-wide text-mauve sm:text-xl">
              SOUL WAVE
            </span>
            <span className="block text-[10px] font-medium tracking-[0.25em] text-taupe/80 sm:text-xs">
              INDIA
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-lg px-3 py-2 text-sm text-taupe transition hover:bg-lavender/20 hover:text-mauve"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/find-reader"
            className="ml-2 rounded-full bg-eucalyptus px-5 py-2 text-sm font-medium text-white transition hover:bg-eucalyptus/90 shadow-sm"
          >
            Find a healer
          </Link>
        </nav>

        <button
          onClick={() => setOpen(!open)}
          className="rounded-lg p-2 text-taupe hover:bg-lavender/20 md:hidden"
          aria-label="Toggle menu"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <nav className="border-t border-sandstone/40 bg-ivory px-4 py-4 md:hidden">
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-3 text-taupe hover:bg-lavender/20"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/find-reader"
              onClick={() => setOpen(false)}
              className="mt-2 rounded-full bg-eucalyptus px-4 py-3 text-center font-medium text-white"
            >
              Find a healer
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
