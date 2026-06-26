import Link from "next/link";
import { Logo } from "@/components/BrandDecor";

const READING_LINKS = [
  { href: "/tarot", label: "Tarot" },
  { href: "/astrology", label: "Astrology" },
  { href: "/birth-chart", label: "Birth Chart" },
  { href: "/horoscope", label: "Horoscope" },
  { href: "/numerology", label: "Numerology" },
  { href: "/full-mystic-reading", label: "Full Mystic Reading" },
  { href: "/angel-numbers", label: "Angel Numbers" },
  { href: "/compatibility", label: "Compatibility" },
  { href: "/dreams", label: "Dream Meanings" },
  { href: "/daily-number", label: "Number of the Day" },
  { href: "/daily-color", label: "Color of the Day" },
  { href: "/personal-day-number", label: "Personal Day Number" },
  { href: "/magic-8-ball", label: "Magic 8 Ball" },
  { href: "/find-reader", label: "Find a Healer" },
];

const COMPANY_LINKS = [
  { href: "/about", label: "About Us" },
  { href: "/faq", label: "FAQ" },
  { href: "/terms", label: "Terms of Use" },
  { href: "/privacy", label: "Privacy Policy" },
];

const PILLARS = [
  { icon: "🧠", label: "Psychology" },
  { icon: "🌿", label: "Healing" },
  { icon: "🌙", label: "Spirituality" },
  { icon: "✨", label: "Feminine Energy" },
  { icon: "🤍", label: "Luxury Wellness" },
];

export function Footer() {
  return (
    <footer className="relative border-t border-sandstone/40 bg-rose-quartz/30">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-wrap justify-center gap-4 sm:gap-6">
          {PILLARS.map((p) => (
            <span key={p.label} className="text-xs text-taupe/80 sm:text-sm">
              {p.icon} {p.label}
            </span>
          ))}
        </div>

        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          <div className="text-center sm:text-left">
            <div className="flex items-center justify-center gap-2 sm:justify-start">
              <Logo className="h-8 w-8" />
              <p className="font-display text-lg font-semibold text-mauve">Soul Wave India</p>
            </div>
            <p className="mt-3 font-script text-xl text-gold">Healing the mind. Elevating the soul.</p>
            <p className="mt-3 text-sm text-taupe/80 leading-relaxed">
              A high-end wellness sanctuary where therapy, intuition, tarot, and healing coexist beautifully.
            </p>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-mauve">Readings</h3>
            <ul className="mt-4 grid grid-cols-2 gap-2">
              {READING_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-taupe/80 hover:text-mauve transition">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-mauve">Company</h3>
            <ul className="mt-4 space-y-2">
              {COMPANY_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-taupe/80 hover:text-mauve transition">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="gold-line mt-10" />
        <div className="mt-6 text-center text-xs text-taupe/70">
          © {new Date().getFullYear()} Soul Wave India. For entertainment and self-reflection only.
        </div>
      </div>
    </footer>
  );
}
