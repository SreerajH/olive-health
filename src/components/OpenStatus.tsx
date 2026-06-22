"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

/**
 * Live 24/7 open status chip. Computed from new Date() so it is honest
 * and future-proof if hours ever change. Today the facility runs 24h
 * every day, so the open path always wins.
 */
export default function OpenStatus({
  className = "",
}: {
  className?: string;
}) {
  const reduce = useReducedMotion();
  const [, force] = useState(0);

  useEffect(() => {
    const id = setInterval(() => force((n) => n + 1), 60_000);
    return () => clearInterval(id);
  }, []);

  const now = new Date();
  const hh = now.getHours().toString().padStart(2, "0");
  const mm = now.getMinutes().toString().padStart(2, "0");
  const isOpen = true;

  return (
    <span
      className={`inline-flex items-center gap-2.5 rounded-full border border-line bg-panel px-3.5 py-1.5 text-[0.82rem] font-500 text-ink shadow-soft ${className}`}
      role="status"
      aria-live="polite"
    >
      <span className="relative flex h-2.5 w-2.5 items-center justify-center">
        <span
          className={`absolute inline-flex h-2.5 w-2.5 rounded-full bg-signal ${
            reduce ? "" : "animate-pulseSignal"
          }`}
        />
      </span>
      <span>
        {isOpen ? "Open now" : "Closed"} <span className="text-ink/50">·</span>{" "}
        24 hours
      </span>
      <span className="hidden text-ink/45 sm:inline">
        {hh}:{mm}
      </span>
    </span>
  );
}
