"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Instagram, Linkedin, MousePointer2, Sparkles, TrendingUp } from "lucide-react";
import { useEffect, useState } from "react";
import BookConsultationButton from "./BookConsultationButton";

const phrases = [
  "Through AI-Powered Marketing",
  "Through Full-Stack Web Design",
  "Through Technical SEO Dominance",
  "Through Intelligent Automations",
  "Through Custom AI Agents",
  "Through Scalable Organic Traffic"
];

export default function HeroSection() {
  const [typed, setTyped] = useState("");
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentPhrase = phrases[phraseIndex];
    const isComplete = typed === currentPhrase;
    const isEmpty = typed === "";

    const delay = isComplete && !isDeleting ? 1300 : isDeleting ? 36 : 64;
    const timeout = window.setTimeout(() => {
      if (isComplete && !isDeleting) {
        setIsDeleting(true);
        return;
      }

      if (isEmpty && isDeleting) {
        setIsDeleting(false);
        setPhraseIndex((current) => (current + 1) % phrases.length);
        return;
      }

      setTyped((current) =>
        isDeleting
          ? currentPhrase.slice(0, Math.max(0, current.length - 1))
          : currentPhrase.slice(0, current.length + 1)
      );
    }, delay);

    return () => window.clearTimeout(timeout);
  }, [typed, isDeleting, phraseIndex]);

  return (
    <section className="relative flex min-h-[76vh] items-center overflow-hidden bg-rojal-background px-5 pb-12 pt-10 md:min-h-[78vh] md:pb-14 md:pt-14 lg:px-8">
      <div className="absolute left-[12%] top-[8%] h-80 w-80 rounded-full bg-rojal-gold/10 blur-3xl" />
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="relative mx-auto grid w-full max-w-7xl items-center gap-10 lg:grid-cols-[0.95fr_1.05fr]"
      >
        <div className="text-center lg:text-left">
          <span className="inline-flex rounded-full border border-rojal-gold/40 px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-rojal-gold">
            AI Marketing Consultant & Web Designer
          </span>
          <h1 className="mt-6 font-heading text-3xl font-bold leading-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
            Hi, I&apos;m Rojal Bajracharya
          </h1>
          <div className="mx-auto mt-5 min-h-16 max-w-4xl text-[clamp(1.05rem,2vw,1.5rem)] font-medium leading-8 text-white lg:mx-0">
            <span>I Help Businesses Grow </span>
            <motion.span
              key={`${phraseIndex}-${typed}`}
              initial={{ opacity: 0.55 }}
              animate={{ opacity: 1 }}
              className="font-bold text-rojal-gold"
            >
              {typed}
            </motion.span>
            <motion.span
              animate={{ opacity: [0, 1, 0] }}
              transition={{ duration: 0.8, repeat: Infinity }}
              className="font-bold text-rojal-gold"
            >
              |
            </motion.span>
          </div>
          <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row lg:items-start">
            <BookConsultationButton />
            <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.98 }}>
              <Link
                href="/portfolio"
                className="inline-flex min-h-11 items-center justify-center rounded-md border border-rojal-gold px-5 py-3 text-sm font-semibold text-rojal-gold transition md:hover:bg-rojal-gold md:hover:text-black"
              >
                View My Work
              </Link>
            </motion.div>
          </div>
          <div className="mt-8 flex items-center justify-center gap-5 lg:justify-start">
            <Link aria-label="LinkedIn" href="https://www.linkedin.com" className="text-rojal-muted transition md:hover:text-rojal-gold">
              <Linkedin className="h-6 w-6" />
            </Link>
            <Link aria-label="Instagram" href="https://www.instagram.com" className="text-rojal-muted transition md:hover:text-rojal-gold">
              <Instagram className="h-6 w-6" />
            </Link>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96, rotateX: 8 }}
          animate={{ opacity: 1, scale: 1, rotateX: 0 }}
          transition={{ duration: 0.8, delay: 0.12, ease: "easeOut" }}
          className="relative mx-auto aspect-video w-full max-w-2xl rounded-[1.5rem] border border-rojal-gold/30 bg-gradient-to-br from-white/10 via-rojal-card to-black p-3 shadow-[0_0_70px_rgba(245,166,35,0.13)]"
        >
          <div className="absolute -inset-8 -z-10 rounded-full bg-rojal-gold/10 blur-3xl" />
          <div className="h-full overflow-hidden rounded-[1rem] border border-white/10 bg-[#070707]">
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
              <div className="flex gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-rojal-gold" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
              </div>
              <span className="text-[10px] font-bold uppercase tracking-[0.24em] text-rojal-muted">Growth OS</span>
            </div>
            <div className="grid h-[calc(100%-45px)] grid-cols-[0.8fr_1.2fr] gap-4 p-4">
              <div className="space-y-3">
                {[
                  ["SEO", "412%"],
                  ["AI Leads", "25+"],
                  ["Speed", "3.1s"]
                ].map(([label, value]) => (
                  <motion.div
                    key={label}
                    whileHover={{ x: 4 }}
                    className="rounded-xl border border-white/10 bg-white/[0.04] p-3"
                  >
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-rojal-muted">{label}</p>
                    <p className="mt-1 font-heading text-2xl font-bold text-rojal-gold">{value}</p>
                  </motion.div>
                ))}
              </div>
              <div className="relative overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-[#1a1408] via-[#101010] to-[#050505] p-4">
                <div className="absolute inset-x-8 top-8 h-px bg-gradient-to-r from-transparent via-rojal-gold to-transparent" />
                <div className="absolute bottom-10 left-8 right-8 h-24 rounded-full border border-rojal-gold/30" />
                <div className="absolute bottom-14 left-16 right-12 h-16 rounded-full border border-cyan-300/20" />
                <div className="relative z-10 flex h-full flex-col justify-between">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-md bg-rojal-gold text-black">
                      <Sparkles className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-[0.18em] text-rojal-gold">AI Strategy</p>
                      <p className="text-sm text-white">Conversion cockpit</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="rounded-lg bg-black/35 p-3 backdrop-blur">
                      <TrendingUp className="h-5 w-5 text-rojal-gold" />
                      <p className="mt-3 text-xs text-rojal-muted">Organic scaling</p>
                    </div>
                    <div className="rounded-lg bg-black/35 p-3 backdrop-blur">
                      <MousePointer2 className="h-5 w-5 text-rojal-gold" />
                      <p className="mt-3 text-xs text-rojal-muted">Lead capture</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
