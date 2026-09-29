"use client";

import { motion } from "framer-motion";
import Reveal from "./Reveal";

const LESSONS = [
  {
    year: "Year 1",
    title: "People come first",
    desc: "Every learner has a unique journey, and the right guidance can make a meaningful difference.",
  },
  {
    year: "Year 2",
    title: "Quality creates long-term value",
    desc: "Effective training isn't about completing a course — it's about developing skills that stay relevant.",
  },
  {
    year: "Year 3",
    title: "Adaptability is essential",
    desc: "Industries evolve continuously, and so must our training, approach, and learning methods.",
  },
  {
    year: "Year 4",
    title: "Trust takes time to build",
    desc: "Transparency, genuine guidance, and consistent support are the foundation of lasting relationships.",
  },
  {
    year: "Year 5",
    title: "Practical skills matter",
    desc: "Knowledge becomes valuable when candidates can confidently apply it in real-world situations.",
  },
  {
    year: "Year 6",
    title: "Success is a journey",
    desc: "Placement is an important milestone, but continuous learning and career growth create lasting success.",
  },
];

export default function Lessons() {
  return (
    <section id="lessons" className="relative bg-[var(--bedrock)] text-[var(--stone)] py-28 lg:py-36">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal className="mb-20 max-w-3xl">
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-[var(--ochre-bright)]">
            Six Years, Countless Lessons
          </span>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl leading-[1.05] mt-5 text-balance">
            What six years of sustainability have taught us.
          </h2>
          <p className="mt-6 text-[var(--stone)]/65 leading-relaxed text-lg">
            Building, learning, adapting, and growing has taught us that lasting
            success is built on consistency, trust, and a commitment to people.
          </p>
        </Reveal>

        <div className="relative">
          <div className="absolute left-[27px] sm:left-[95px] top-2 bottom-2 w-px bg-[var(--stone)]/15" />
          <div className="flex flex-col">
            {LESSONS.map((l, i) => (
              <Reveal key={l.title} delay={Math.min(i * 0.06, 0.3)}>
                <div className="relative flex gap-6 sm:gap-10 py-7 sm:py-9">
                  <div className="hidden sm:block w-16 shrink-0 pt-1 font-mono text-xs text-[var(--ochre-bright)]">
                    {l.year}
                  </div>
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.15, duration: 0.4, ease: "backOut" }}
                    className="relative z-10 mt-1.5 h-3.5 w-3.5 rounded-full bg-[var(--ochre-bright)] shrink-0"
                  />
                  <div>
                    <span className="sm:hidden font-mono text-xs text-[var(--ochre-bright)] block mb-1">
                      {l.year}
                    </span>
                    <h3 className="font-display text-2xl sm:text-3xl mb-2">{l.title}</h3>
                    <p className="text-[var(--stone)]/60 leading-relaxed max-w-xl">{l.desc}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal delay={0.2}>
          <p className="mt-16 font-display italic text-2xl sm:text-3xl text-balance text-[var(--stone)]/85">
            Six years. Countless lessons. One purpose.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
