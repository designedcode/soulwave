import Link from "next/link";
import Image from "next/image";
import { FEATURES, FAQ_ITEMS } from "@/lib/data/site";
import { ZODIAC_SIGNS } from "@/lib/data/zodiac";
import { FAQ } from "@/components/FAQ";
import { Button } from "@/components/Button";

const tintClass: Record<string, string> = {
  lavender: "tint-lavender",
  peach: "tint-peach",
  mint: "tint-mint",
  sky: "tint-sky",
  cream: "tint-cream",
};

export default function HomePage() {
  return (
    <>
      {/* Hero — zodiachat-style with crescent moon */}
      <section className="relative overflow-hidden px-4 pb-16 pt-12 sm:pb-24 sm:pt-20">
        <Image
          src="/assets/zodiachat/Cloud.svg"
          alt=""
          width={120}
          height={80}
          className="pointer-events-none absolute left-[5%] top-16 w-24 opacity-80 animate-float sm:w-32"
          aria-hidden
        />
        <Image
          src="/assets/zodiachat/sun.webp"
          alt=""
          width={64}
          height={64}
          className="pointer-events-none absolute right-[8%] top-20 w-12 animate-twinkle sm:w-16"
          aria-hidden
        />

        <div className="relative mx-auto max-w-4xl text-center">
          <div className="mx-auto mb-8 w-40 sm:w-52 animate-float">
            <Image
              src="/assets/zodiachat/crescent.webp"
              alt="A friendly crescent moon surrounded by stars"
              width={208}
              height={208}
              className="mx-auto drop-shadow-[0_16px_28px_rgba(110,90,170,0.22)]"
              priority
            />
          </div>
          <h1 className="font-serif text-4xl font-normal leading-[1.08] text-ink sm:text-5xl lg:text-6xl">
            Free Tarot, Horoscope &{" "}
            <span className="text-lavender-muted">Psychic Readings</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-ink/70 sm:text-lg">
            Welcome to Soul Wave, your free corner for <strong>tarot readings</strong>,{" "}
            <strong>daily horoscopes</strong> and <strong>free psychic readings</strong>.
            Ask a question and pull a tarot card, explore your astrology reading, decode a dream,
            discover your life path number, or get matched with the psychic advisor who&apos;s right for you.
            No sign-up, no pressure — just instant, personalized guidance.
          </p>
          <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Link href="/tarot">
              <Button className="w-full sm:w-auto">Free tarot reading</Button>
            </Link>
            <a href="#features">
              <Button variant="secondary" className="w-full sm:w-auto">Explore everything</Button>
            </a>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="px-4 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <p className="text-sm font-medium tracking-widest text-lavender-muted uppercase">What&apos;s inside</p>
            <h2 className="mt-2 font-serif text-3xl text-ink sm:text-4xl">
              A Little of Everything Mystical
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-ink/70">
              Every kind of guidance, in one calm space. Pull a card for a <strong>free tarot reading</strong>,
              check today&apos;s horoscope, run your numbers, decode a dream, test your compatibility,
              or get matched with a psychic.
            </p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {FEATURES.map((feature) => (
              <Link
                key={feature.title}
                href={feature.href}
                className={`group card-pop flex flex-col items-center p-6 transition hover:-translate-y-1 ${tintClass[feature.tint]}`}
              >
                <Image
                  src={feature.sticker}
                  alt={`${feature.title} sticker`}
                  width={88}
                  height={88}
                  className="h-20 w-20 object-contain transition group-hover:scale-105"
                />
                <h3 className="mt-4 text-center font-serif text-lg text-ink">{feature.title}</h3>
                <p className="mt-2 text-center text-sm text-ink/70">{feature.description}</p>
                <span className="mt-4 text-sm font-medium text-lavender-muted group-hover:underline">
                  Try it →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Daily Horoscope CTA */}
      <section className="px-4 py-16">
        <div className="mx-auto max-w-4xl card-pop tint-lavender p-8 text-center sm:p-12">
          <h2 className="font-serif text-2xl text-ink sm:text-3xl">
            Today&apos;s Free Daily Horoscope
          </h2>
          <p className="mt-4 text-ink/70">
            Choose your sign for today&apos;s love, career and mood forecast — a fresh,{" "}
            <strong>free daily horoscope</strong> every morning.
          </p>
          <Link href="/horoscope" className="mt-8 inline-block">
            <Button>Read your daily horoscope</Button>
          </Link>
        </div>
      </section>

      {/* Zodiac Signs */}
      <section className="px-4 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <h2 className="font-serif text-3xl text-ink sm:text-4xl">
              Explore the 12 Zodiac Signs
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-ink/70">
              From fiery Aries to dreamy Pisces, every <strong>zodiac sign</strong> carries its own story.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {ZODIAC_SIGNS.map((sign) => (
              <Link
                key={sign.id}
                href={`/horoscope/${sign.id}`}
                className="card-soft group p-4 text-center transition hover:-translate-y-0.5"
              >
                <span className="text-3xl">{sign.symbol}</span>
                <p className="mt-2 text-sm font-semibold text-ink">{sign.name}</p>
                <p className="mt-1 text-xs text-ink/55">{sign.dates}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="px-4 py-16">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-center font-serif text-3xl text-ink mb-12">
            How Your Reading Works
          </h2>
          <div className="grid gap-6 sm:grid-cols-3">
            {[
              { step: "1", title: "Ask", desc: "Bring a question, or just an open mind." },
              { step: "2", title: "Draw or share", desc: "Pull your cards, enter your birth details, or describe your dream." },
              { step: "3", title: "Get gentle guidance", desc: "A clear, personalized reading in seconds." },
            ].map((item) => (
              <div key={item.step} className="card-pop p-6 text-center tint-cream">
                <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full border-2 border-ink bg-primary text-sm font-bold">
                  {item.step}
                </div>
                <h3 className="mt-4 font-serif text-lg text-ink">{item.title}</h3>
                <p className="mt-2 text-sm text-ink/70">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Soul Wave */}
      <section className="px-4 py-16">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="font-serif text-3xl text-ink">
            Why Soul Wave: Guided, Always Gentle
          </h2>
          <p className="mt-4 text-ink/70">
            Soul Wave blends timeless mystical traditions with thoughtful guidance to give you readings
            that feel personal, calm and judgment-free.
          </p>
          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {["Personal to you", "Calm & judgment-free", "Beautifully designed", "Always free to start"].map((label) => (
              <div key={label} className="card-soft p-4 text-sm font-medium text-ink/80">
                {label}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Promo cards */}
      <section className="px-4 py-16">
        <div className="mx-auto grid max-w-7xl gap-6 sm:grid-cols-2">
          <div className="card-pop tint-mint p-8">
            <h3 className="font-serif text-xl text-ink">What Does Your Dream Mean?</h3>
            <p className="mt-3 text-sm text-ink/70">Describe last night&apos;s dream and get a free interpretation.</p>
            <Link href="/dreams" className="mt-6 inline-block">
              <Button variant="secondary">Dream Interpretation</Button>
            </Link>
          </div>
          <div className="card-pop tint-lavender p-8">
            <h3 className="font-serif text-xl text-ink">Keep Seeing 111 or 444?</h3>
            <p className="mt-3 text-sm text-ink/70">Look up your angel number and discover the message behind the numbers.</p>
            <div className="mt-4 flex gap-3 text-2xl font-serif text-lavender-muted">111 444 222</div>
            <Link href="/angel-numbers" className="mt-6 inline-block">
              <Button variant="secondary">Angel Number Meanings</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-4 py-16 sm:py-20">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-center font-serif text-3xl text-ink mb-10">
            Frequently Asked Questions
          </h2>
          <FAQ items={FAQ_ITEMS} />
        </div>
      </section>

      {/* Psychic CTA */}
      <section className="px-4 py-16">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="font-serif text-3xl text-ink">Ready to Talk to a Psychic?</h2>
          <p className="mt-4 text-ink/70">
            When you&apos;re ready to go beyond the cards, we&apos;ll match you with a trusted psychic advisor.
          </p>
          <Link href="/find-reader" className="mt-8 inline-block">
            <Button>Find your psychic match</Button>
          </Link>
        </div>
      </section>

      {/* App coming soon */}
      <section className="px-4 py-16 pb-24">
        <div className="mx-auto max-w-2xl card-pop tint-peach p-8 text-center sm:p-12">
          <p className="text-sm font-medium tracking-widest text-lavender-muted uppercase">Coming Soon</p>
          <h2 className="mt-2 font-serif text-2xl text-ink sm:text-3xl">
            The Soul Wave app is coming soon
          </h2>
          <p className="mt-4 text-ink/70">
            Your daily horoscope, tarot pulls, and a psychic in your pocket. Carry the cosmos with you wherever you go.
          </p>
          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <Button variant="secondary" disabled>App Store</Button>
            <Button variant="secondary" disabled>Google Play</Button>
          </div>
        </div>
      </section>
    </>
  );
}
