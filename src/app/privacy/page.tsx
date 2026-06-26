import { PageHeader } from "@/components/PageHeader";
import { Card } from "@/components/Card";

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:py-12">
      <PageHeader title="Privacy Policy" />
      <Card>
        <div className="space-y-4 text-sm text-taupe/90 leading-relaxed">
          <p>Your privacy matters to us. SoulWave is designed to provide spiritual guidance without collecting personal data.</p>
          <p><strong className="text-mauve">No Session Storage:</strong> We do not collect or store any personal information about your readings, questions, or birth details. All readings happen in your browser.</p>
          <p><strong className="text-mauve">No Registration Required:</strong> You can use all features without creating an account.</p>
          <p><strong className="text-mauve">Cookies:</strong> We may use essential cookies for site functionality. No tracking cookies are used for advertising purposes.</p>
          <p><strong className="text-mauve">Third Parties:</strong> We do not sell or share your data with third parties.</p>
          <p><strong className="text-mauve">Contact:</strong> For privacy questions, reach out to hello@soulwave.app.</p>
        </div>
      </Card>
    </div>
  );
}
