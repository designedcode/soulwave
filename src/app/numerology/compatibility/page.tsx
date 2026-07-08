"use client";

import { useState } from "react";
import { PageHeader } from "@/components/PageHeader";
import { Card } from "@/components/Card";
import { Button } from "@/components/Button";
import { BirthDatePicker } from "@/components/BirthDatePicker";
import { calculateLifePath, getNumerologyCompatibility, LIFE_PATH_MEANINGS } from "@/lib/data/numerology";

export default function NumerologyCompatibilityPage() {
  const [m1, setM1] = useState(6); const [d1, setD1] = useState(15); const [y1, setY1] = useState(1990);
  const [m2, setM2] = useState(3); const [d2, setD2] = useState(20); const [y2, setY2] = useState(1992);
  const [result, setResult] = useState<{ n1: number; n2: number; compat: ReturnType<typeof getNumerologyCompatibility> } | null>(null);

  const handleReveal = () => {
    const n1 = calculateLifePath(m1, d1, y1);
    const n2 = calculateLifePath(m2, d2, y2);
    setResult({ n1, n2, compat: getNumerologyCompatibility(n1, n2) });
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:py-12">
      <PageHeader
        title="Numerology Compatibility"
        subtitle="Compare two Life Path numbers to reveal natural harmony and growth areas."
        backHref="/numerology"
      />

      <div className="grid gap-6 sm:grid-cols-2">
        <Card>
          <h3 className="text-sm font-semibold text-lavender-muted mb-4">Person 1</h3>
          <BirthDatePicker month={m1} day={d1} year={y1} onMonthChange={setM1} onDayChange={setD1} onYearChange={setY1} label="" />
        </Card>
        <Card>
          <h3 className="text-sm font-semibold text-pink-400 mb-4">Person 2</h3>
          <BirthDatePicker month={m2} day={d2} year={y2} onMonthChange={setM2} onDayChange={setD2} onYearChange={setY2} label="" />
        </Card>
      </div>

      <div className="mt-6 text-center">
        <Button onClick={handleReveal}>Compare numbers</Button>
      </div>

      {result && (
        <Card className="mt-8 text-center">
          <div className="flex items-center justify-center gap-6 mb-6">
            <div>
              <p className="text-4xl font-bold text-lavender-muted">{result.n1}</p>
              <p className="text-xs text-ink/65 mt-1">{LIFE_PATH_MEANINGS[result.n1]?.title}</p>
            </div>
            <span className="text-2xl text-pink-400">♥</span>
            <div>
              <p className="text-4xl font-bold text-lavender-muted">{result.n2}</p>
              <p className="text-xs text-ink/65 mt-1">{LIFE_PATH_MEANINGS[result.n2]?.title}</p>
            </div>
          </div>
          <p className="text-3xl font-bold gradient-text">{result.compat.score}%</p>
          <p className="mt-4 text-ink-muted leading-relaxed">{result.compat.description}</p>
        </Card>
      )}
    </div>
  );
}
