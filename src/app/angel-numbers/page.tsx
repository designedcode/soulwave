"use client";

import { useState } from "react";
import { PageHeader } from "@/components/PageHeader";
import { Card } from "@/components/Card";
import { Button } from "@/components/Button";
import { BirthDatePicker } from "@/components/BirthDatePicker";
import { findAngelNumber } from "@/lib/data/angel-numbers";
import { calculateLifePath } from "@/lib/data/numerology";

export default function AngelNumbersPage() {
  const [mode, setMode] = useState<"number" | "birth">("number");
  const [input, setInput] = useState("");
  const [month, setMonth] = useState(6);
  const [day, setDay] = useState(15);
  const [year, setYear] = useState(1990);
  const [result, setResult] = useState<ReturnType<typeof findAngelNumber>>(null);

  const handleLookup = () => {
    if (mode === "number" && input.trim()) {
      setResult(findAngelNumber(input.trim()));
    } else if (mode === "birth") {
      const lifePath = calculateLifePath(month, day, year);
      const num = String(lifePath).repeat(lifePath < 10 ? 3 : 1);
      setResult(findAngelNumber(num) ?? {
        number: num,
        title: "Birth Date Angel Number",
        meaning: `Your birth date resonates with angel number ${num}, connecting you to your soul's purpose.`,
        guidance: "Trust the path your birth numbers reveal — you are guided from the moment you arrived.",
      });
    }
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:py-12">
      <PageHeader
        badge="Free · No sign-up"
        title="Angel Number Meanings"
        subtitle="Look up your angel number and discover the message behind the numbers you keep noticing."
      />

      <div className="mb-6 flex rounded-xl border border-ink/15 p-1">
        {(["number", "birth"] as const).map((m) => (
          <button
            key={m}
            onClick={() => setMode(m)}
            className={`flex-1 rounded-lg py-2 text-sm transition ${
              mode === m ? "bg-primary text-white" : "text-ink/70 hover:text-ink-muted"
            }`}
          >
            {m === "number" ? "A number I keep seeing" : "My birth date"}
          </button>
        ))}
      </div>

      <Card>
        {mode === "number" ? (
          <>
            <label className="mb-2 block text-sm font-medium text-ink-muted">Enter your angel number</label>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="111, 222, 444, 1111..."
              className="w-full rounded-xl border border-ink/15 bg-cream/40 px-4 py-3 text-sm text-ink-muted placeholder:text-ink-muted/60 focus:border-ink focus:outline-none"
            />
            <div className="mt-4 flex flex-wrap gap-2">
              {["000", "111", "222", "333", "444", "555", "666", "777"].map((n) => (
                <button
                  key={n}
                  onClick={() => setInput(n)}
                  className="rounded-full border border-ink/15 px-3 py-1 text-xs hover:border-ink/40"
                >
                  {n}
                </button>
              ))}
            </div>
          </>
        ) : (
          <BirthDatePicker month={month} day={day} year={year} onMonthChange={setMonth} onDayChange={setDay} onYearChange={setYear} />
        )}
        <div className="mt-6">
          <Button onClick={handleLookup} disabled={mode === "number" && !input.trim()}>Reveal the meaning</Button>
        </div>
      </Card>

      {result && (
        <Card className="mt-8 text-center">
          <p className="text-5xl font-bold gradient-text">{result.number}</p>
          <h3 className="mt-4 text-xl font-semibold font-serif">{result.title}</h3>
          <p className="mt-4 text-ink-muted leading-relaxed">{result.meaning}</p>
          <div className="mt-6 rounded-xl bg-primary/30 p-4">
            <p className="text-sm font-medium text-lavender-muted">Guidance</p>
            <p className="mt-2 text-sm text-ink/70">{result.guidance}</p>
          </div>
        </Card>
      )}
    </div>
  );
}
