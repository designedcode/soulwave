"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { PageHeader } from "@/components/PageHeader";
import { Card } from "@/components/Card";
import { Button } from "@/components/Button";
import { DisclaimerBanner } from "@/components/DisclaimerBanner";
import { shakeMagic8Ball } from "@/lib/readings";

const SPIRIT_EXPLANATIONS: Record<string, string> = {
  positive: "The spirits sense strong alignment with your question. The energy around this situation favors forward movement — trust what you already feel in your heart.",
  neutral: "The answer is still forming. The spirits suggest patience — more will be revealed when the timing is right. Sit with the uncertainty rather than forcing a decision.",
  negative: "The spirits caution against this path right now. This isn't a permanent no, but a signal to pause, reconsider, or gather more information before acting.",
};

function answerTone(answer: string): keyof typeof SPIRIT_EXPLANATIONS {
  const positive = ["certain", "yes", "likely", "good", "rely"];
  const negative = ["no", "doubtful", "don't"];
  const lower = answer.toLowerCase();
  if (positive.some((w) => lower.includes(w))) return "positive";
  if (negative.some((w) => lower.includes(w))) return "negative";
  return "neutral";
}

export default function Magic8BallPage() {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState<string | null>(null);
  const [explanation, setExplanation] = useState<string | null>(null);
  const [shaking, setShaking] = useState(false);

  const handleShake = () => {
    if (!question.trim()) return;
    setShaking(true);
    setAnswer(null);
    setExplanation(null);
    setTimeout(() => {
      setAnswer(shakeMagic8Ball(Date.now()));
      setShaking(false);
    }, 1000);
  };

  const handleAskSpirits = () => {
    if (!answer) return;
    setExplanation(SPIRIT_EXPLANATIONS[answerTone(answer)]);
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:py-12">
      <PageHeader
        badge="Free · No sign-up"
        title="Magic 8 Ball"
        subtitle="Ask a yes or no question and shake the ball for your answer."
      />

      <Card>
        <label className="mb-2 block text-sm font-medium text-ink-muted">Your question</label>
        <input
          type="text"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="Will I get the job?"
          className="w-full rounded-xl border border-ink/15 bg-cream/40 px-4 py-3 text-sm text-ink-muted placeholder:text-ink-muted/60 focus:border-ink focus:outline-none"
        />
        <div className="mt-6 text-center">
          <Button onClick={handleShake} disabled={!question.trim() || shaking}>
            {shaking ? "Shaking..." : "Shake the ball"}
          </Button>
        </div>
        <div className="mt-4"><DisclaimerBanner /></div>
      </Card>

      <div className="mt-12 flex justify-center">
        <motion.div
          animate={shaking ? { rotate: [0, -10, 10, -10, 10, 0] } : {}}
          transition={{ duration: 0.5, repeat: shaking ? Infinity : 0 }}
          className="relative flex h-48 w-48 items-center justify-center rounded-full bg-gradient-to-br from-gray-800 to-black border-4 border-gray-600 shadow-2xl sm:h-56 sm:w-56"
        >
          <div className="flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-blue-900 to-blue-950 border-2 border-blue-700 sm:h-28 sm:w-28">
            {answer ? (
              <motion.p
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center text-xs font-bold text-white px-2 sm:text-sm"
              >
                {answer}
              </motion.p>
            ) : (
              <span className="text-2xl font-bold text-blue-300">8</span>
            )}
          </div>
        </motion.div>
      </div>

      {answer && !explanation && (
        <div className="mt-8 text-center">
          <Button variant="secondary" onClick={handleAskSpirits}>Ask the spirits why</Button>
        </div>
      )}

      {explanation && (
        <Card className="mt-8">
          <h3 className="text-lg font-semibold mb-3">The spirits say…</h3>
          <p className="text-ink-muted leading-relaxed">{explanation}</p>
        </Card>
      )}
    </div>
  );
}
