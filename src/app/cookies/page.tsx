import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { Card } from "@/components/Card";

export const metadata = {
  title: "Cookie Policy · Soul Wave",
  description:
    "Our cookie policy explains how Soul Wave uses cookies and local storage to remember your readings and preferences, and how you can manage or clear them.",
};

export default function CookiesPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:py-12">
      <PageHeader title="Cookie Policy" />
      <Card>
        <div className="space-y-6 text-sm text-ink/70 leading-relaxed">
          <p className="text-ink/55">Last updated: June 2026</p>
          <p>
            This page explains how Soul Wave uses cookies and similar technologies like local storage. We keep this
            to a minimum. Our goal is a calm, low-tracking experience.
          </p>

          <div>
            <h2 className="font-serif text-lg text-ink">What we use</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5">
              <li>
                <strong className="text-ink">Local storage (essential).</strong> We store your recent readings and
                small preferences (such as your daily horoscope sign) directly in your browser, so the site works and
                remembers your readings. This data stays on your device.
              </li>
              <li>
                <strong className="text-ink">Strictly necessary cookies.</strong> Our hosting platform may set essential
                cookies needed to serve and secure the site.
              </li>
              <li>
                <strong className="text-ink">Analytics (with your consent).</strong> If you accept on the cookie
                banner, we may load analytics to understand how the site is used so we can improve it. You can decline,
                and nothing non-essential will load.
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-serif text-lg text-ink">Your consent</h2>
            <p className="mt-3">
              Non-essential cookies only load after you select &quot;Accept&quot; on our cookie banner. If you decline,
              we don&apos;t load analytics or advertising pixels. You can change your mind anytime by clearing this
              site&apos;s storage in your browser, which will bring the banner back.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-lg text-ink">Third-party links</h2>
            <p className="mt-3">
              When you follow a link to connect with a live advisor, that site may set its own cookies under its own
              policy.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-lg text-ink">Managing cookies &amp; storage</h2>
            <p className="mt-3">
              You can clear your saved readings with the &quot;Clear&quot; button on reading pages, and you can delete
              cookies and local storage at any time through your browser settings. Blocking essential storage may stop
              some features (like saved readings) from working.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-lg text-ink">Contact</h2>
            <p className="mt-3">
              Questions? Email{" "}
              <a href="mailto:hello@soulwave.app" className="text-ink underline hover:text-lavender-muted">
                hello@soulwave.app
              </a>
              . See also our{" "}
              <Link href="/privacy" className="text-ink underline hover:text-lavender-muted">
                Privacy Policy
              </Link>
              .
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
}
