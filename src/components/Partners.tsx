"use client";

import Reveal from "./Reveal";

type Partner = { name: string; logo?: string };

const PARTNERS: Partner[] = [
  { name: "Accenture", logo: "/partners/accenture.svg" },
  { name: "IBM", logo: "/partners/ibm.svg" },
  { name: "Tech Mahindra", logo: "/partners/techmahindra.svg" },
  { name: "GlobalLogic", logo: "/partners/globallogic.png" },
  { name: "Infomatrix" },
  { name: "Dell", logo: "/partners/dell.svg" },
  { name: "Deloitte", logo: "/partners/deloitte.svg" },
  { name: "Wipro", logo: "/partners/wipro.svg" },
  { name: "Cognizant", logo: "/partners/cognizant.svg" },
  { name: "Capgemini", logo: "/partners/capgemini.svg" },
];

const MORE: Partner = { name: "& many more" };

export default function Partners() {
  const loop = [...PARTNERS, MORE, ...PARTNERS, MORE];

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

        <div className="marquee flex w-max items-center gap-5 sm:gap-6">
          {loop.map((p, i) => (
            <div
              key={`${p.name}-${i}`}
              className="group h-24 w-44 sm:h-28 sm:w-56 shrink-0 rounded-2xl bg-white border border-[var(--stone-deep)] flex items-center justify-center px-7 select-none"
            >
              {p === MORE ? (
                <span className="font-display italic text-2xl text-[var(--bedrock)]/40 whitespace-nowrap">
                  {p.name}
                </span>
              ) : p.logo ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={p.logo}
                  alt={p.name}
                  loading="lazy"
                  className="max-h-10 sm:max-h-12 max-w-full object-contain grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 transition duration-300"
                />
              ) : (
                <span className="font-display text-2xl sm:text-3xl text-[var(--bedrock)]/50 group-hover:text-[var(--bedrock)] transition-colors duration-300">
                  {p.name}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .marquee {
          animation: marquee-scroll 45s linear infinite;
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
