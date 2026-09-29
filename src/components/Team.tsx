"use client";

import { motion } from "framer-motion";
import Reveal from "./Reveal";

const TEAM = [
  { name: "Jeevan", role: "Founder & CEO", initials: "J" },
  { name: "Rajesh Moole", role: "Chief Advisory Officer", initials: "RM" },
  { name: "Venkatesh Eppalla", role: "Admin Head", initials: "VE" },
  { name: "Bharath Chary", role: "Digital & Technical Lead", initials: "BC" },
];

export default function Team() {
  return (
    <section id="leadership" className="relative bg-[var(--stone)] py-28 lg:py-36">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal className="mb-16 max-w-2xl">
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-[var(--ochre)]">
            Leadership
          </span>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl leading-[1.05] mt-5 text-[var(--bedrock)] text-balance">
            The people holding the ground steady.
          </h2>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {TEAM.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.08}>
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="group bg-[var(--cream)] border border-[var(--stone-deep)] rounded-2xl p-7 h-full flex flex-col"
              >
                <div className="flex items-center justify-between mb-8">
                  <div className="h-14 w-14 rounded-full bg-[var(--navy)] text-[var(--stone)] flex items-center justify-center font-display text-lg group-hover:bg-[var(--ochre)] group-hover:text-[var(--bedrock)] transition-colors duration-300">
                    {p.initials}
                  </div>
                  <span className="font-mono text-[10px] text-[var(--bedrock)]/30">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="font-display text-2xl text-[var(--bedrock)] mb-1">{p.name}</h3>
                <p className="text-sm text-[var(--moss)] font-medium">{p.role}</p>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
