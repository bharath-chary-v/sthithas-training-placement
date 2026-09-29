"use client";

import { useState, type FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Reveal from "./Reveal";

const CONTACT_EMAIL = "Sthithakoushalamtech@gmail.com";
const CONTACT_PHONE = "+91 73864 68158";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");
    const data = Object.fromEntries(new FormData(e.currentTarget));
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${CONTACT_EMAIL}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          ...data,
          _subject: `[Placements Enquiry] ${data.interest} — ${data.name}`,
          _replyto: data.email,
          _template: "table",
          _captcha: "false",
        }),
      });
      const json = await res.json();
      if (!res.ok || String(json.success) !== "true") {
        throw new Error(json.message || "Failed to send");
      }
      setSubmitted(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section id="contact" className="relative bg-[var(--navy)] text-[var(--stone)] py-20 lg:py-28 overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid lg:grid-cols-12 gap-14 lg:gap-20">
          <Reveal className="lg:col-span-5">
            <span className="font-mono text-xs uppercase tracking-[0.3em] text-[var(--ochre-bright)]">
              Start Here
            </span>
            <p className="mt-6 text-[var(--stone)]/65 leading-relaxed text-lg max-w-md">
              Tell us where you are and where you want to be. A member of our
              team will reach out to map your training and placement path.
            </p>

            <div className="mt-12 space-y-5">
              {[
                ["01", "Share your background & goal"],
                ["02", "We map the right training track"],
                ["03", "You train, we place"],
              ].map(([n, t]) => (
                <div key={n} className="flex items-center gap-4">
                  <span className="font-mono text-xs text-[var(--ochre-bright)]">{n}</span>
                  <span className="text-sm text-[var(--stone)]/75">{t}</span>
                </div>
              ))}
            </div>

            <div className="mt-12 pt-10 border-t border-[var(--stone)]/10 space-y-4">
              <a href={`mailto:${CONTACT_EMAIL}`} className="flex items-center gap-4 group">
                <span className="font-mono text-xs uppercase tracking-wider text-[var(--ochre-bright)] w-14">Email</span>
                <span className="text-[var(--stone)]/85 group-hover:text-[var(--stone)] transition-colors break-all">{CONTACT_EMAIL}</span>
              </a>
              <a href={`tel:${CONTACT_PHONE.replace(/\s/g, "")}`} className="flex items-center gap-4 group">
                <span className="font-mono text-xs uppercase tracking-wider text-[var(--ochre-bright)] w-14">Phone</span>
                <span className="text-[var(--stone)]/85 group-hover:text-[var(--stone)] transition-colors">{CONTACT_PHONE}</span>
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.15} className="lg:col-span-6 lg:col-start-7">
            <div className="relative bg-[var(--stone)] text-[var(--bedrock)] rounded-3xl p-8 sm:p-10">
              <AnimatePresence mode="wait">
                {!submitted ? (
                  <motion.form
                    key="form"
                    exit={{ opacity: 0, y: -10 }}
                    onSubmit={handleSubmit}
                    className="flex flex-col gap-5"
                  >
                    <div className="grid sm:grid-cols-2 gap-5">
                      <Field label="Full name" name="name" required />
                      <Field label="Phone number" name="phone" type="tel" required />
                    </div>
                    <Field label="Email address" name="email" type="email" required />
                    <div>
                      <label className="text-xs font-mono uppercase tracking-wider text-[var(--bedrock)]/50">
                        Area of interest
                      </label>
                      <select
                        name="interest"
                        required
                        className="mt-2 w-full bg-transparent border-b border-[var(--stone-deep)] py-2.5 focus:border-[var(--ochre)] outline-none transition-colors"
                      >
                        <option value="">Select a track</option>
                        <option>IT Training & Placement</option>
                        <option>Non-IT Training & Placement</option>
                        <option>Skilled / Unskilled Employment</option>
                        <option>Not sure yet — need guidance</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-xs font-mono uppercase tracking-wider text-[var(--bedrock)]/50">
                        Message (optional)
                      </label>
                      <textarea
                        name="message"
                        rows={3}
                        className="mt-2 w-full bg-transparent border-b border-[var(--stone-deep)] py-2.5 focus:border-[var(--ochre)] outline-none transition-colors resize-none"
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={loading}
                      className="mt-3 rounded-full bg-[var(--bedrock)] text-[var(--stone)] py-3.5 font-medium hover:bg-[var(--ochre)] hover:text-[var(--bedrock)] transition-colors duration-300 disabled:opacity-60"
                    >
                      {loading ? "Sending..." : "Request a Callback"}
                    </button>
                    {error && (
                      <p className="text-sm text-red-700">
                        {error} Please try again or email us at {CONTACT_EMAIL}.
                      </p>
                    )}
                  </motion.form>
                ) : (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="flex flex-col items-start py-10"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.1, type: "spring", stiffness: 200, damping: 14 }}
                      className="h-14 w-14 rounded-full bg-[var(--moss)] text-[var(--cream)] flex items-center justify-center mb-6"
                    >
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                        <path d="M4 12.5L9 18L20 6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </motion.div>
                    <h3 className="font-display text-2xl mb-2">Request received.</h3>
                    <p className="text-[var(--bedrock)]/65">
                      Our team will get back to you shortly to plan your training and placement path.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  type = "text",
  required = false,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="text-xs font-mono uppercase tracking-wider text-[var(--bedrock)]/50">
        {label}
      </label>
      <input
        name={name}
        type={type}
        required={required}
        className="mt-2 w-full bg-transparent border-b border-[var(--stone-deep)] py-2.5 focus:border-[var(--ochre)] outline-none transition-colors"
      />
    </div>
  );
}
