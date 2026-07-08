import { notFound } from "next/navigation";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { Card } from "@/components/Card";
import { getZodiacById, ZODIAC_SIGNS } from "@/lib/data/zodiac";
import { getDailyHoroscope } from "@/lib/readings";
import { Button } from "@/components/Button";

export function generateStaticParams() {
  return ZODIAC_SIGNS.map((s) => ({ sign: s.id }));
}

export default async function SignHoroscopePage({ params }: { params: Promise<{ sign: string }> }) {
  const { sign: signId } = await params;
  const sign = getZodiacById(signId);
  if (!sign) notFound();

  const horoscope = getDailyHoroscope(sign);

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:py-12">
      <PageHeader
        title={`${sign.name} Horoscope`}
        subtitle={`${sign.dates} · ${sign.element} sign ruled by ${sign.ruler}`}
        backHref="/horoscope"
      />

      <div className="mb-8 text-center">
        <span className="text-7xl">{sign.symbol}</span>
      </div>

      <Card className="mb-6">
        <h2 className="text-lg font-semibold mb-2">Today&apos;s Forecast</h2>
        <p className="text-sm text-ink/65 mb-4">{horoscope.date}</p>
        <p className="text-ink-muted leading-relaxed">{horoscope.general}</p>
        <div className="mt-6 grid gap-4 sm:grid-cols-3 text-sm">
          <div><strong className="text-pink-400">Love:</strong> <span className="text-ink/70">{horoscope.love}</span></div>
          <div><strong className="text-amber-400">Career:</strong> <span className="text-ink/70">{horoscope.career}</span></div>
          <div><strong className="text-lavender-muted">Mood:</strong> <span className="text-ink/70">{horoscope.mood}</span></div>
        </div>
      </Card>

      <Card className="mb-6">
        <h2 className="text-lg font-semibold mb-4">About {sign.name}</h2>
        <p className="text-ink-muted leading-relaxed mb-6">{sign.description}</p>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <h3 className="text-sm font-semibold text-lavender-muted mb-2">Traits</h3>
            <div className="flex flex-wrap gap-2">
              {sign.traits.map((t) => (
                <span key={t} className="rounded-full bg-white/5 px-3 py-1 text-xs">{t}</span>
              ))}
            </div>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-lavender-muted mb-2">Strengths</h3>
            <div className="flex flex-wrap gap-2">
              {sign.strengths.map((s) => (
                <span key={s} className="rounded-full bg-white/5 px-3 py-1 text-xs">{s}</span>
              ))}
            </div>
          </div>
        </div>
        <p className="mt-6 text-sm text-ink/70"><strong>Love style:</strong> {sign.loveStyle}</p>
      </Card>

      <Link href="/horoscope">
        <Button variant="secondary">All horoscopes</Button>
      </Link>
    </div>
  );
}
