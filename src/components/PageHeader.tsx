"use client";

import { motion } from "framer-motion";

export default function PageHeader({
  eyebrow,
  title,
  italicWord,
  desc,
}: {
  eyebrow: string;
  title: string;
  italicWord?: string;
  desc?: string;
}) {
  return (
    <section className="relative pt-40 pb-20 lg:pt-48 lg:pb-28 grain">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="font-mono text-xs sm:text-sm uppercase tracking-[0.35em] text-[var(--ochre)] mb-6"
        >
          {eyebrow}
        </motion.p>
        <div className="overflow-hidden">
          <motion.h1
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-balance text-[11vw] sm:text-[7vw] lg:text-[5vw] leading-[0.98] font-medium tracking-tight text-[var(--bedrock)]"
          >
            {title}
            {italicWord && (
              <span className="italic text-[var(--moss)]"> {italicWord}</span>
            )}
          </motion.h1>
        </div>
        {desc && (
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-8 text-lg text-[var(--bedrock)]/70 max-w-xl leading-relaxed"
          >
            {desc}
          </motion.p>
        )}
      </div>
    </section>
  );
}
