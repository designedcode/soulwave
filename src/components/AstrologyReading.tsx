"use client";

import { useState } from "react";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { Card } from "@/components/Card";
import { Button } from "@/components/Button";
import { BirthDatePicker } from "@/components/BirthDatePicker";
import { PsychicCTA } from "@/components/PsychicCTA";
import { DisclaimerBanner } from "@/components/DisclaimerBanner";
import { ReadingLoader } from "@/components/ReadingLoader";
import { getZodiacFromDate } from "@/lib/data/zodiac";
import { generateAstrologyReading } from "@/lib/readings";

const FOCUS_OPTIONS = [
  { id: "personality", slug: "personality", label: "Personality Profile", desc: "Your core traits, strengths and challenges" },
  { id: "love", slug: "love", label: "Love & Relationships", desc: "Your heart, patterns and compatibility" },
  { id: "career", slug: "career", label: "Career & Money", desc: "Your path, work style and prosperity" },
  { id: "year", slug: "year-ahead", label: "The Year Ahead", desc: "Themes and turning points coming up" },
];

const SLUG_TO_FOCUS: Record<string, string> = Object.fromEntries(
  FOCUS_OPTIONS.map((o) => [o.slug, o.id])
);

interface AstrologyReadingProps {
  initialFocus?: string;
  hubMode?: boolean;
}

export function AstrologyReading({ initialFocus = "personality", hubMode = false }: AstrologyReadingProps) {
  const focus = initialFocus;
  const [month, setMonth] = useState(6);
  const [day, setDay] = useState(15);
  const [year, setYear] = useState(1990);
  const [time, setTime] = useState("");
  const [place, setPlace] = useState("");
  const [name, setName] = useState("");
  const [reading, setReading] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleReveal = () => {
    setLoading(true);
    setReading(null);
    setTimeout(() => {
      const sign = getZodiacFromDate(month, day);
      const result = generateAstrologyReading(sign, focus, time || undefined);
      let text = result[focus];
      if (place) text += ` Birth place (${place}) refines house placements for a more precise reading.`;
      if (name) text = `${name}, ${text.charAt(0).toLowerCase()}${text.slice(1)}`;
      setReading(text);
      setLoading(false);
    }, 1200);
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:py-12">
      <PageHeader
        badge="Free · No sign-up"
        title="Psychic Astrologer & Free Astrology Reading"
        subtitle="Enter your birth details and discover what the stars reveal about your love life, career and the year ahead."
        backHref={hubMode ? "/" : "/astrology"}
      />

      {hubMode ? (
        <div className="mb-8 grid gap-3 sm:grid-cols-2">
          {FOCUS_OPTIONS.map((opt) => (
            <Link
              key={opt.id}
              href={`/astrology/${opt.slug}`}
              className="rounded-xl border border-sandstone/50 bg-white p-4 text-left transition hover:border-mauve/40 card-glow"
            >
              <p className="text-sm font-semibold">{opt.label}</p>
              <p className="mt-1 text-xs text-taupe/80">{opt.desc}</p>
            </Link>
          ))}
        </div>
      ) : (
        <div className="mb-8 flex flex-wrap gap-2">
          {FOCUS_OPTIONS.map((opt) => (
            <Link
              key={opt.id}
              href={`/astrology/${opt.slug}`}
              className={`rounded-full px-4 py-2 text-sm transition ${
                focus === opt.id
                  ? "bg-eucalyptus text-white"
                  : "border border-sandstone/50 text-taupe/90 hover:border-mauve/30"
              }`}
            >
              {opt.label}
            </Link>
          ))}
        </div>
      )}

      {!hubMode && (
        <>
          <Card>
            <div className="mb-4">
              <label className="mb-2 block text-sm font-medium text-taupe">First name (optional)</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your first name"
                className="w-full rounded-xl border border-sandstone/50 bg-rose-quartz/40 px-4 py-3 text-sm text-taupe placeholder:text-taupe/60 focus:border-mauve focus:outline-none"
              />
            </div>
            <BirthDatePicker month={month} day={day} year={year} onMonthChange={setMonth} onDayChange={setDay} onYearChange={setYear} />
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-medium text-taupe">Birth time (optional)</label>
                <input type="time" value={time} onChange={(e) => setTime(e.target.value)} className="w-full rounded-xl border border-sandstone/50 bg-rose-quartz/40 px-4 py-3 text-sm text-taupe focus:border-mauve focus:outline-none" />
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium text-taupe">Birth place (optional)</label>
                <input type="text" value={place} onChange={(e) => setPlace(e.target.value)} placeholder="City, Country" className="w-full rounded-xl border border-sandstone/50 bg-rose-quartz/40 px-4 py-3 text-sm text-taupe placeholder:text-taupe/60 focus:border-mauve focus:outline-none" />
              </div>
            </div>
            <div className="mt-6">
              <Button onClick={handleReveal} disabled={loading}>Reveal my reading</Button>
            </div>
            <div className="mt-4"><DisclaimerBanner /></div>
          </Card>

          {loading && <ReadingLoader />}
          {reading && !loading && (
            <Card className="mt-8">
              <h3 className="text-lg font-semibold mb-4">{FOCUS_OPTIONS.find((o) => o.id === focus)?.label}</h3>
              <p className="text-taupe leading-relaxed">{reading}</p>
            </Card>
          )}
        </>
      )}

      <div className="mt-12"><PsychicCTA /></div>
    </div>
  );
}

export { SLUG_TO_FOCUS, FOCUS_OPTIONS };
