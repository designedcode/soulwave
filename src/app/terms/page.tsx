import { PageHeader } from "@/components/PageHeader";
import { Card } from "@/components/Card";

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:py-12">
      <PageHeader title="Terms of Use" />
      <Card>
        <div className="space-y-4 text-sm text-ink/70 leading-relaxed">
          <p>By using SoulWave, you agree to these terms. SoulWave provides spiritual and entertainment content for self-reflection purposes only.</p>
          <p><strong className="text-lavender-muted">Entertainment Only:</strong> All readings, horoscopes, tarot interpretations, and psychic matching are provided for entertainment and self-awareness purposes. They are not a substitute for professional medical, legal, financial, or psychological advice.</p>
          <p><strong className="text-lavender-muted">Age Requirement:</strong> You must be 18 years or older to use this service.</p>
          <p><strong className="text-lavender-muted">No Warranties:</strong> SoulWave makes no guarantees about the accuracy of any reading or interpretation.</p>
          <p><strong className="text-lavender-muted">Privacy:</strong> We do not collect or store personal information about your sessions. See our Privacy Policy for details.</p>
          <p><strong className="text-lavender-muted">Changes:</strong> We may update these terms at any time. Continued use constitutes acceptance of updated terms.</p>
        </div>
      </Card>
    </div>
  );
}
