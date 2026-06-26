import { notFound } from "next/navigation";
import { TarotReading } from "@/components/TarotReading";
import { SLUG_TO_SPREAD } from "@/lib/data/tarot";

export function generateStaticParams() {
  return Object.keys(SLUG_TO_SPREAD).map((spread) => ({ spread }));
}

export default async function TarotSpreadPage({ params }: { params: Promise<{ spread: string }> }) {
  const { spread: slug } = await params;
  const spread = SLUG_TO_SPREAD[slug];
  if (!spread) notFound();
  return <TarotReading initialSpread={spread} />;
}
