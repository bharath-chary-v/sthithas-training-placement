"use client";

import { motion } from "framer-motion";
import Reveal from "./Reveal";

const SERVICES = [
  {
    title: "Industry-Oriented Training",
    desc: "Practical training aligned with current industry requirements, not textbook theory.",
  },
  {
    title: "Career Guidance",
    desc: "Personalized guidance to help candidates choose the right career path for their goals.",
  },
  {
    title: "Placement Assistance",
    desc: "Connecting trained candidates directly with relevant, verified job opportunities.",
  },
  {
    title: "Interview Preparation",
    desc: "Mock interviews, resume guidance, and structured interview-skill development.",
  },
  {
    title: "Skill Development",
    desc: "Sharpening technical, communication, and workplace skills candidates actually use.",
  },
  {
    title: "Job Readiness Programs",
    desc: "Preparing candidates to confidently transition from training into employment.",
  },
];

export default function Services() {
  return (
    <section id="what-we-do" className="relative bg-[var(--stone)] py-28 lg:py-36">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 mb-16 lg:mb-24">
          <Reveal className="lg:col-span-5">
            <span className="font-mono text-xs uppercase tracking-[0.3em] text-[var(--ochre)]">
              What We Do
            </span>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl leading-[1.05] mt-5 text-[var(--bedrock)] text-balance">
              We build the bridge from classroom to career.
            </h2>
          </Reveal>
          <Reveal delay={0.15} className="lg:col-span-6 lg:col-start-7 flex items-end">
            <p className="text-lg text-[var(--bedrock)]/70 leading-relaxed">
              At Sthitha&rsquo;s Training &amp; Placement, we provide practical,
              job-oriented training programs designed to build the technical
              knowledge, professional skills, and confidence required to
              succeed in today&rsquo;s competitive job market.
            </p>
          </Reveal>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 border-t border-l border-[var(--stone-deep)]">
          {SERVICES.map((s, i) => (
            <Reveal key={s.title} delay={(i % 3) * 0.08}>
              <motion.div
                whileHover={{ backgroundColor: "var(--navy)" }}
                transition={{ duration: 0.35 }}
                className="group h-full border-r border-b border-[var(--stone-deep)] p-8 sm:p-10 min-h-[240px] flex flex-col justify-between"
              >
                <span className="font-mono text-xs text-[var(--bedrock)]/40 group-hover:text-[var(--ochre-bright)] transition-colors">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="font-display text-xl sm:text-2xl mb-3 text-[var(--bedrock)] group-hover:text-[var(--stone)] transition-colors">
                    {s.title}
                  </h3>
                  <p className="text-sm text-[var(--bedrock)]/65 group-hover:text-[var(--stone)]/70 transition-colors leading-relaxed">
                    {s.desc}
                  </p>
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2}>
          <p className="mt-14 font-display italic text-2xl sm:text-3xl text-[var(--moss)] text-balance">
            Our goal is simple: Train. Develop. Place.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
