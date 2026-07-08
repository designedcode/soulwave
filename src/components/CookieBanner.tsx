"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getCookieConsent, setCookieConsent } from "@/lib/reading-history";

export function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(getCookieConsent() === null);
  }, []);

  if (!visible) return null;

  const handleChoice = (choice: "accepted" | "declined") => {
    setCookieConsent(choice);
    setVisible(false);
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 border-t border-ink/15 bg-cream/95 p-4 shadow-[0_-4px_24px_rgba(33,29,59,0.08)] backdrop-blur-sm">
      <div className="mx-auto flex max-w-4xl flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-ink/75 leading-relaxed">
          We use cookies for analytics and to improve your experience. See our{" "}
          <Link href="/cookies" className="font-medium text-ink underline hover:text-lavender-muted">
            Cookie Policy
          </Link>
          .
        </p>
        <div className="flex shrink-0 gap-3">
          <button
            onClick={() => handleChoice("declined")}
            className="rounded-full border border-ink/20 px-5 py-2 text-sm font-medium text-ink/70 transition hover:border-ink/40"
          >
            Decline
          </button>
          <button
            onClick={() => handleChoice("accepted")}
            className="btn-pill text-sm !py-2 !px-5"
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  );
}
