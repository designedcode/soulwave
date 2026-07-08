"use client";

import { useEffect, useState } from "react";
import { Trash2 } from "lucide-react";
import { clearReadings, getReadings, type SavedReading } from "@/lib/reading-history";

export function ReadingHistoryPanel() {
  const [readings, setReadings] = useState<SavedReading[]>([]);

  useEffect(() => {
    setReadings(getReadings());
  }, []);

  if (readings.length === 0) return null;

  return (
    <div className="mt-8 rounded-xl border border-ink/15 bg-white/60 p-5">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-sm font-semibold text-ink">Your recent readings</h3>
        <button
          onClick={() => {
            clearReadings();
            setReadings([]);
          }}
          className="inline-flex items-center gap-1.5 text-xs text-ink/55 transition hover:text-ink"
        >
          <Trash2 className="h-3.5 w-3.5" />
          Clear
        </button>
      </div>
      <ul className="space-y-3">
        {readings.slice(0, 5).map((r) => (
          <li key={r.id} className="rounded-lg border border-ink/10 bg-cream/40 px-4 py-3">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-medium text-lavender-muted uppercase tracking-wide">{r.type}</p>
                <p className="mt-0.5 text-sm font-medium text-ink">{r.title}</p>
                <p className="mt-1 text-xs text-ink/60 line-clamp-2">{r.summary}</p>
              </div>
              <time className="shrink-0 text-xs text-ink/45">
                {new Date(r.timestamp).toLocaleDateString()}
              </time>
            </div>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-xs text-ink/45">Saved privately on your device. Never tied to an account.</p>
    </div>
  );
}
