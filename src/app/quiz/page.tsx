"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { PageHeader } from "@/components/PageHeader";
import { Card } from "@/components/Card";
import { matchPsychic } from "@/lib/data/site";

const STEPS = [
  {
    question: "What's on your mind?",
    options: ["Love & relationships", "Career & money", "Grief or loss", "Life direction", "Something else"],
  },
  {
    question: "Preferred reading type?",
    options: ["Tarot", "Astrology", "Medium / spirit", "Numerology", "No preference"],
  },
  {
    question: "Advisor style?",
    options: ["Warm & nurturing", "Direct & honest", "Mystical & intuitive", "Practical & grounded"],
  },
  {
    question: "How would you like to connect?",
    options: ["Live chat", "Phone call", "Video call", "Any method"],
  },
];

export default function QuizPage() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);

  const current = STEPS[step];
  const progress = ((step + 1) / STEPS.length) * 100;

  const select = (option: string) => {
    const next = [...answers, option];
    setAnswers(next);
    if (step < STEPS.length - 1) {
      setStep(step + 1);
    } else {
      const topic = next.join(" ");
      const matched = matchPsychic(topic);
      sessionStorage.setItem("quiz-match", JSON.stringify({ topic, ids: matched.map((p) => p.id) }));
      router.push("/quiz/result");
    }
  };

  return (
    <div className="mx-auto max-w-lg px-4 py-8 sm:py-12">
      <PageHeader title="Find Your Psychic" subtitle="Answer a few questions — takes about 60 seconds." backHref="/find-reader" />

      <div className="mb-6 h-1.5 rounded-full bg-white/10">
        <div className="h-full rounded-full bg-eucalyptus transition-all" style={{ width: `${progress}%` }} />
      </div>

      <Card>
        <p className="text-sm text-taupe/80 mb-2">Question {step + 1} of {STEPS.length}</p>
        <h2 className="text-xl font-semibold mb-6">{current.question}</h2>
        <div className="space-y-3">
          {current.options.map((opt) => (
            <button
              key={opt}
              onClick={() => select(opt)}
              className="w-full rounded-xl border border-sandstone/50 px-4 py-3 text-left text-sm transition hover:border-mauve/40 hover:bg-lavender/15"
            >
              {opt}
            </button>
          ))}
        </div>
      </Card>
    </div>
  );
}
