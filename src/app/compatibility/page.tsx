"use client";

import { useState } from "react";
import { PageHeader } from "@/components/PageHeader";
import { Card } from "@/components/Card";
import { Button } from "@/components/Button";
import { BirthDatePicker } from "@/components/BirthDatePicker";
import { getZodiacFromDate } from "@/lib/data/zodiac";
import { getCompatibilityReading } from "@/lib/readings";

export default function CompatibilityPage() {
  const [m1, setM1] = useState(6); const [d1, setD1] = useState(15); const [y1, setY1] = useState(1990);
  const [m2, setM2] = useState(3); const [d2, setD2] = useState(20); const [y2, setY2] = useState(1992);
  const [result, setResult] = useState<ReturnType<typeof getCompatibilityReading> | null>(null);

  const handleReveal = () => {
    const sign1 = getZodiacFromDate(m1, d1);
    const sign2 = getZodiacFromDate(m2, d2);
    setResult(getCompatibilityReading(sign1, sign2));
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:py-12">
      <PageHeader
        badge="Free · No sign-up"
        title="Free Zodiac Compatibility: Love Match"
        subtitle="Enter both birth dates to see how your zodiac signs connect in love and life."
      />

      <div className="grid gap-6 sm:grid-cols-2">
        <Card>
          <h3 className="text-sm font-semibold text-lavender-muted mb-4">You</h3>
          <BirthDatePicker month={m1} day={d1} year={y1} onMonthChange={setM1} onDayChange={setD1} onYearChange={setY1} label="" />
        </Card>
        <Card>
          <h3 className="text-sm font-semibold text-pink-400 mb-4">Partner</h3>
          <BirthDatePicker month={m2} day={d2} year={y2} onMonthChange={setM2} onDayChange={setD2} onYearChange={setY2} label="" />
        </Card>
      </div>

      <div className="mt-6 text-center">
        <Button onClick={handleReveal}>Reveal our match</Button>
      </div>

      {result && (
        <div className="mt-8 space-y-6">
          <Card className="text-center">
            <div className="flex items-center justify-center gap-4 mb-4">
              <span className="text-2xl font-bold">{result.sign1}</span>
              <span className="text-3xl text-pink-400">♥</span>
              <span className="text-2xl font-bold">{result.sign2}</span>
            </div>
            <div className="relative mx-auto h-4 w-full max-w-xs rounded-full bg-white/10">
              <div
                className="absolute left-0 top-0 h-full rounded-full bg-gradient-to-r from-eucalyptus to-blush transition-all"
                style={{ width: `${result.score}%` }}
              />
            </div>
            <p className="mt-3 text-3xl font-bold gradient-text">{result.score}%</p>
            <p className="mt-1 text-sm text-ink/65">Compatibility Score</p>
          </Card>

          <Card>
            <p className="text-ink-muted leading-relaxed mb-6">{result.overview}</p>
            <div className="space-y-4 text-sm">
              <div><strong className="text-pink-400">Love:</strong> <span className="text-ink/70">{result.love}</span></div>
              <div><strong className="text-lavender-muted">Communication:</strong> <span className="text-ink/70">{result.communication}</span></div>
              <div><strong className="text-amber-400">Long-term:</strong> <span className="text-ink/70">{result.longTerm}</span></div>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
