import { PageHeader } from "@/components/PageHeader";
import { FAQ } from "@/components/FAQ";
import { FAQ_ITEMS } from "@/lib/data/site";

export default function FAQPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:py-12">
      <PageHeader title="Frequently Asked Questions" subtitle="Everything you need to know about SoulWave." />
      <FAQ items={FAQ_ITEMS} />
    </div>
  );
}
