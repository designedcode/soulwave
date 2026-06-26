import type { ReactNode } from "react";

export function Logo({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden>
      <circle cx="40" cy="40" r="38" stroke="#D6B57A" strokeWidth="1" opacity="0.5" />
      <path
        d="M40 12 C28 28 18 38 18 48 C18 58 28 66 40 66 C52 66 62 58 62 48 C62 38 52 28 40 12Z"
        stroke="#D6B57A"
        strokeWidth="1.2"
        fill="none"
      />
      <path
        d="M40 66 C40 66 32 52 32 44 C32 36 36 30 40 28 C44 30 48 36 48 44 C48 52 40 66 40 66Z"
        fill="#D8C9E8"
        opacity="0.6"
      />
      <ellipse cx="40" cy="44" rx="6" ry="4" fill="#D6B57A" opacity="0.8" />
      <circle cx="28" cy="22" r="1.5" fill="#D6B57A" opacity="0.7" />
      <circle cx="52" cy="18" r="1" fill="#D6B57A" opacity="0.5" />
      <circle cx="58" cy="30" r="1.2" fill="#D6B57A" opacity="0.6" />
    </svg>
  );
}

export function LotusIcon({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <path d="M12 20C12 20 6 14 6 9C6 6 8 4 12 4C16 4 18 6 18 9C18 14 12 20 12 20Z" stroke="#D6B57A" strokeWidth="1" fill="#F3DDD7" />
      <path d="M12 20V10M8 14C8 14 10 8 12 8M16 14C16 14 14 8 12 8" stroke="#A78AB5" strokeWidth="0.8" />
    </svg>
  );
}

export function MoonLine({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 40" fill="none" className={className} aria-hidden>
      <path d="M10 30 Q60 0 110 30" stroke="#D6B57A" strokeWidth="0.8" fill="none" opacity="0.6" />
      <circle cx="30" cy="18" r="1" fill="#D6B57A" opacity="0.5" />
      <circle cx="60" cy="8" r="1.2" fill="#D6B57A" opacity="0.7" />
      <circle cx="90" cy="16" r="0.8" fill="#D6B57A" opacity="0.4" />
    </svg>
  );
}

interface WatercolorBlobProps {
  color: "sage" | "lavender" | "blush" | "gold";
  className?: string;
}

const blobColors = {
  sage: "bg-sage",
  lavender: "bg-lavender",
  blush: "bg-blush",
  gold: "bg-gold",
};

export function WatercolorBlob({ color, className = "" }: WatercolorBlobProps) {
  return <div className={`watercolor-blob ${blobColors[color]} ${className}`} />;
}

export function OrganicArch({ children, className = "" }: { children?: ReactNode; className?: string }) {
  return (
    <div className={`organic-arch bg-rose-quartz/40 border border-sandstone/30 ${className}`}>
      {children}
    </div>
  );
}

export function GoldDivider({ children }: { children?: ReactNode }) {
  return (
    <div className="divider-gold my-8 text-xs tracking-widest uppercase text-gold/80">
      {children ?? "✦"}
    </div>
  );
}
