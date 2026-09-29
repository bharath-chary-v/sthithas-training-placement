"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-[100svh] flex flex-col justify-between overflow-hidden grain"
    >
      {/* Bedrock contour lines — the "steady ground" motif */}
      <svg
        className="absolute inset-0 w-full h-full opacity-[0.35]"
        viewBox="0 0 1600 900"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        {[80, 160, 240, 320, 400, 480].map((y, i) => (
          <motion.path
            key={y}
            d={`M-100 ${y} C 300 ${y - 40}, 500 ${y + 60}, 900 ${y} S 1500 ${y - 50}, 1800 ${y}`}
            fill="none"
            stroke="var(--bedrock)"
            strokeOpacity={0.14}
            strokeWidth={1}
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 2.2, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
          />
        ))}
      </svg>

      <div className="relative mx-auto max-w-7xl w-full px-6 lg:px-10 pt-36 pb-16 flex-1 flex flex-col justify-center">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-mono text-xs sm:text-sm uppercase tracking-[0.35em] text-[var(--ochre)] mb-6"
        >
          Sthitha, /sthi·tha/ — steady, firmly established
        </motion.p>

        <div className="overflow-hidden">
          <motion.h1
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-balance text-[13vw] leading-[0.95] sm:text-[9vw] lg:text-[6.4vw] font-medium tracking-tight text-[var(--bedrock)]"
          >
            Six years of
          </motion.h1>
        </div>
        <div className="overflow-hidden">
          <motion.h1
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            transition={{ duration: 0.9, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-balance text-[13vw] leading-[0.95] sm:text-[9vw] lg:text-[6.4vw] font-medium tracking-tight text-[var(--bedrock)]"
          >
            steady ground.
          </motion.h1>
        </div>
        <div className="overflow-hidden">
          <motion.h1
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            transition={{ duration: 0.9, delay: 0.41, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-balance text-[13vw] leading-[0.95] sm:text-[9vw] lg:text-[6.4vw] font-medium italic tracking-tight text-[var(--moss)]"
          >
            Hundreds of careers.
          </motion.h1>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.65 }}
          className="mt-10 flex flex-col sm:flex-row sm:items-end justify-between gap-8 max-w-4xl"
        >
          <p className="text-lg sm:text-xl text-[var(--bedrock)]/75 max-w-xl leading-relaxed">
            We bridge the gap between learning and employment &mdash; industry-focused
            training, honest mentorship, and placement support that doesn&rsquo;t end
            when the offer letter arrives.
          </p>
          <div className="flex gap-4 shrink-0">
            <Link
              href="/contact"
              className="rounded-full bg-[var(--bedrock)] text-[var(--stone)] px-7 py-3.5 text-sm font-medium hover:bg-[var(--ochre)] hover:text-[var(--bedrock)] transition-colors duration-300 whitespace-nowrap"
            >
              Start Your Journey
            </Link>
            <a
              href="#what-we-do"
              className="rounded-full border border-[var(--bedrock)]/25 px-7 py-3.5 text-sm font-medium hover:border-[var(--bedrock)] transition-colors duration-300 whitespace-nowrap"
            >
              What We Do
            </a>
          </div>
        </motion.div>
      </div>

      {/* Ground line stat strip */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.9 }}
        className="relative border-t border-[var(--bedrock)]/12"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-10 grid grid-cols-3 divide-x divide-[var(--bedrock)]/12">
          {[
            ["400+", "Students placed"],
            ["25+", "Hiring partners"],
            ["06", "Years established"],
          ].map(([n, l]) => (
            <div key={l} className="py-6 sm:py-8 px-2 sm:px-6">
              <div className="font-mono text-2xl sm:text-4xl text-[var(--bedrock)]">{n}</div>
              <div className="text-[11px] sm:text-sm text-[var(--bedrock)]/60 mt-1">{l}</div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
