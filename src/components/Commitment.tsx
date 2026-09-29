"use client";

import Reveal from "./Reveal";

export default function Commitment() {
  return (
    <section className="relative bg-[var(--moss)] text-[var(--cream)] py-24 lg:py-32 grain">
      <div className="mx-auto max-w-5xl px-6 lg:px-10 text-center">
        <Reveal>
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-[var(--cream)]/60">
            Our Commitment
          </span>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="font-display italic text-3xl sm:text-5xl lg:text-6xl leading-tight mt-6 text-balance">
            &ldquo;We don&rsquo;t just train candidates for a job &mdash; we prepare
            them for a career.&rdquo;
          </p>
        </Reveal>
      </div>
    </section>
  );
}
