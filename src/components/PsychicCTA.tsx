import Link from "next/link";
import { Button } from "./Button";

export function PsychicCTA() {
  return (
    <div className="rounded-2xl border border-mauve/30 bg-gradient-to-br from-lavender/30 via-rose-quartz/40 to-blush/30 p-6 sm:p-8 text-center card-soft">
      <p className="font-script text-2xl text-gold sm:text-3xl">Connect with a trusted guide</p>
      <h3 className="mt-3 font-display text-xl font-semibold text-mauve sm:text-2xl">
        Talk to a live, trusted healer
      </h3>
      <p className="mt-3 text-sm text-taupe/90 sm:text-base">
        One-on-one guidance on love, career, and life&apos;s deeper questions — with warmth and wisdom.
      </p>
      <Link href="/find-reader" className="mt-6 inline-block">
        <Button>Find a healer</Button>
      </Link>
    </div>
  );
}
