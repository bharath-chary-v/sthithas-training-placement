"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import Reveal from "./Reveal";

export default function PageBridge() {
  return (
    <section className="relative bg-[var(--stone)] py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid sm:grid-cols-2 gap-6">
          <Reveal>
            <Link href="/about" className="group block">
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="relative rounded-3xl border border-[var(--stone-deep)] bg-[var(--cream)] p-10 sm:p-12 h-full overflow-hidden"
              >
                <span className="font-mono text-xs uppercase tracking-[0.3em] text-[var(--ochre)]">
                  About Us
                </span>
                <h3 className="font-display text-3xl sm:text-4xl mt-5 text-[var(--bedrock)] text-balance">
                  Why candidates choose us, and who&rsquo;s behind it.
                </h3>
                <p className="mt-4 text-[var(--bedrock)]/60 leading-relaxed max-w-sm">
                  Our reasons to trust us, plus the leadership team steering
                  six years of steady, career-focused training.
                </p>
                <span className="mt-8 inline-flex items-center gap-2 font-medium text-[var(--bedrock)] group-hover:text-[var(--ochre)] transition-colors">
                  Meet the team
                  <span className="transition-transform group-hover:translate-x-1.5">
                    &rarr;
                  </span>
                </span>
              </motion.div>
            </Link>
          </Reveal>

          <Reveal delay={0.1}>
            <Link href="/contact" className="group block">
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="relative rounded-3xl bg-[var(--navy)] text-[var(--stone)] p-10 sm:p-12 h-full overflow-hidden"
              >
                <span className="font-mono text-xs uppercase tracking-[0.3em] text-[var(--ochre-bright)]">
                  Get Started
                </span>
                <h3 className="font-display text-3xl sm:text-4xl mt-5 text-balance">
                  Ready to build your career on steady ground?
                </h3>
                <p className="mt-4 text-[var(--stone)]/60 leading-relaxed max-w-sm">
                  Tell us where you are and where you want to be — we&rsquo;ll
                  map the training and placement path to get you there.
                </p>
                <span className="mt-8 inline-flex items-center gap-2 font-medium group-hover:text-[var(--ochre-bright)] transition-colors">
                  Request a callback
                  <span className="transition-transform group-hover:translate-x-1.5">
                    &rarr;
                  </span>
                </span>
              </motion.div>
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
