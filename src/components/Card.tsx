import { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  pop?: boolean;
  tint?: "lavender" | "peach" | "mint" | "sky" | "cream" | "none";
}

const tints = {
  lavender: "tint-lavender",
  peach: "tint-peach",
  mint: "tint-mint",
  sky: "tint-sky",
  cream: "tint-cream",
  none: "bg-white",
};

export function Card({ children, className = "", pop = false, tint = "none" }: CardProps) {
  return (
    <div className={`p-6 sm:p-8 ${pop ? "card-pop" : "card-soft"} ${tints[tint]} ${className}`}>
      {children}
    </div>
  );
}
