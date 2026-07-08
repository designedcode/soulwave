import Link from "next/link";
import Image from "next/image";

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
  { href: "/find-reader", label: "Find a Psychic" },
];

const COMPANY_LINKS = [
  { href: "/help", label: "Help" },
  { href: "/about", label: "About Us" },
  { href: "/faq", label: "FAQ" },
  { href: "/dictionary", label: "Dictionary" },
  { href: "/terms", label: "Terms of Use" },
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/cookies", label: "Cookie Policy" },
];

export function Footer() {
  return (
    <footer className="border-t border-ink/10 bg-cream/60">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <div className="flex items-center gap-2">
              <Image src="/assets/zodiachat/icon.svg" alt="" width={24} height={24} />
              <p className="font-serif text-lg text-ink">Soul Wave</p>
            </div>
            <p className="mt-3 text-sm text-ink/65 leading-relaxed">
              A soft, beautiful corner of the internet for the cosmically curious.
            </p>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-ink">Readings</h3>
            <ul className="mt-4 grid grid-cols-2 gap-2">
              {READING_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-ink/65 hover:text-ink hover:underline transition">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-ink">Company</h3>
            <ul className="mt-4 space-y-2">
              {COMPANY_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-ink/65 hover:text-ink hover:underline transition">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-10 border-t border-ink/10 pt-6 text-center text-xs text-ink/50">
          © {new Date().getFullYear()} Soul Wave, guidance for the curious. For entertainment and self-reflection only.
        </div>
      </div>
    </footer>
  );
}
