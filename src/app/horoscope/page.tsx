"use client";

import { useState } from "react";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { Card } from "@/components/Card";
import { ZODIAC_SIGNS } from "@/lib/data/zodiac";
import { getDailyHoroscope } from "@/lib/readings";
import { Heart, Briefcase, Smile } from "lucide-react";

export default function HoroscopePage() {
  const [selectedSign, setSelectedSign] = useState<string | null>(null);
  const sign = selectedSign ? ZODIAC_SIGNS.find((s) => s.id === selectedSign) : null;
  const horoscope = sign ? getDailyHoroscope(sign) : null;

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
            onClick={() => setSelectedSign(s.id)}
            className={`rounded-xl border p-3 text-center transition ${
              selectedSign === s.id
                ? "border-mauve bg-lavender/40"
                : "border-sandstone/50 bg-white hover:border-mauve/30"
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
                <h2 className="text-2xl font-bold font-display">{horoscope.sign}</h2>
                <p className="text-sm text-taupe/80">{horoscope.date}</p>
              </div>
            </div>
            <p className="text-taupe leading-relaxed">{horoscope.general}</p>
          </Card>

          <div className="grid gap-4 sm:grid-cols-3">
            <Card>
              <div className="flex items-center gap-2 mb-3">
                <Heart className="h-5 w-5 text-pink-400" />
                <h3 className="font-semibold">Love</h3>
              </div>
              <p className="text-sm text-taupe/90">{horoscope.love}</p>
            </Card>
            <Card>
              <div className="flex items-center gap-2 mb-3">
                <Briefcase className="h-5 w-5 text-amber-400" />
                <h3 className="font-semibold">Career</h3>
              </div>
              <p className="text-sm text-taupe/90">{horoscope.career}</p>
            </Card>
            <Card>
              <div className="flex items-center gap-2 mb-3">
                <Smile className="h-5 w-5 text-mauve" />
                <h3 className="font-semibold">Mood</h3>
              </div>
              <p className="text-sm text-taupe/90">{horoscope.mood}</p>
            </Card>
          </div>

          <div className="flex flex-wrap gap-4 text-sm text-taupe/80">
            <span>Lucky number: <strong className="text-mauve">{horoscope.luckyNumber}</strong></span>
            <span>Compatible with: <strong className="text-mauve">{horoscope.compatibility}</strong></span>
          </div>

          <Link href={`/horoscope/${sign.id}`} className="text-sm text-mauve hover:text-mauve">
            Learn more about {sign.name} →
          </Link>
        </div>
      )}
    </div>
  );
}
