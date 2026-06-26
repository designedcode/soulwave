"use client";

import { motion } from "framer-motion";

export function ReadingLoader({ text = "Reading the sky…" }: { text?: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-12">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
        className="h-10 w-10 rounded-full border-2 border-lavender border-t-mauve"
      />
      <p className="mt-4 font-script text-xl text-gold">{text}</p>
    </div>
  );
}
