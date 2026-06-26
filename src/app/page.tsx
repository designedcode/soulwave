import Link from "next/link";
import { FEATURES, FAQ_ITEMS } from "@/lib/data/site";
import { ZODIAC_SIGNS } from "@/lib/data/zodiac";
import { FAQ } from "@/components/FAQ";
import { Button } from "@/components/Button";
import { Logo, WatercolorBlob, GoldDivider, MoonLine } from "@/components/BrandDecor";

const PILLARS = [
  { icon: "🧠", label: "Psychology", tint: "tint-learn" },
  { icon: "🌿", label: "Healing", tint: "tint-healing" },
  { icon: "🌙", label: "Spirituality", tint: "tint-tarot" },
  { icon: "✨", label: "Feminine Energy", tint: "tint-manifestation" },
  { icon: "🤍", label: "Luxury Wellness", tint: "tint-neutral" },
];

const tintClass: Record<string, string> = {
  tarot: "tint-tarot",
  healing: "tint-healing",
  moonology: "tint-moonology",
  manifestation: "tint-manifestation",
  learn: "tint-learn",
  neutral: "tint-neutral",
};

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden px-4 py-16 sm:py-24 lg:py-32">
        <WatercolorBlob color="lavender" className="left-[-5%] top-10 h-64 w-64" />
        <WatercolorBlob color="sage" className="right-[-5%] top-20 h-56 w-56" />
        <WatercolorBlob color="blush" className="bottom-0 left-1/3 h-48 w-48" />

        <div className="relative mx-auto max-w-4xl text-center">
          <Logo className="mx-auto mb-6 h-16 w-16 animate-float sm:h-20 sm:w-20" />
          <p className="font-script text-2xl text-gold sm:text-3xl">Healing the mind. Elevating the soul.</p>
          <h1 className="mt-4 font-display text-4xl font-semibold leading-tight text-mauve sm:text-5xl lg:text-6xl">
            Tarot, Astrology &{" "}
            <span className="gradient-text">Spiritual Guidance</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-base text-taupe/90 leading-relaxed sm:text-lg">
            Welcome to Soul Wave India — a high-end wellness sanctuary where therapy, intuition, tarot,
            and healing coexist beautifully. No sign-up, no pressure — just gentle, personalized guidance.
          </p>
          <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Link href="/tarot">
              <Button className="w-full sm:w-auto">Begin your tarot reading</Button>
            </Link>
            <a href="#features">
              <Button variant="secondary" className="w-full sm:w-auto">Explore the sanctuary</Button>
            </a>
          </div>
          <MoonLine className="mx-auto mt-12 w-48 opacity-60" />
        </div>
      </section>

      {/* Brand pillars */}
      <section className="px-4 pb-8">
        <div className="mx-auto flex max-w-4xl flex-wrap justify-center gap-3">
          {PILLARS.map((p) => (
            <span
              key={p.label}
              className={`rounded-full border border-sandstone/40 px-4 py-2 text-xs text-taupe sm:text-sm ${p.tint}`}
            >
              {p.icon} {p.label}
            </span>
          ))}
        </div>
      </section>

      <GoldDivider />

      {/* Features Grid */}
      <section id="features" className="px-4 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <p className="text-sm font-medium tracking-widest text-gold uppercase">The sanctuary</p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-mauve sm:text-4xl">
              A Little of Everything Mystical
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-taupe/90">
              Every kind of guidance, in one calm space. Pull a card, check today&apos;s horoscope, run your numbers,
              decode a dream, or find your healer.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {FEATURES.map((feature) => (
              <Link
                key={feature.title}
                href={feature.href}
                className={`group rounded-2xl border border-sandstone/50 p-6 transition hover:border-mauve/40 card-soft ${tintClass[feature.tint]}`}
              >
                <span className="text-3xl">{feature.sticker}</span>
                <h3 className="mt-4 font-display text-lg font-semibold text-mauve group-hover:text-mauve/80 transition">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm text-taupe/80">{feature.description}</p>
                <span className="mt-4 inline-block text-sm text-gold group-hover:text-mauve transition">Try it →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Daily Horoscope CTA */}
      <section className="px-4 py-16">
        <div className="mx-auto max-w-4xl rounded-3xl border border-sandstone/50 bg-white p-8 text-center card-soft sm:p-12 tint-moonology">
          <span className="text-4xl">☀️</span>
          <h2 className="mt-4 font-display text-2xl font-semibold text-mauve sm:text-3xl">
            Today&apos;s Daily Horoscope
          </h2>
          <p className="mt-4 text-taupe/90">
            Choose your sign for today&apos;s love, career and mood forecast — refreshed every morning.
          </p>
          <Link href="/horoscope" className="mt-8 inline-block">
            <Button>Read your horoscope</Button>
          </Link>
        </div>
      </section>

      {/* Zodiac Signs */}
      <section className="px-4 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <h2 className="font-display text-3xl font-semibold text-mauve sm:text-4xl">
              Explore the 12 Zodiac Signs
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-taupe/90">
              From fiery Aries to dreamy Pisces — each sign carries its own story.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {ZODIAC_SIGNS.map((sign) => (
              <Link
                key={sign.id}
                href={`/horoscope/${sign.id}`}
                className="group rounded-xl border border-sandstone/50 bg-white p-4 text-center transition hover:border-mauve/40 hover:bg-lavender/20 card-soft"
              >
                <span className="text-3xl">{sign.symbol}</span>
                <p className="mt-2 text-sm font-semibold text-mauve group-hover:text-mauve/80 transition">{sign.name}</p>
                <p className="mt-1 text-xs text-taupe/70">{sign.dates}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="relative px-4 py-16">
        <WatercolorBlob color="gold" className="right-10 top-0 h-32 w-32 opacity-30" />
        <div className="relative mx-auto max-w-4xl">
          <h2 className="text-center font-display text-3xl font-semibold text-mauve mb-12">
            How Your Reading Works
          </h2>
          <div className="grid gap-8 sm:grid-cols-3">
            {[
              { step: "1", title: "Ask", desc: "Bring a question, or just an open mind.", icon: "🪷" },
              { step: "2", title: "Share", desc: "Pull your cards, enter birth details, or describe your dream.", icon: "🌿" },
              { step: "3", title: "Receive", desc: "Gentle, personalized guidance in seconds.", icon: "✨" },
            ].map((item) => (
              <div key={item.step} className="rounded-2xl border border-sandstone/50 bg-white p-6 text-center card-soft">
                <span className="text-2xl">{item.icon}</span>
                <div className="mx-auto mt-4 flex h-10 w-10 items-center justify-center rounded-full bg-lavender/40 text-sm font-bold text-mauve">
                  {item.step}
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold text-mauve">{item.title}</h3>
                <p className="mt-2 text-sm text-taupe/80">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Promo cards */}
      <section className="px-4 py-16">
        <div className="mx-auto grid max-w-7xl gap-6 sm:grid-cols-2">
          <div className="rounded-2xl border border-sandstone/50 p-8 card-soft tint-healing">
            <h3 className="font-display text-xl font-semibold text-mauve">What Does Your Dream Mean?</h3>
            <p className="mt-3 text-sm text-taupe/90">Describe last night&apos;s dream and receive a free interpretation.</p>
            <Link href="/dreams" className="mt-6 inline-block">
              <Button variant="secondary">Dream Interpretation</Button>
            </Link>
          </div>
          <div className="rounded-2xl border border-sandstone/50 p-8 card-soft tint-tarot">
            <h3 className="font-display text-xl font-semibold text-mauve">Keep Seeing 111 or 444?</h3>
            <p className="mt-3 text-sm text-taupe/90">Discover the message behind the numbers you keep noticing.</p>
            <Link href="/angel-numbers" className="mt-6 inline-block">
              <Button variant="secondary">Angel Number Meanings</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-4 py-16 sm:py-20">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-center font-display text-3xl font-semibold text-mauve mb-10">
            Frequently Asked Questions
          </h2>
          <FAQ items={FAQ_ITEMS} />
        </div>
      </section>

      {/* Healer CTA */}
      <section className="px-4 py-16">
        <div className="mx-auto max-w-4xl text-center">
          <p className="font-script text-2xl text-gold">Ready to go deeper?</p>
          <h2 className="mt-2 font-display text-3xl font-semibold text-mauve">
            Connect with a Healer
          </h2>
          <p className="mt-4 text-taupe/90">
            When you&apos;re ready to go beyond the cards, we&apos;ll match you with a trusted guide.
          </p>
          <Link href="/find-reader" className="mt-8 inline-block">
            <Button>Find your match</Button>
          </Link>
        </div>
      </section>

      {/* App coming soon */}
      <section className="px-4 py-16 pb-24">
        <div className="mx-auto max-w-2xl rounded-3xl border border-gold/30 bg-gradient-to-br from-rose-quartz/60 via-ivory to-lavender/30 p-8 text-center card-soft sm:p-12">
          <p className="text-sm font-medium tracking-widest text-gold uppercase">Coming Soon</p>
          <h2 className="mt-2 font-display text-2xl font-semibold text-mauve sm:text-3xl">
            The Soul Wave India app
          </h2>
          <p className="mt-4 text-taupe/90">
            Your daily horoscope, tarot pulls, and a healer in your pocket. Carry the cosmos wherever you go.
          </p>
          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <Button variant="gold" disabled>App Store</Button>
            <Button variant="gold" disabled>Google Play</Button>
          </div>
        </div>
      </section>
    </>
  );
}
