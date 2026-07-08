import Link from "next/link";
import { ArrowLeft } from "lucide-react";

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  badge?: string;
  backHref?: string;
}

export function PageHeader({ title, subtitle, badge, backHref = "/" }: PageHeaderProps) {
  return (
    <div className="mb-8 sm:mb-12">
      <Link
        href={backHref}
        className="mb-6 inline-flex items-center gap-2 text-sm text-ink/65 transition hover:text-ink"
      >
        <ArrowLeft className="h-4 w-4" />
        Back
      </Link>
      {badge && (
        <span className="mb-4 inline-block rounded-full border border-ink/15 bg-primary/50 px-3 py-1 text-xs font-medium text-ink/80">
          {badge}
        </span>
      )}
      <h1 className="font-serif text-3xl text-ink sm:text-4xl lg:text-5xl">
        {title}
      </h1>
      {subtitle && (
        <p className="mt-4 max-w-2xl text-base text-ink/70 leading-relaxed sm:text-lg">
          {subtitle}
        </p>
      )}
    </div>
  );
}
