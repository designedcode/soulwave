"use client";

import { useState } from "react";
import { PageHeader } from "@/components/PageHeader";
import { Card } from "@/components/Card";
import { Button } from "@/components/Button";
import { DisclaimerBanner } from "@/components/DisclaimerBanner";
import { ReadingLoader } from "@/components/ReadingLoader";
import { interpretDream } from "@/lib/readings";

export default function DreamsPage() {
  const [dream, setDream] = useState("");
  const [result, setResult] = useState<ReturnType<typeof interpretDream> | null>(null);
  const [loading, setLoading] = useState(false);

  const handleInterpret = () => {
    if (!dream.trim()) return;
    setLoading(true);
    setResult(null);
    setTimeout(() => {
      setResult(interpretDream(dream));
      setLoading(false);
    }, 1200);
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:py-12">
      <PageHeader
        badge="Free · No sign-up"
        title="Dream Interpretation"
        subtitle="Describe last night's dream and get a free interpretation of its symbols and meaning."
      />

      <Card>
        <label className="mb-2 block text-sm font-medium text-ink-muted">Your dream</label>
        <p className="mb-3 text-xs text-ink/55">The more detail you share (people, places, feelings), the richer the reading.</p>
        <textarea
          value={dream}
          onChange={(e) => setDream(e.target.value)}
          placeholder="I was walking through a forest when I saw a river..."
          rows={6}
          className="w-full rounded-xl border border-ink/15 bg-cream/40 px-4 py-3 text-sm text-ink-muted placeholder:text-ink-muted/60 focus:border-ink focus:outline-none focus:ring-1 focus:ring-mauve/30"
        />
        <div className="mt-6">
          <Button onClick={handleInterpret} disabled={!dream.trim() || loading}>Interpret my dream</Button>
        </div>
        <div className="mt-4"><DisclaimerBanner /></div>
      </Card>

      {loading && <ReadingLoader text="Decoding your dream…" />}

      {result && !loading && (
        <div className="mt-8 space-y-6">
          <Card>
            <h3 className="text-lg font-semibold mb-4">Your Dream Reading</h3>
            <p className="text-ink-muted leading-relaxed">{result.summary}</p>
          </Card>
          <div className="grid gap-4 sm:grid-cols-2">
            {result.symbols.map((s) => (
              <Card key={s.word}>
                <h4 className="font-semibold text-lavender-muted capitalize">{s.word}</h4>
                <p className="mt-2 text-sm text-ink/70">{s.meaning}</p>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
