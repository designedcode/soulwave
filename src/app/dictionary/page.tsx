"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { Card } from "@/components/Card";
import { Button } from "@/components/Button";
import {
  DICTIONARY_LETTERS,
  DICTIONARY_TERMS,
  DICTIONARY_TOPICS,
  type DictionaryTerm,
} from "@/lib/data/dictionary";

function TermCard({ term }: { term: DictionaryTerm }) {
  return (
    <div id={term.term.toLowerCase().replace(/[^a-z0-9]+/g, "-")} className="scroll-mt-24">
      <h3 className="font-serif text-lg text-ink">{term.term}</h3>
      <p className="mt-1 text-xs font-medium text-lavender-muted">{term.topic}</p>
      <p className="mt-2 text-sm text-ink/70 leading-relaxed">
        {term.definition}
        {term.link && (
          <>
            {" "}
            <Link href={term.link.href} className="font-medium text-ink underline hover:text-lavender-muted">
              {term.link.text}
            </Link>
            .
          </>
        )}
      </p>
    </div>
  );
}

export default function DictionaryPage() {
  const [query, setQuery] = useState("");
  const [topic, setTopic] = useState<string | null>(null);
  const [activeLetter, setActiveLetter] = useState<string | null>(null);

  const filtered = useMemo(() => {
    let terms = DICTIONARY_TERMS;
    if (topic) terms = terms.filter((t) => t.topic === topic);
    if (activeLetter) terms = terms.filter((t) => t.letter === activeLetter);
    if (query.trim()) {
      const q = query.toLowerCase();
      terms = terms.filter(
        (t) =>
          t.term.toLowerCase().includes(q) ||
          t.definition.toLowerCase().includes(q) ||
          t.topic.toLowerCase().includes(q)
      );
    }
    return terms;
  }, [query, topic, activeLetter]);

  const grouped = useMemo(() => {
    const map = new Map<string, DictionaryTerm[]>();
    for (const term of filtered) {
      const list = map.get(term.letter) ?? [];
      list.push(term);
      map.set(term.letter, list);
    }
    return [...map.entries()].sort(([a], [b]) => a.localeCompare(b));
  }, [filtered]);

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:py-12">
      <PageHeader
        title="Spiritual Dictionary"
        subtitle="A free spiritual dictionary with clear, friendly meanings for the tarot, astrology, numerology, dream and psychic terms you'll meet on your journey."
      />

      <p className="mb-8 text-sm text-ink/65">
        {DICTIONARY_TERMS.length} terms · {DICTIONARY_TOPICS.length} topics
      </p>

      <div className="mb-8 flex flex-col gap-4 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/40" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search terms..."
            className="w-full rounded-xl border border-ink/15 bg-white py-3 pl-10 pr-4 text-sm text-ink placeholder:text-ink/45 focus:border-ink focus:outline-none"
          />
        </div>
        <select
          value={topic ?? ""}
          onChange={(e) => setTopic(e.target.value || null)}
          className="rounded-xl border border-ink/15 bg-white px-4 py-3 text-sm text-ink focus:border-ink focus:outline-none"
        >
          <option value="">All topics</option>
          {DICTIONARY_TOPICS.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </div>

      <div className="mb-10 flex flex-wrap gap-1.5">
        <button
          onClick={() => setActiveLetter(null)}
          className={`rounded-lg px-2.5 py-1 text-xs font-medium transition ${
            activeLetter === null ? "bg-primary text-white" : "border border-ink/15 text-ink/65 hover:border-ink/30"
          }`}
        >
          All
        </button>
        {DICTIONARY_LETTERS.map((letter) => {
          const hasTerms = DICTIONARY_TERMS.some((t) => t.letter === letter);
          if (!hasTerms) return null;
          return (
            <button
              key={letter}
              onClick={() => setActiveLetter(letter === activeLetter ? null : letter)}
              className={`rounded-lg px-2.5 py-1 text-xs font-medium transition ${
                activeLetter === letter
                  ? "bg-primary text-white"
                  : "border border-ink/15 text-ink/65 hover:border-ink/30"
              }`}
            >
              {letter}
            </button>
          );
        })}
      </div>

      {grouped.length === 0 ? (
        <Card>
          <p className="text-center text-sm text-ink/65">No terms match your search. Try a different word or topic.</p>
        </Card>
      ) : (
        <div className="space-y-10">
          {grouped.map(([letter, terms]) => (
            <section key={letter}>
              <h2 className="mb-5 font-serif text-2xl text-ink">{letter}</h2>
              <div className="grid gap-6 sm:grid-cols-2">
                {terms.map((term) => (
                  <Card key={term.term} className="!p-5">
                    <TermCard term={term} />
                  </Card>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}

      <Card tint="lavender" className="mt-12 text-center">
        <h2 className="font-serif text-xl text-ink">From the Page to a Real Reading</h2>
        <p className="mx-auto mt-3 max-w-lg text-sm text-ink/70">
          Words can only take you so far. When you&apos;re ready to go deeper, get matched with a trusted psychic
          advisor for a personal, one-on-one reading.
        </p>
        <Link href="/find-reader" className="mt-6 inline-block">
          <Button>Talk to a Psychic</Button>
        </Link>
      </Card>
    </div>
  );
}
