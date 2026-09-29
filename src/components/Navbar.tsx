"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

const LINKS = [
  { href: "/#what-we-do", label: "What We Do" },
  { href: "/about#why-sthitha", label: "Why Us" },
  { href: "/#lessons", label: "6 Years" },
  { href: "/about#leadership", label: "Leadership" },
  { href: "/#partners", label: "Partners" },
  { href: "/about", label: "About" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[var(--stone)]/90 backdrop-blur-md border-b border-[var(--stone-deep)]"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <nav className="mx-auto max-w-7xl px-6 lg:px-10 flex items-center justify-between h-20">
        <Link href="/" className="flex items-center gap-3 group">
          <Image
            src="/logo-sthithas.png"
            alt="Sthitha's"
            width={1219}
            height={758}
            priority
            className="h-14 w-auto"
          />
          <span className="hidden sm:block font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--ochre)] group-hover:tracking-[0.3em] transition-all duration-300">
            Training &amp; Placement
          </span>
        </Link>

        <div className="hidden lg:flex items-center gap-6 xl:gap-9">
          {LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`relative whitespace-nowrap font-medium text-sm transition-colors group ${
                pathname === l.href.split("#")[0] && l.href.includes("#") === false
                  ? "text-[var(--bedrock)]"
                  : "text-[var(--bedrock)]/75 hover:text-[var(--bedrock)]"
              }`}
            >
              {l.label}
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-[var(--ochre)] group-hover:w-full transition-all duration-300" />
            </Link>
          ))}
          <Link
            href="/contact"
            className="whitespace-nowrap rounded-full bg-[var(--bedrock)] text-[var(--stone)] text-sm font-medium px-5 py-2.5 hover:bg-[var(--ochre)] hover:text-[var(--bedrock)] transition-colors duration-300"
          >
            Get Placed
          </Link>
        </div>

        <button
          className="lg:hidden flex flex-col gap-1.5 p-2"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <motion.span
            animate={open ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
            className="block h-[2px] w-6 bg-[var(--bedrock)]"
          />
          <motion.span
            animate={open ? { opacity: 0 } : { opacity: 1 }}
            className="block h-[2px] w-6 bg-[var(--bedrock)]"
          />
          <motion.span
            animate={open ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
            className="block h-[2px] w-6 bg-[var(--bedrock)]"
          />
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden overflow-hidden bg-[var(--stone)] border-b border-[var(--stone-deep)]"
          >
            <div className="flex flex-col px-6 py-4 gap-4">
              {LINKS.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="text-base font-medium text-[var(--bedrock)]/80"
                >
                  {l.label}
                </Link>
              ))}
              <Link
                href="/contact"
                onClick={() => setOpen(false)}
                className="rounded-full bg-[var(--bedrock)] text-[var(--stone)] text-sm font-medium px-5 py-3 text-center"
              >
                Get Placed
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
