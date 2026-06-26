import { PageHeader } from "@/components/PageHeader";
import { Card } from "@/components/Card";
import { getLuckyColor } from "@/lib/readings";
import { DisclaimerBanner } from "@/components/DisclaimerBanner";

export default function DailyColorPage() {
  const lucky = getLuckyColor();

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:py-12">
      <PageHeader
        badge="Free · Updated daily"
        title="Lucky Color of the Day"
        subtitle="Today's color and what it means for your energy and intentions."
      />

      <Card className="text-center">
        <div
          className="mx-auto h-40 w-40 rounded-full shadow-2xl sm:h-56 sm:w-56"
          style={{ backgroundColor: lucky.hex, boxShadow: `0 0 60px ${lucky.hex}40` }}
        />
        <h2 className="mt-8 text-2xl font-bold font-display">{lucky.name}</h2>
        <p className="mt-2 text-sm text-taupe/80">{lucky.hex}</p>
        <p className="mx-auto mt-6 max-w-md text-taupe leading-relaxed">{lucky.meaning}</p>
        <p className="mt-6 text-sm text-taupe/70">
          Wear this color, surround yourself with it, or meditate on it today to align with its energy.
        </p>
        <div className="mt-6"><DisclaimerBanner /></div>
      </Card>
    </div>
  );
}
