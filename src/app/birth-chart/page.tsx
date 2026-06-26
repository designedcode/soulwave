"use client";

import { useState } from "react";
import { PageHeader } from "@/components/PageHeader";
import { Card } from "@/components/Card";
import { Button } from "@/components/Button";
import { BirthDatePicker } from "@/components/BirthDatePicker";
import { PsychicCTA } from "@/components/PsychicCTA";
import { generateBirthChart } from "@/lib/readings";

export default function BirthChartPage() {
  const [month, setMonth] = useState(6);
  const [day, setDay] = useState(15);
  const [year, setYear] = useState(1990);
  const [time, setTime] = useState("");
  const [location, setLocation] = useState("");
  const [chart, setChart] = useState<ReturnType<typeof generateBirthChart> | null>(null);

  const handleCalculate = () => {
    setChart(generateBirthChart(month, day, year, time || undefined, location || undefined));
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:py-12">
      <PageHeader
        badge="Free · No sign-up"
        title="Birth Chart Calculator"
        subtitle="Calculate your natal chart and discover your planetary placements."
      />

      <Card>
        <BirthDatePicker month={month} day={day} year={year} onMonthChange={setMonth} onDayChange={setDay} onYearChange={setYear} />
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-medium text-taupe">Birth time (optional)</label>
            <input type="time" value={time} onChange={(e) => setTime(e.target.value)} className="w-full rounded-xl border border-sandstone/50 bg-rose-quartz/40 px-4 py-3 text-sm text-taupe focus:border-mauve focus:outline-none" />
          </div>
          <div>
            <label className="mb-2 block text-sm font-medium text-taupe">Birth location (optional)</label>
            <input type="text" value={location} onChange={(e) => setLocation(e.target.value)} placeholder="City, Country" className="w-full rounded-xl border border-sandstone/50 bg-rose-quartz/40 px-4 py-3 text-sm text-taupe placeholder:text-taupe/60 focus:border-mauve focus:outline-none" />
          </div>
        </div>
        <div className="mt-6">
          <Button onClick={handleCalculate}>Calculate my chart</Button>
        </div>
      </Card>

      {chart && (
        <div className="mt-8 space-y-6">
          <Card>
            <h3 className="text-lg font-semibold mb-2">Your Natal Chart</h3>
            <p className="text-sm text-taupe/80 mb-4">
              Born {chart.birthDate} at {chart.birthTime} · {chart.location}
            </p>
            <p className="text-taupe leading-relaxed mb-6">{chart.summary}</p>
            <p className="text-sm"><strong className="text-mauve">Rising Sign:</strong> {chart.rising}</p>
          </Card>

          <Card>
            <h3 className="text-lg font-semibold mb-4">Planetary Placements</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-sandstone/50 text-left text-taupe/80">
                    <th className="pb-3 pr-4">Planet</th>
                    <th className="pb-3 pr-4">Sign</th>
                    <th className="pb-3 pr-4">House</th>
                    <th className="pb-3">Degree</th>
                  </tr>
                </thead>
                <tbody>
                  {chart.placements.map((p) => (
                    <tr key={p.planet} className="border-b border-sandstone/30">
                      <td className="py-3 pr-4 font-medium">{p.planet}</td>
                      <td className="py-3 pr-4 text-mauve">{p.sign}</td>
                      <td className="py-3 pr-4">{p.house}</td>
                      <td className="py-3">{p.degree}°</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </div>
      )}

      <div className="mt-12"><PsychicCTA /></div>
    </div>
  );
}
