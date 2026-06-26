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
        className="mb-6 inline-flex items-center gap-2 text-sm text-taupe/80 transition hover:text-mauve"
      >
        <ArrowLeft className="h-4 w-4" />
        Back
      </Link>
      {badge && (
        <span className="mb-4 inline-block rounded-full bg-lavender/40 px-3 py-1 text-xs font-medium text-mauve">
          {badge}
        </span>
      )}
      <h1 className="heading-brand text-3xl sm:text-4xl lg:text-5xl">
        {title}
      </h1>
      {subtitle && (
        <p className="mt-4 max-w-2xl text-base text-taupe/90 leading-relaxed sm:text-lg">
          {subtitle}
        </p>
      )}
      <div className="gold-line mt-6 max-w-xs" />
    </div>
  );
}
