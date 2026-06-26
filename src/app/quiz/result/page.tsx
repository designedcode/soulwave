"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { Card } from "@/components/Card";
import { Button } from "@/components/Button";
import { PSYCHICS, type Psychic } from "@/lib/data/site";
import { Star } from "lucide-react";

export default function QuizResultPage() {
  const [matched, setMatched] = useState<Psychic[]>([]);

  useEffect(() => {
    const raw = sessionStorage.getItem("quiz-match");
    if (raw) {
      const { ids } = JSON.parse(raw) as { topic: string; ids: string[] };
      setMatched(PSYCHICS.filter((p) => ids.includes(p.id)));
    } else {
      setMatched(PSYCHICS.slice(0, 3));
    }
  }, []);

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:py-12">
      <PageHeader
        title="Your Psychic Match"
        subtitle="Based on your answers, these advisors are best suited to guide you."
        backHref="/find-reader"
      />

      <div className="space-y-4">
        {matched.map((psychic, i) => (
          <Card key={psychic.id} className="relative flex flex-col gap-4 sm:flex-row sm:items-center">
            {i === 0 && (
              <span className="mb-2 inline-block w-fit rounded-full bg-eucalyptus px-2 py-0.5 text-xs sm:absolute sm:-top-2 sm:left-4 sm:mb-0">Best match</span>
            )}
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-lavender/40 text-3xl">
              {psychic.avatar}
            </div>
            <div className="flex-1">
              <h4 className="font-semibold">{psychic.name}</h4>
              <div className="mt-1 flex items-center gap-1 text-sm">
                <Star className="h-4 w-4 fill-gold text-gold" />
                <span>{psychic.rating}</span>
                <span className="text-taupe/70">· {psychic.specialty}</span>
              </div>
              <p className="mt-2 text-sm text-taupe/90">{psychic.description}</p>
            </div>
            <Button className="shrink-0 w-full sm:w-auto">Connect now</Button>
          </Card>
        ))}
      </div>

      <div className="mt-8 text-center">
        <Link href="/find-reader"><Button variant="secondary">Browse all advisors</Button></Link>
      </div>
    </div>
  );
}
