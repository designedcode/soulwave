"use client";

import { useState } from "react";
import { PageHeader } from "@/components/PageHeader";
import { Card } from "@/components/Card";
import { Button } from "@/components/Button";
import { BirthDatePicker } from "@/components/BirthDatePicker";
import { generateMysticReading } from "@/lib/readings";

export default function FullMysticReadingPage() {
  const [name, setName] = useState("");
  const [month, setMonth] = useState(6);
  const [day, setDay] = useState(15);
  const [year, setYear] = useState(1990);
  const [reading, setReading] = useState<ReturnType<typeof generateMysticReading> | null>(null);

  const handleReveal = () => {
    setReading(generateMysticReading(name, month, day, year));
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:py-12">
      <PageHeader
        badge="Free · No sign-up"
        title="Full Mystic Reading"
        subtitle="A holistic reading from your name and birth date — numerology, astrology and soul guidance combined."
      />

      <Card>
        <div className="mb-4">
          <label className="mb-2 block text-sm font-medium text-taupe">Your name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            className="w-full rounded-xl border border-sandstone/50 bg-rose-quartz/40 px-4 py-3 text-sm text-taupe placeholder:text-taupe/60 focus:border-mauve focus:outline-none"
          />
        </div>
        <BirthDatePicker month={month} day={day} year={year} onMonthChange={setMonth} onDayChange={setDay} onYearChange={setYear} />
        <div className="mt-6">
          <Button onClick={handleReveal}>Reveal my mystic reading</Button>
        </div>
      </Card>

      {reading && (
        <div className="mt-8 space-y-6">
          {[
            { title: "Greeting", text: reading.greeting },
            { title: "Life Path", text: reading.lifePath },
            { title: "Zodiac Energy", text: reading.zodiac },
            { title: "Love & Heart", text: reading.love },
            { title: "Soul Purpose", text: reading.purpose },
          ].map((section) => (
            <Card key={section.title}>
              <h3 className="text-sm font-semibold text-mauve mb-3">{section.title}</h3>
              <p className="text-taupe leading-relaxed">{section.text}</p>
            </Card>
          ))}
          <Card className="text-center bg-lavender/30 border-mauve/30">
            <p className="font-display text-lg italic text-mauve">{reading.affirmation}</p>
          </Card>
        </div>
      )}
    </div>
  );
}
