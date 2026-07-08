"use client";

import { useState } from "react";
import { PageHeader } from "@/components/PageHeader";
import { Card } from "@/components/Card";
import { Button } from "@/components/Button";
import { BirthDatePicker } from "@/components/BirthDatePicker";
import { calculatePersonalDay, LIFE_PATH_MEANINGS } from "@/lib/data/numerology";

export default function PersonalDayNumberPage() {
  const [month, setMonth] = useState(6);
  const [day, setDay] = useState(15);
  const [year, setYear] = useState(1990);
  const [personalDay, setPersonalDay] = useState<number | null>(null);

  const handleCalculate = () => {
    setPersonalDay(calculatePersonalDay(month, day, year));
  };

  const info = personalDay ? LIFE_PATH_MEANINGS[personalDay] : null;

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:py-12">
      <PageHeader
        badge="Free · Updated daily"
        title="Personal Day Number"
        subtitle="Your own numerology number for today, based on your birth date."
      />

      <Card>
        <BirthDatePicker month={month} day={day} year={year} onMonthChange={setMonth} onDayChange={setDay} onYearChange={setYear} />
        <div className="mt-6">
          <Button onClick={handleCalculate}>Calculate my personal day</Button>
        </div>
      </Card>

      {personalDay && info && (
        <Card className="mt-8 text-center">
          <p className="text-sm text-lavender-muted font-medium">Your Personal Day Number</p>
          <p className="mt-2 text-6xl font-bold gradient-text">{personalDay}</p>
          <p className="mt-2 text-xl font-semibold font-serif">{info.title}</p>
          <p className="mt-4 text-ink-muted leading-relaxed max-w-md mx-auto">{info.description}</p>
        </Card>
      )}
    </div>
  );
}
