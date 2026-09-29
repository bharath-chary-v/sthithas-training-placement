"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import Reveal from "./Reveal";

type Member = {
  name: string;
  role: string;
  initials: string;
  quote: string;
  photo?: string;
};

const FOUNDER: Member = {
  name: "Jeevan",
  role: "Founder & CEO",
  initials: "J",
  photo: "/team/jeevan.png",
  quote:
    "A degree opens the door. Skills, confidence and the right guidance are what carry you through it — that is the ground we build for every candidate who walks in.",
};

const TEAM: Member[] = [
  {
    name: "Rajesh Moole",
    role: "Chief Advisory Officer",
    initials: "RM",
    quote: "Good advice is steady advice — honest about the market, patient with the person.",
  },
  {
    name: "Venkatesh Eppalla",
    role: "Admin Head",
    initials: "VE",
    photo: "/team/venkatesh-eppalla.png",
    quote: "Every process we run exists for one reason: no candidate falls through the cracks.",
  },
  {
    name: "Bharath Chary",
    role: "Digital & Technical Lead",
    initials: "BC",
    quote: "Technology should make the path to a job shorter, clearer and fairer.",
  },
  {
    name: "Naveen Reddy",
    role: "Relationship Manager",
    initials: "NR",
    photo: "/team/naveen-reddy.png",
    quote: "Behind every placement is a relationship — with the candidate, and the company that trusts us.",
  },
];

function Portrait({ m, sizes, className = "" }: { m: Member; sizes: string; className?: string }) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      {m.photo ? (
        <Image
          src={m.photo}
          alt={m.name}
          fill
          sizes={sizes}
          className="object-contain object-bottom pt-6 transition-transform duration-700 ease-out group-hover:scale-[1.04] origin-bottom"
        />
      ) : (
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="h-32 w-32 rounded-full border border-[var(--stone-deep)] flex items-center justify-center font-display text-5xl text-[var(--bedrock)]/70 tracking-tight group-hover:border-[var(--ochre)] group-hover:text-[var(--ochre)] transition-colors duration-300">
            {m.initials}
          </span>
        </div>
      )}
    </div>
  );
}

function QuoteMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 24" fill="currentColor" aria-hidden className={className}>
      <path d="M0 24V14.4C0 6.1 4.6 1.3 12.2 0l1.4 3.4C9.1 4.9 7 8 6.8 12H13v12H0Zm18.4 0V14.4c0-8.3 4.6-13.1 12.2-14.4L32 3.4c-4.5 1.5-6.6 4.6-6.8 8.6h6.2v12H18.4Z" />
    </svg>
  );
}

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

        {/* Founder spotlight */}
        <Reveal>
          <div className="group grid lg:grid-cols-12 rounded-3xl overflow-hidden bg-[var(--cream)] border border-[var(--stone-deep)] text-[var(--bedrock)] mb-6">
            <Portrait
              m={FOUNDER}
              sizes="(min-width: 1024px) 480px, 100vw"
              className="lg:col-span-5 aspect-[4/5] sm:aspect-[5/4] lg:aspect-auto lg:min-h-[520px]"
            />
            <div className="lg:col-span-7 relative flex flex-col justify-center p-8 sm:p-12 lg:p-16">
              <QuoteMark className="w-12 text-[var(--ochre)] mb-8" />
              <blockquote className="font-display text-2xl sm:text-3xl lg:text-[2.1rem] leading-snug text-[var(--bedrock)] text-balance">
                {FOUNDER.quote}
              </blockquote>
              <div className="mt-10 flex items-center gap-4">
                <span className="h-px w-10 bg-[var(--ochre)]" />
                <div>
                  <p className="font-display text-xl text-[var(--bedrock)]">{FOUNDER.name}</p>
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--ochre)] mt-1">
                    {FOUNDER.role}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Team grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {TEAM.map((m, i) => (
            <Reveal key={m.name} delay={i * 0.08}>
              <motion.article
                whileHover={{ y: -6 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="group h-full flex flex-col rounded-2xl overflow-hidden bg-[var(--cream)] border border-[var(--stone-deep)] hover:shadow-[0_24px_60px_-30px_rgba(23,20,15,0.45)] transition-shadow duration-300"
              >
                <Portrait
                  m={m}
                  sizes="(min-width: 1024px) 300px, (min-width: 640px) 50vw, 100vw"
                  className="aspect-[4/5]"
                />
                <div className="flex flex-col flex-1 p-6 border-t border-[var(--stone-deep)]">
                  <h3 className="font-display text-2xl text-[var(--bedrock)] leading-tight">{m.name}</h3>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--ochre)] mt-2">
                    {m.role}
                  </p>
                  <div className="mt-5 pt-5 border-t border-[var(--stone-deep)] flex gap-3">
                    <QuoteMark className="w-4 shrink-0 mt-1 text-[var(--moss)]/60" />
                    <p className="font-display italic text-[15px] leading-relaxed text-[var(--bedrock)]/70">
                      {m.quote}
                    </p>
                  </div>
                </div>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
