import { PageHeader } from "@/components/PageHeader";
import { Card } from "@/components/Card";
import { GoldDivider } from "@/components/BrandDecor";

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:py-12">
      <PageHeader
        title="About Soul Wave India"
        subtitle="A high-end wellness sanctuary where therapy, intuition, tarot, and healing coexist beautifully."
      />
      <Card tint="neutral">
        <div className="space-y-4 text-taupe/90 leading-relaxed">
          <p className="font-script text-2xl text-gold text-center">Healing the mind. Elevating the soul.</p>
          <GoldDivider />
          <p>
            Soul Wave India blends timeless mystical traditions with thoughtful guidance to give you readings that feel
            personal, calm and judgment-free. Every tarot pull, horoscope and numerology insight is tailored to you,
            beautifully designed, always free to start.
          </p>
          <p>
            Whether you seek psychology, healing, spirituality, or feminine energy — Soul Wave is made for gentle,
            judgment-free insight on love, career and everyday life.
          </p>
          <p className="text-sm text-taupe/70">
            For entertainment and self-reflection only. Not a substitute for professional medical, legal, or financial advice.
          </p>
        </div>
      </Card>
    </div>
  );
}
