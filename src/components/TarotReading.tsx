"use client";

import { useState } from "react";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { Card } from "@/components/Card";
import { Button } from "@/components/Button";
import { PsychicCTA } from "@/components/PsychicCTA";
import { DisclaimerBanner } from "@/components/DisclaimerBanner";
import { ReadingLoader } from "@/components/ReadingLoader";
import {
  drawCards, SPREAD_INFO, TAROT_TOPICS, SPREAD_SLUGS, type TarotSpread,
} from "@/lib/data/tarot";
import { generateTarotReading } from "@/lib/readings";
import { saveReading } from "@/lib/reading-history";
import { ReadingHistoryPanel } from "@/components/ReadingHistoryPanel";
import { motion, AnimatePresence } from "framer-motion";

interface TarotReadingProps {
  initialSpread?: TarotSpread;
  hubMode?: boolean;
}

export function TarotReading({ initialSpread = "yes-no", hubMode = false }: TarotReadingProps) {
  const spread = initialSpread;
  const [topic, setTopic] = useState("");
  const [customQuestion, setCustomQuestion] = useState("");
  const [reading, setReading] = useState<string | null>(null);
  const [cards, setCards] = useState<{ name: string; meaning: string; position: string; yesNo: string; isReversed: boolean }[]>([]);
  const [drawing, setDrawing] = useState(false);
  const [drawn, setDrawn] = useState(false);
  const [shuffled, setShuffled] = useState(false);

  const spreadInfo = SPREAD_INFO[spread];
  const topics = TAROT_TOPICS[spread];
  const question = topic === "Other" ? customQuestion : topic || customQuestion;

  const handleShuffle = () => {
    setShuffled(true);
    setDrawn(false);
    setReading(null);
    setCards([]);
  };

  const handleDraw = () => {
    setDrawing(true);
    setDrawn(false);
    setReading(null);
    setTimeout(() => {
      const drawnCards = drawCards(spreadInfo.cardCount, Date.now());
      const positions = spreadInfo.positions;
      const result = drawnCards.map((card, i) => ({
        name: card.name,
        meaning: card.isReversed
          ? `${card.meaning} Reversed: energy blocked or turned inward — reflect on what needs release.`
          : card.meaning,
        position: positions[i],
        yesNo: card.isReversed
          ? card.yesNo === "yes" ? "maybe" : card.yesNo === "no" ? "maybe" : card.yesNo
          : card.yesNo,
        isReversed: card.isReversed,
      }));
      setCards(result);
      const readingText = generateTarotReading(
        result.map((c) => ({ card: c, position: c.position })),
        question,
        spread
      );
      setReading(readingText);
      saveReading({
        type: "Tarot",
        title: `${spreadInfo.title}${question ? `: ${question.slice(0, 40)}` : ""}`,
        summary: result.map((c) => c.name).join(", "),
      });
      setDrawing(false);
      setDrawn(true);
    }, 1500);
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:py-12">
      <PageHeader
        badge="Free · No sign-up"
        title="Free AI Tarot Reading"
        subtitle="Ask a question, draw your cards, and receive gentle, personalized guidance in seconds."
        backHref={hubMode ? "/" : "/tarot"}
      />

      {hubMode ? (
        <div className="mb-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {(Object.keys(SPREAD_INFO) as TarotSpread[]).map((key) => (
            <Link
              key={key}
              href={`/tarot/${SPREAD_SLUGS[key]}`}
              className="rounded-xl border border-ink/15 bg-white p-4 text-left transition hover:border-ink/40 card-glow"
            >
              <p className="text-sm font-semibold">{SPREAD_INFO[key].title}</p>
              <p className="mt-1 text-xs text-ink/65">{SPREAD_INFO[key].description}</p>
            </Link>
          ))}
        </div>
      ) : (
        <div className="mb-8 flex flex-wrap gap-2">
          {(Object.keys(SPREAD_INFO) as TarotSpread[]).map((key) => (
            <Link
              key={key}
              href={`/tarot/${SPREAD_SLUGS[key]}`}
              className={`rounded-full px-4 py-2 text-sm transition ${
                spread === key
                  ? "bg-primary text-white"
                  : "border border-ink/15 text-ink/70 hover:border-ink/30"
              }`}
            >
              {SPREAD_INFO[key].title}
            </Link>
          ))}
        </div>
      )}

      {!hubMode && (
        <>
          {topics.length > 0 && (
            <Card className="mb-6">
              <label className="mb-3 block text-sm font-medium text-ink-muted">Choose a topic</label>
              <div className="flex flex-wrap gap-2">
                {topics.map((t) => (
                  <button
                    key={t}
                    onClick={() => setTopic(t)}
                    className={`rounded-full px-3 py-1.5 text-xs transition ${
                      topic === t
                        ? "bg-primary text-white"
                        : "border border-ink/15 hover:border-ink/40"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
              {topic === "Other" && (
                <textarea
                  value={customQuestion}
                  onChange={(e) => setCustomQuestion(e.target.value)}
                  placeholder="Type your question..."
                  rows={2}
                  className="mt-4 w-full rounded-xl border border-ink/15 bg-cream/40 px-4 py-3 text-sm text-ink-muted placeholder:text-ink-muted/60 focus:border-ink focus:outline-none"
                />
              )}
            </Card>
          )}

          {spread === "daily" && (
            <p className="mb-6 text-center text-sm text-ink/65 italic">
              Take a breath and hold your intention in mind…
            </p>
          )}

          <Card>
            {!shuffled ? (
              <div className="text-center">
                <p className="mb-4 text-sm text-ink/70">Take a breath and hold your intention in mind…</p>
                <Button onClick={handleShuffle}>Shuffle the deck</Button>
              </div>
            ) : (
              <div className="text-center">
                <Button onClick={handleDraw} disabled={drawing}>
                  {drawing ? "Drawing cards..." : drawn ? "Draw again" : "Draw your cards"}
                </Button>
              </div>
            )}
            <div className="mt-4"><DisclaimerBanner /></div>
          </Card>

          <AnimatePresence>
            {drawing && <ReadingLoader text="Reading the cards…" />}
          </AnimatePresence>

          {drawn && cards.length > 0 && !drawing && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mt-8 space-y-6">
              <div className={`grid gap-4 ${cards.length === 1 ? "grid-cols-1 max-w-xs mx-auto" : "grid-cols-1 sm:grid-cols-3"}`}>
                {cards.map((card, i) => (
                  <div key={i} className={`rounded-xl border border-ink/40 bg-gradient-to-br from-primary/40 to-white p-6 text-center card-soft ${card.isReversed ? "rotate-180" : ""}`}>
                    <div className={card.isReversed ? "rotate-180" : ""}>
                      <p className="text-xs font-medium text-lavender-muted uppercase tracking-wider">{card.position}</p>
                      <p className="mt-2 text-lg font-bold font-serif">{card.name}</p>
                      {card.isReversed && <p className="mt-1 text-xs text-pink-400">Reversed</p>}
                      <p className="mt-3 text-sm text-ink/70">{card.meaning}</p>
                      {spread === "yes-no" && (
                        <p className="mt-4 text-2xl font-bold text-lavender-muted uppercase">{card.yesNo}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
              {reading && (
                <Card>
                  <h3 className="text-lg font-semibold mb-4">Your Reading</h3>
                  <div className="text-sm text-ink-muted whitespace-pre-line leading-relaxed">
                    {reading.replace(/\*\*/g, "")}
                  </div>
                </Card>
              )}
            </motion.div>
          )}
        </>
      )}

      {!hubMode && <ReadingHistoryPanel />}

      <div className="mt-12"><PsychicCTA /></div>
    </div>
  );
}
