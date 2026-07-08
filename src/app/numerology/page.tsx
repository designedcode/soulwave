"use client";

import { useState } from "react";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { Card } from "@/components/Card";
import { Button } from "@/components/Button";
import { BirthDatePicker } from "@/components/BirthDatePicker";
import { PsychicCTA } from "@/components/PsychicCTA";
import {
  calculateLifePath, calculateExpression, calculateSoulUrge, calculatePersonality, LIFE_PATH_MEANINGS,
} from "@/lib/data/numerology";

export default function NumerologyPage() {
  const [name, setName] = useState("");
  const [month, setMonth] = useState(6);
  const [day, setDay] = useState(15);
  const [year, setYear] = useState(1990);
  const [result, setResult] = useState<{
    lifePath: number; expression: number; soulUrge: number; personality: number;
  } | null>(null);

  const handleReveal = () => {
    setResult({
      lifePath: calculateLifePath(month, day, year),
      expression: name ? calculateExpression(name) : 0,
      soulUrge: name ? calculateSoulUrge(name) : 0,
      personality: name ? calculatePersonality(name) : 0,
    });
  };

  const lifePathInfo = result ? LIFE_PATH_MEANINGS[result.lifePath] : null;

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:py-12">
      <PageHeader
        badge="Free · No sign-up"
        title="Free Numerology Reading: Life Path Number"
        subtitle="Enter your name and birth date to discover your Life Path, Expression, Soul Urge and Personality numbers."
      />

      <Card>
        <div className="mb-4">
          <label className="mb-2 block text-sm font-medium text-ink-muted">Full name (as given at birth)</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            className="w-full rounded-xl border border-ink/15 bg-cream/40 px-4 py-3 text-sm text-ink-muted placeholder:text-ink-muted/60 focus:border-ink focus:outline-none"
          />
          <p className="mt-1 text-xs text-ink/55">Add your name to unlock Expression, Soul Urge and Personality numbers.</p>
        </div>
        <BirthDatePicker month={month} day={day} year={year} onMonthChange={setMonth} onDayChange={setDay} onYearChange={setYear} />
        <div className="mt-6 flex flex-wrap gap-3">
          <Button onClick={handleReveal}>Reveal my reading</Button>
          <Link href="/numerology/compatibility"><Button variant="secondary">Check numerology compatibility</Button></Link>
        </div>
      </Card>

      {result && lifePathInfo && (
        <div className="mt-8 space-y-6">
          <Card className="text-center">
            <p className="text-sm text-lavender-muted font-medium">Life Path Number</p>
            <p className="mt-2 text-6xl font-bold gradient-text">{result.lifePath}</p>
            <p className="mt-2 text-xl font-semibold font-serif">{lifePathInfo.title}</p>
            <p className="mt-4 text-ink-muted leading-relaxed">{lifePathInfo.description}</p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 text-left text-sm">
              <div>
                <h4 className="font-semibold text-lavender-muted mb-2">Strengths</h4>
                <ul className="space-y-1 text-ink/70">
                  {lifePathInfo.strengths.map((s) => <li key={s}>• {s}</li>)}
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-lavender-muted mb-2">Challenges</h4>
                <ul className="space-y-1 text-ink/70">
                  {lifePathInfo.challenges.map((c) => <li key={c}>• {c}</li>)}
                </ul>
              </div>
            </div>
          </Card>

          {name && (
            <div className="grid gap-4 sm:grid-cols-3">
              {[
                { label: "Expression", num: result.expression },
                { label: "Soul Urge", num: result.soulUrge },
                { label: "Personality", num: result.personality },
              ].map(({ label, num }) => (
                <Card key={label} className="text-center">
                  <p className="text-xs text-ink/65">{label}</p>
                  <p className="mt-1 text-3xl font-bold text-lavender-muted">{num}</p>
                  {LIFE_PATH_MEANINGS[num] && (
                    <p className="mt-2 text-sm text-ink/70">{LIFE_PATH_MEANINGS[num].title}</p>
                  )}
                </Card>
              ))}
            </div>
          )}
        </div>
      )}

      <div className="mt-12"><PsychicCTA /></div>
    </div>
  );
}
