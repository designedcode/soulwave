"use client";

import { ReactNode } from "react";

interface ButtonProps {
  children: ReactNode;
  onClick?: () => void;
  type?: "button" | "submit";
  variant?: "primary" | "secondary" | "ghost";
  disabled?: boolean;
  className?: string;
}

export function Button({
  children, onClick, type = "button", variant = "primary", disabled, className = "",
}: ButtonProps) {
  const variants = {
    primary: "btn-pill",
    secondary: "btn-pill btn-pill-secondary",
    ghost: "rounded-full px-4 py-2 text-sm font-medium text-ink/70 hover:bg-ink/5 transition",
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${variants[variant]} disabled:opacity-45 disabled:cursor-not-allowed ${className}`}
    >
      {children}
    </button>
  );
}
