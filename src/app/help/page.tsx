import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { Card } from "@/components/Card";
import { Button } from "@/components/Button";
import { HELP_READINGS } from "@/lib/data/help";

export const metadata = {
  title: "Help & Guide · Soul Wave",
  description:
    "How each Soul Wave reading works and how it can help: tarot, astrology, daily horoscope, numerology, dreams, compatibility, angel numbers and more.",
};

export default function HelpPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:py-12">
      <PageHeader
        title="Help & Guide"
        subtitle="New here? This page explains what each reading does and how it can support you. Everything on Soul Wave is free, needs no sign-up, and is meant for reflection, comfort and a little cosmic fun."
      />

      <section className="mb-12 space-y-6">
        <h2 className="font-serif text-2xl text-ink">How Psychic Readings Work</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <Card tint="lavender">
            <h3 className="font-serif text-lg text-ink">A gentle, guided flow</h3>
            <p className="mt-3 text-sm text-ink/70 leading-relaxed">
              Set an intention or enter a detail (like your birth date), draw or choose, and we generate a personal
              reading right away. Readings are written with the help of AI, grounded in traditional symbolism.
              Nothing to install, no account required.
            </p>
          </Card>
          <Card tint="mint">
            <h3 className="font-serif text-lg text-ink">Private by design</h3>
            <p className="mt-3 text-sm text-ink/70 leading-relaxed">
              Your recent readings are saved privately on your own device so you can revisit them. They&apos;re never
              tied to an account, and you can clear them at any time.
            </p>
          </Card>
        </div>
      </section>

      <section className="mb-12">
        <h2 className="mb-2 font-serif text-2xl text-ink">The Readings</h2>
        <p className="mb-8 text-sm text-ink/65">
          Every reading on Soul Wave, what it does, and how it can help. Tap any card to begin.
        </p>
        <div className="grid gap-5 sm:grid-cols-2">
          {HELP_READINGS.map((reading) => (
            <Link
              key={reading.title}
              href={reading.href}
              className="card-pop group flex flex-col p-6 transition hover:-translate-y-0.5 tint-cream"
            >
              <span className="text-2xl">{reading.icon}</span>
              <h3 className="mt-3 font-serif text-lg text-ink">{reading.title}</h3>
              <p className="mt-2 flex-1 text-sm text-ink/70 leading-relaxed">{reading.description}</p>
              <p className="mt-3 text-sm text-ink/80">
                <strong>How it helps:</strong> {reading.benefit}
              </p>
              <span className="mt-4 text-sm font-medium text-lavender-muted group-hover:underline">
                {reading.cta} →
              </span>
            </Link>
          ))}
        </div>
      </section>

      <Card tint="peach" className="mb-12">
        <h2 className="font-serif text-xl text-ink">A Gentle Note</h2>
        <p className="mt-3 text-sm text-ink/70 leading-relaxed">
          Soul Wave is for entertainment, self-awareness and spiritual exploration. Our readings are not a substitute
          for professional medical, legal, financial or psychological advice. If something weighs on you, please reach
          out to a qualified professional or someone you trust.
        </p>
      </Card>

      <section className="text-center">
        <h2 className="font-serif text-2xl text-ink">Still Have a Question?</h2>
        <p className="mx-auto mt-3 max-w-xl text-sm text-ink/70">
          Browse the answers to the things people ask most, look up an unfamiliar term, or just say hello.
        </p>
        <div className="mt-6 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
          <Link href="/faq">
            <Button variant="secondary">Read the FAQ</Button>
          </Link>
          <Link href="/dictionary">
            <Button variant="secondary">Spiritual Dictionary</Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
