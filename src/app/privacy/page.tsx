import { PageHeader } from "@/components/PageHeader";
import { Card } from "@/components/Card";

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:py-12">
      <PageHeader title="Privacy Policy" />
      <Card>
        <div className="space-y-4 text-sm text-ink/70 leading-relaxed">
          <p>Your privacy matters to us. SoulWave is designed to provide spiritual guidance without collecting personal data.</p>
          <p><strong className="text-lavender-muted">Local Storage:</strong> Your recent readings and small preferences (such as your daily horoscope sign) are saved privately in your browser on your device. They are never tied to an account and you can clear them at any time.</p>
          <p><strong className="text-lavender-muted">No Registration Required:</strong> You can use all features without creating an account.</p>
          <p><strong className="text-lavender-muted">Cookies:</strong> We use essential cookies for site functionality. Analytics cookies load only with your consent. See our <a href="/cookies" className="underline hover:text-ink">Cookie Policy</a> for details.</p>
          <p><strong className="text-lavender-muted">Third Parties:</strong> We do not sell or share your data with third parties.</p>
          <p><strong className="text-lavender-muted">Contact:</strong> For privacy questions, reach out to hello@soulwave.app.</p>
        </div>
      </Card>
    </div>
  );
}
