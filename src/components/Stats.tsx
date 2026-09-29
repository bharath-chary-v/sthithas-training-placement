"use client";

import Reveal from "./Reveal";
import Counter from "./Counter";

const STATS = [
  { to: 400, suffix: "+", label: "Students placed as freshers & experienced professionals" },
  { to: 25, suffix: "+", label: "Hiring company partners across sectors" },
  { to: 6, suffix: "", label: "Years of consistent, steady operation" },
  { to: 3, suffix: "", label: "Segments served — IT, non-IT & skilled trades" },
];

export default function Stats() {
  return (
    <section className="relative bg-[var(--navy)] text-[var(--stone)] py-24 lg:py-32 overflow-hidden">
      <div className="pointer-events-none absolute inset-0 opacity-[0.06]">
        <div className="absolute -left-24 -top-24 h-96 w-96 rounded-full border border-[var(--stone)]" />
        <div className="absolute right-10 bottom-0 h-72 w-72 rounded-full border border-[var(--stone)]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal className="mb-16">
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-[var(--ochre-bright)]">
            By The Numbers
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl mt-5 max-w-2xl text-balance">
            Placement isn&rsquo;t a claim here &mdash; it&rsquo;s a count we keep.
          </h2>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[var(--stone)]/10">
          {STATS.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.1} className="bg-[var(--navy)] p-8 sm:p-10">
              <Counter
                to={s.to}
                suffix={s.suffix}
                className="font-mono text-5xl sm:text-6xl text-[var(--ochre-bright)]"
              />
              <p className="mt-4 text-sm text-[var(--stone)]/65 leading-relaxed max-w-[22ch]">
                {s.label}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
