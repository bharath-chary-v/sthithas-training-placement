"use client";

import Reveal from "./Reveal";

const PARTNERS = [
  "Accenture",
  "IBM",
  "TechM",
  "GlobalLogic",
  "Infomatrix",
  "Dell",
  "Deloitte",
  "Wipro",
  "Cognizant",
  "Capgemini",
  "& Others",
];

export default function Partners() {
  const loop = [...PARTNERS, ...PARTNERS];

  return (
    <section id="partners" className="relative bg-[var(--stone)] pt-24 lg:pt-32 pb-28 lg:pb-36 overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 lg:px-10 mb-14">
        <Reveal className="max-w-2xl">
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-[var(--ochre)]">
            Hiring Partners
          </span>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl leading-[1.05] mt-5 text-[var(--bedrock)] text-balance">
            Trusted by the companies doing the hiring.
          </h2>
        </Reveal>
      </div>

      <div className="relative border-y border-[var(--stone-deep)] py-10">
        <div className="pointer-events-none absolute inset-y-0 left-0 w-24 sm:w-40 bg-gradient-to-r from-[var(--stone)] to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-24 sm:w-40 bg-gradient-to-l from-[var(--stone)] to-transparent z-10" />

        <div className="marquee flex w-max gap-14 sm:gap-20">
          {loop.map((name, i) => (
            <span
              key={`${name}-${i}`}
              className="font-display text-3xl sm:text-5xl text-[var(--bedrock)]/25 hover:text-[var(--bedrock)] transition-colors duration-300 whitespace-nowrap select-none"
            >
              {name}
            </span>
          ))}
        </div>
      </div>

      <style>{`
        .marquee {
          animation: marquee-scroll 32s linear infinite;
        }
        .marquee:hover {
          animation-play-state: paused;
        }
        @keyframes marquee-scroll {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        @media (prefers-reduced-motion: reduce) {
          .marquee { animation: none; }
        }
      `}</style>
    </section>
  );
}
