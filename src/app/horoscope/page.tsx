"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { Card } from "@/components/Card";
import { ReadingHistoryPanel } from "@/components/ReadingHistoryPanel";
import { ZODIAC_SIGNS } from "@/lib/data/zodiac";
import { getDailyHoroscope } from "@/lib/readings";
import { getHoroscopeSign, saveHoroscopeSign, saveReading } from "@/lib/reading-history";
import { Heart, Briefcase, Smile } from "lucide-react";

export default function HoroscopePage() {
  const [selectedSign, setSelectedSign] = useState<string | null>(null);
  const sign = selectedSign ? ZODIAC_SIGNS.find((s) => s.id === selectedSign) : null;
  const horoscope = sign ? getDailyHoroscope(sign) : null;

  useEffect(() => {
    const saved = getHoroscopeSign();
    if (saved) setSelectedSign(saved);
  }, []);

  const handleSelectSign = (id: string) => {
    setSelectedSign(id);
    saveHoroscopeSign(id);
    const s = ZODIAC_SIGNS.find((z) => z.id === id);
    if (s) {
      const h = getDailyHoroscope(s);
      saveReading({
        type: "Horoscope",
        title: `${s.name} daily horoscope`,
        summary: h.general.slice(0, 120),
      });
    }
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:py-12">
      <PageHeader
        badge="Free · Updated daily"
        title="Daily Horoscope"
        subtitle="Choose your sign for today's love, career and mood forecast."
      />

      <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-6">
        {ZODIAC_SIGNS.map((s) => (
          <button
            key={s.id}
            onClick={() => handleSelectSign(s.id)}
            className={`rounded-xl border p-3 text-center transition ${
              selectedSign === s.id
                ? "border-ink bg-primary/40"
                : "border-ink/15 bg-white hover:border-ink/30"
            }`}
          >
            <span className="text-2xl">{s.symbol}</span>
            <p className="mt-1 text-xs font-medium">{s.name}</p>
          </button>
        ))}
      </div>

      {horoscope && sign && (
        <div className="mt-8 space-y-6">
          <Card>
            <div className="flex items-center gap-4 mb-6">
              <span className="text-4xl">{sign.symbol}</span>
              <div>
                <h2 className="text-2xl font-bold font-serif">{horoscope.sign}</h2>
                <p className="text-sm text-ink/65">{horoscope.date}</p>
              </div>
            </div>
            <p className="text-ink-muted leading-relaxed">{horoscope.general}</p>
          </Card>

          <div className="grid gap-4 sm:grid-cols-3">
            <Card>
              <div className="flex items-center gap-2 mb-3">
                <Heart className="h-5 w-5 text-pink-400" />
                <h3 className="font-semibold">Love</h3>
              </div>
              <p className="text-sm text-ink/70">{horoscope.love}</p>
            </Card>
            <Card>
              <div className="flex items-center gap-2 mb-3">
                <Briefcase className="h-5 w-5 text-amber-400" />
                <h3 className="font-semibold">Career</h3>
              </div>
              <p className="text-sm text-ink/70">{horoscope.career}</p>
            </Card>
            <Card>
              <div className="flex items-center gap-2 mb-3">
                <Smile className="h-5 w-5 text-lavender-muted" />
                <h3 className="font-semibold">Mood</h3>
              </div>
              <p className="text-sm text-ink/70">{horoscope.mood}</p>
            </Card>
          </div>

          <div className="flex flex-wrap gap-4 text-sm text-ink/65">
            <span>Lucky number: <strong className="text-lavender-muted">{horoscope.luckyNumber}</strong></span>
            <span>Compatible with: <strong className="text-lavender-muted">{horoscope.compatibility}</strong></span>
          </div>

          <Link href={`/horoscope/${sign.id}`} className="text-sm text-lavender-muted hover:text-lavender-muted">
            Learn more about {sign.name} →
          </Link>
        </div>
      )}

      <ReadingHistoryPanel />
    </div>
  );
}
