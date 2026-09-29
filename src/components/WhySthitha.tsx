"use client";

import Reveal from "./Reveal";

const REASONS = [
  {
    title: "Industry-Focused Training",
    desc: "Learn skills that are relevant to current industry requirements, not outdated syllabi.",
  },
  {
    title: "Practical Learning",
    desc: "Gain hands-on knowledge through real-world examples and job-oriented training.",
  },
  {
    title: "Experienced Mentorship",
    desc: "Learn with guidance from professionals who understand industry expectations first-hand.",
  },
  {
    title: "Personalized Career Guidance",
    desc: "Get support in choosing the right career path based on your skills and goals.",
  },
  {
    title: "Placement Assistance",
    desc: "Receive dedicated support in identifying and applying for suitable job opportunities.",
  },
  {
    title: "Interview & Resume Support",
    desc: "Build a strong resume and the confidence to perform better in interviews.",
  },
  {
    title: "Continuous Support",
    desc: "Our relationship doesn't end after training — we keep guiding your career journey.",
  },
];

export default function WhySthitha() {
  return (
    <section id="why-sthitha" className="relative bg-[var(--stone)] py-28 lg:py-36">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal className="mb-16 max-w-2xl">
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-[var(--ochre)]">
            Why Sthitha&rsquo;s
          </span>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl leading-[1.05] mt-5 text-[var(--bedrock)] text-balance">
            We don&rsquo;t just train candidates for a job.
            <span className="block italic text-[var(--moss)]">We prepare them for a career.</span>
          </h2>
        </Reveal>

        <div className="divide-y divide-[var(--stone-deep)] border-t border-b border-[var(--stone-deep)]">
          {REASONS.map((r, i) => (
            <Reveal key={r.title} delay={Math.min(i * 0.05, 0.3)}>
              <div className="group grid sm:grid-cols-12 gap-4 sm:gap-8 py-7 sm:py-9 items-baseline hover:pl-3 transition-[padding] duration-300">
                <span className="sm:col-span-1 font-mono text-sm text-[var(--ochre)]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="sm:col-span-4 font-display text-xl sm:text-2xl text-[var(--bedrock)]">
                  {r.title}
                </h3>
                <p className="sm:col-span-7 text-[var(--bedrock)]/65 leading-relaxed max-w-xl">
                  {r.desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
