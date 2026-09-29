"use client";

import { motion, useScroll, useSpring, useMotionValueEvent } from "framer-motion";
import { useState } from "react";
import { usePathname } from "next/navigation";

const MARKERS_BY_PATH: Record<string, { pct: number; label: string }[]> = {
  "/": [
    { pct: 0.02, label: "Ground" },
    { pct: 0.18, label: "Training" },
    { pct: 0.42, label: "Numbers" },
    { pct: 0.62, label: "6 Years" },
    { pct: 0.83, label: "Partners" },
    { pct: 0.96, label: "Explore" },
  ],
  "/about": [
    { pct: 0.03, label: "Overview" },
    { pct: 0.28, label: "Why Us" },
    { pct: 0.65, label: "Leadership" },
    { pct: 0.9, label: "Commitment" },
  ],
  "/contact": [
    { pct: 0.05, label: "Reach Us" },
    { pct: 0.5, label: "Form" },
  ],
};

export default function GrowthLine() {
  const pathname = usePathname();
  const MARKERS = MARKERS_BY_PATH[pathname] ?? MARKERS_BY_PATH["/"];

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 24,
    mass: 0.4,
  });
  const [activeIdx, setActiveIdx] = useState(0);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    let idx = 0;
    for (let i = 0; i < MARKERS.length; i++) {
      if (latest >= MARKERS[i].pct - 0.02) idx = i;
    }
    setActiveIdx(idx);
  });

  return (
    <div
      className="fixed left-6 top-0 bottom-0 z-40 hidden lg:flex flex-col items-center pointer-events-none"
      aria-hidden="true"
    >
      <div className="relative h-[70vh] w-px my-auto bg-[var(--stone-deep)]">
        <motion.div
          className="absolute top-0 left-0 w-px bg-[var(--ochre)] origin-top"
          style={{ scaleY: smoothProgress, height: "100%" }}
        />
        {MARKERS.map((m, i) => (
          <div
            key={m.label}
            className="absolute -left-[3px] flex items-center gap-3"
            style={{ top: `${m.pct * 100}%` }}
          >
            <span
              className={`block h-[7px] w-[7px] rounded-full border transition-colors duration-500 ${
                i <= activeIdx
                  ? "bg-[var(--ochre)] border-[var(--ochre)]"
                  : "bg-[var(--stone)] border-[var(--stone-deep)]"
              }`}
            />
            <span
              className={`font-mono text-[10px] tracking-widest uppercase transition-all duration-500 whitespace-nowrap ${
                i === activeIdx
                  ? "opacity-100 translate-x-0 text-[var(--bedrock)]"
                  : "opacity-0 -translate-x-1"
              }`}
            >
              {m.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
