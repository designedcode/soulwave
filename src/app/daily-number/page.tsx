import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { Card } from "@/components/Card";
import { Button } from "@/components/Button";
import { getLuckyNumber } from "@/lib/readings";
import { DisclaimerBanner } from "@/components/DisclaimerBanner";

export default function DailyNumberPage() {
  const lucky = getLuckyNumber();

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:py-12">
      <PageHeader
        badge="Free · Updated daily"
        title="Lucky Number of the Day"
        subtitle="Today's number and the energy it carries."
      />

      <Card className="text-center">
        <p className="text-8xl font-bold gradient-text sm:text-9xl">{lucky.number}</p>
        <p className="mt-6 text-ink-muted leading-relaxed max-w-md mx-auto">{lucky.energy}</p>
        <p className="mt-6 text-sm text-ink/55">
          Notice this number appearing throughout your day — it may be a sign from the universe.
        </p>
        <Link href="/personal-day-number" className="mt-8 inline-block">
          <Button variant="secondary">Get your personal day number →</Button>
        </Link>
        <div className="mt-6"><DisclaimerBanner /></div>
      </Card>
    </div>
  );
}
