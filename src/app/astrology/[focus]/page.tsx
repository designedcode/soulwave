import { notFound } from "next/navigation";
import { AstrologyReading, SLUG_TO_FOCUS } from "@/components/AstrologyReading";

export function generateStaticParams() {
  return Object.keys(SLUG_TO_FOCUS).map((focus) => ({ focus }));
}

export default async function AstrologyFocusPage({ params }: { params: Promise<{ focus: string }> }) {
  const { focus: slug } = await params;
  const focus = SLUG_TO_FOCUS[slug];
  if (!focus) notFound();
  return <AstrologyReading initialFocus={focus} />;
}
