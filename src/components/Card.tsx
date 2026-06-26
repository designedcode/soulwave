import { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  glow?: boolean;
  tint?: "tarot" | "healing" | "moonology" | "manifestation" | "learn" | "neutral" | "none";
}

const tints = {
  tarot: "tint-tarot",
  healing: "tint-healing",
  moonology: "tint-moonology",
  manifestation: "tint-manifestation",
  learn: "tint-learn",
  neutral: "tint-neutral",
  none: "bg-white",
};

export function Card({ children, className = "", glow = true, tint = "none" }: CardProps) {
  return (
    <div
      className={`rounded-2xl border border-sandstone/40 p-6 sm:p-8 ${tints[tint]} ${glow ? "card-soft" : ""} ${className}`}
    >
      {children}
    </div>
  );
}
