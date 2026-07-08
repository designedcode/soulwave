"use client";

import { useState } from "react";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { Card } from "@/components/Card";
import { Button } from "@/components/Button";
import { PSYCHICS, matchPsychic } from "@/lib/data/site";
import { Star } from "lucide-react";

export default function FindReaderPage() {
  const [topic, setTopic] = useState("");
  const [matched, setMatched] = useState<typeof PSYCHICS | null>(null);

  const handleMatch = () => {
    setMatched(topic.trim() ? matchPsychic(topic) : PSYCHICS);
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:py-12">
      <PageHeader
        badge="Free matching"
        title="Find Your Psychic"
        subtitle="Tell us what's on your mind and we'll match you with the right psychic advisor."
      />

      <Card className="mb-8 text-center">
        <p className="text-ink/70 mb-6">Take our 60-second quiz for a personalized match, or browse advisors below.</p>
        <Link href="/quiz"><Button>Find my psychic — take the quiz</Button></Link>
        <p className="mt-4 text-xs text-ink/55">
          Or <Link href="/tarot" className="text-lavender-muted hover:underline">get a free AI tarot reading</Link>
        </p>
      </Card>

      <Card>
        <label className="mb-2 block text-sm font-medium text-ink-muted">What guidance are you seeking?</label>
        <textarea
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          placeholder="I'm going through a breakup and need clarity about love..."
          rows={4}
          className="w-full rounded-xl border border-ink/15 bg-cream/40 px-4 py-3 text-sm text-ink-muted placeholder:text-ink-muted/60 focus:border-ink focus:outline-none"
        />
        <div className="mt-4 flex flex-wrap gap-2">
          {["Love", "Career", "Tarot", "Dreams", "Life transitions"].map((tag) => (
            <button
              key={tag}
              onClick={() => setTopic(tag)}
              className="rounded-full border border-ink/15 px-3 py-1 text-xs hover:border-ink/40 transition"
            >
              {tag}
            </button>
          ))}
        </div>
        <div className="mt-6">
          <Button onClick={handleMatch}>Find my match</Button>
        </div>
      </Card>

      {matched && (
        <div className="mt-8 space-y-4">
          <h3 className="text-lg font-semibold">Your recommended advisors</h3>
          {matched.map((psychic) => (
            <Card key={psychic.id} className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-primary/40 text-3xl">
                {psychic.avatar}
              </div>
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h4 className="font-semibold">{psychic.name}</h4>
                  <span className="text-xs text-lavender-muted">{psychic.specialty}</span>
                </div>
                <div className="mt-1 flex items-center gap-1 text-sm">
                  <Star className="h-4 w-4 fill-amber text-amber" />
                  <span>{psychic.rating}</span>
                  <span className="text-ink/55">({psychic.reviews.toLocaleString()} reviews)</span>
                  <span className="text-ink/55">· {psychic.experience}</span>
                </div>
                <p className="mt-2 text-sm text-ink/70">{psychic.description}</p>
                <div className="mt-2 flex flex-wrap gap-1">
                  {psychic.tags.map((tag) => (
                    <span key={tag} className="rounded-full bg-white/5 px-2 py-0.5 text-xs">{tag}</span>
                  ))}
                </div>
              </div>
              <Button className="shrink-0 w-full sm:w-auto">Connect now</Button>
            </Card>
          ))}
        </div>
      )}

      {!matched && (
        <div className="mt-12">
          <h3 className="text-lg font-semibold mb-4">Browse by specialty</h3>
          <div className="mb-6 flex flex-wrap gap-2">
            {["Love", "Tarot", "Astrology", "Mediums", "Career", "Dream Interpreters"].map((s) => (
              <button
                key={s}
                onClick={() => { setTopic(s); setMatched(matchPsychic(s)); }}
                className="rounded-full border border-ink/15 px-4 py-2 text-sm hover:border-ink/40"
              >
                {s}
              </button>
            ))}
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {PSYCHICS.map((psychic) => (
              <Card key={psychic.id}>
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{psychic.avatar}</span>
                  <div>
                    <h4 className="font-semibold">{psychic.name}</h4>
                    <p className="text-xs text-ink/65">{psychic.specialty}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
