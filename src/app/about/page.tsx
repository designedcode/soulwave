import { PageHeader } from "@/components/PageHeader";
import { Card } from "@/components/Card";

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:py-12">
      <PageHeader
        title="About Soul Wave"
        subtitle="A soft, beautiful corner of the internet for the cosmically curious."
      />
      <Card tint="cream">
        <div className="space-y-4 text-ink/70 leading-relaxed">
          <p className="font-serif italic text-2xl text-lavender-muted text-center">
            Healing the mind. Elevating the soul.
          </p>
          <p>
            Soul Wave blends timeless mystical traditions with thoughtful guidance to give you readings that feel
            personal, calm and judgment-free. Every tarot pull, horoscope and numerology insight is tailored to you,
            beautifully designed, always free to start.
          </p>
          <p>
            Whether you are a lifelong believer or a first-time skeptic, Soul Wave is made for gentle,
            judgment-free insight on love, career and everyday life.
          </p>
          <p className="text-sm text-ink/55">
            For entertainment and self-reflection only. Not a substitute for professional medical, legal, or financial advice.
          </p>
        </div>
      </Card>
    </div>
  );
}
