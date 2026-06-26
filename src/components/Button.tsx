"use client";

import { ReactNode } from "react";

interface ButtonProps {
  children: ReactNode;
  onClick?: () => void;
  type?: "button" | "submit";
  variant?: "primary" | "secondary" | "ghost" | "gold";
  disabled?: boolean;
  className?: string;
}

export function Button({
  children, onClick, type = "button", variant = "primary", disabled, className = "",
}: ButtonProps) {
  const variants = {
    primary: "bg-eucalyptus text-white hover:bg-eucalyptus/90 shadow-md shadow-eucalyptus/20",
    secondary: "border border-sandstone/60 bg-white text-taupe hover:bg-rose-quartz/50 hover:border-mauve/30",
    ghost: "text-mauve hover:bg-lavender/20",
    gold: "border border-gold/50 bg-gold/10 text-mauve hover:bg-gold/20",
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-medium tracking-wide transition disabled:opacity-50 disabled:cursor-not-allowed ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  );
}
