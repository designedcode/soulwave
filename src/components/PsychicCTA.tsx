import Link from "next/link";
import { Button } from "./Button";

export function PsychicCTA() {
  return (
    <div className="card-pop tint-lavender p-6 text-center sm:p-8">
      <h3 className="font-serif text-xl text-ink sm:text-2xl">
        Talk to a live, trusted psychic advisor
      </h3>
      <p className="mt-3 text-sm text-ink/70 sm:text-base">
        Connect one-on-one with a real psychic reader for guidance on love, career and life&apos;s bigger questions.
      </p>
      <Link href="/find-reader" className="mt-6 inline-block">
        <Button>Talk to a Psychic</Button>
      </Link>
    </div>
  );
}
