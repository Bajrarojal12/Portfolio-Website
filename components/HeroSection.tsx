"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Instagram, Linkedin } from "lucide-react";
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
    <section className="relative flex min-h-[76vh] items-center overflow-hidden bg-rojal-background px-5 pb-12 pt-10 md:min-h-[82vh] md:pb-14 md:pt-14 lg:px-8">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(245,166,35,0.11),transparent_36%)]" />
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="relative mx-auto max-w-5xl text-center"
      >
        <span className="inline-flex rounded-full border border-rojal-gold/40 px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-rojal-gold">
          AI Marketing Consultant & Web Designer
        </span>
        <h1 className="mt-6 font-heading text-3xl font-bold leading-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
          Hi, I&apos;m Rojal Bajracharya
        </h1>
        <div className="mx-auto mt-5 min-h-16 max-w-4xl text-[clamp(1.05rem,2vw,1.5rem)] font-medium leading-8 text-white">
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
        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <BookConsultationButton />
          <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.98 }}>
            <Link
              href="/services"
              className="inline-flex items-center justify-center rounded-md border border-rojal-gold px-5 py-3 text-sm font-semibold text-rojal-gold transition hover:bg-rojal-gold hover:text-black"
            >
              View My Work
            </Link>
          </motion.div>
        </div>
        <div className="mt-8 flex items-center justify-center gap-5">
          <Link aria-label="LinkedIn" href="https://www.linkedin.com" className="text-rojal-muted transition hover:text-rojal-gold">
            <Linkedin className="h-6 w-6" />
          </Link>
          <Link aria-label="Instagram" href="https://www.instagram.com" className="text-rojal-muted transition hover:text-rojal-gold">
            <Instagram className="h-6 w-6" />
          </Link>
        </div>
      </motion.div>
    </section>
  );
}
