"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, BarChart3, Code2, Download, Layers3, Sparkles } from "lucide-react";
import { useState } from "react";

const skills = ["AI Marketing", "SEO", "Content Strategy", "Web Design", "Social Media"];
const timeline = [
  "Completed an AI marketing course focused on modern campaign systems.",
  "Built core skills in SEO, content planning, and AI-assisted workflows.",
  "Started helping businesses shape clearer digital growth strategies.",
  "Open to freelance projects, consulting work, and collaborations."
];

const creatorStack = [
  {
    title: "UI/UX & Visual Designer",
    description: "Crafting high-fidelity layouts, responsive digital flows, and premium typography systems.",
    icon: Layers3,
    points: ["Typography hierarchy", "Responsive grid layouts", "High-fidelity interaction map"]
  },
  {
    title: "Frontend Builder",
    description: "Translating strategy into fast, polished interfaces with strong structure and clean content flow.",
    icon: Code2,
    points: ["Next.js app structure", "Tailwind utility design", "SEO-friendly markup"]
  },
  {
    title: "AI Marketing Strategist",
    description: "Deploying smart campaign systems, content plans, and AI-assisted workflows for practical growth.",
    icon: BarChart3,
    points: ["Campaign planning", "Content strategy", "Automation opportunities"]
  }
];

export default function AboutPage() {
  const [showProfileIntro, setShowProfileIntro] = useState(false);

  return (
    <section className="px-5 py-20 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center"
      >
        <motion.div
          whileHover={{ scale: 1.03, boxShadow: "0 0 42px rgba(245, 166, 35, 0.28)" }}
          transition={{ type: "spring", stiffness: 220, damping: 18 }}
          className="mx-auto aspect-square w-full max-w-[320px] rounded-full border-4 border-rojal-gold bg-rojal-card p-2 shadow-gold sm:max-w-[380px] md:max-w-[420px] lg:max-w-[448px]"
        >
          <AnimatePresence mode="wait">
            {!showProfileIntro ? (
              <motion.button
                key="profile-photo"
                type="button"
                aria-label="View Rojal Bajracharya profile summary"
                onClick={() => setShowProfileIntro(true)}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.25 }}
                className="group relative h-full w-full overflow-hidden rounded-full bg-rojal-background"
              >
                <Image
                  src="/images/profile.png"
                  alt="Rojal Bajracharya"
                  fill
                  sizes="(max-width: 640px) 320px, (max-width: 768px) 380px, (max-width: 1024px) 420px, 448px"
                  className="rounded-full object-cover transition duration-500 group-hover:scale-105"
                  priority
                />
                <span className="absolute inset-x-8 bottom-8 rounded-md border border-rojal-gold/40 bg-black/60 px-4 py-3 text-center text-xs font-semibold uppercase tracking-[0.2em] text-rojal-gold opacity-0 backdrop-blur-md transition duration-300 group-hover:opacity-100">
                  View Intro
                </span>
              </motion.button>
            ) : (
              <motion.div
                key="profile-intro"
                initial={{ opacity: 0, scale: 0.96, rotate: -1 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                exit={{ opacity: 0, scale: 0.96, rotate: 1 }}
                transition={{ duration: 0.25 }}
                className="flex h-full w-full flex-col justify-between rounded-full border border-rojal-border bg-rojal-background p-7 text-center sm:p-9"
              >
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-rojal-gold/50 bg-rojal-gold/10 text-rojal-gold">
                  <Sparkles className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="font-heading text-2xl font-bold text-white sm:text-3xl">Hi, I&apos;m Rojal</h2>
                  <p className="mx-auto mt-4 max-w-xs text-sm leading-6 text-rojal-muted sm:text-base sm:leading-7">
                    I help businesses in Nepal and beyond use AI, SEO, content, and thoughtful web design to grow with clarity.
                  </p>
                </div>
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setShowProfileIntro(false)}
                  className="mx-auto inline-flex items-center gap-2 rounded-md border border-rojal-gold px-4 py-2 text-sm font-semibold text-rojal-gold transition hover:bg-rojal-gold hover:text-black"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Go back
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        <div>
          <span className="text-sm font-semibold uppercase tracking-[0.22em] text-rojal-gold">Kathmandu, Nepal</span>
          <h1 className="mt-4 font-heading text-4xl font-bold text-white sm:text-6xl">
            About <span className="text-rojal-gold">Rojal</span>
          </h1>
          <p className="mt-6 text-lg leading-8 text-rojal-muted">
            I&apos;m Rojal Bajracharya, an AI Marketing Consultant and Web Designer based in Kathmandu, Nepal. I recently completed an AI marketing course and specialize in building data-driven strategies, SEO, content marketing, and AI-powered campaigns. I&apos;m open to freelance projects and collaborations.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            {skills.map((skill) => (
              <span key={skill} className="rounded-full border border-rojal-border bg-rojal-card px-4 py-2 text-sm text-white">
                {skill}
              </span>
            ))}
          </div>
          <motion.a
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.98 }}
            href="/resume/Rojal-Bajracharya-Resume.pdf"
            download="Rojal-Bajracharya-Resume.pdf"
            className="mt-8 inline-flex items-center gap-2 rounded-md bg-rojal-gold px-5 py-3 text-sm font-semibold text-black"
          >
            <Download className="h-4 w-4" />
            Download CV
          </motion.a>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mx-auto mt-24 max-w-7xl"
      >
        <div className="text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.28em] text-rojal-gold">My Full-Stack Toolkit</span>
          <h2 className="mt-4 font-heading text-3xl font-bold text-white sm:text-5xl">
            The Digital Creator <span className="text-rojal-gold">Stack</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-rojal-muted">
            A single point of contact for visual design, frontend structure, and AI-powered growth strategy.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {creatorStack.map((item) => {
            const Icon = item.icon;

            return (
              <motion.article
                key={item.title}
                whileHover={{ y: -8, boxShadow: "0 0 30px rgba(245, 166, 35, 0.14)" }}
                transition={{ type: "spring", stiffness: 240, damping: 20 }}
                className="rounded-2xl border border-rojal-border bg-rojal-card p-6"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-md border border-rojal-gold/40 bg-rojal-gold/10 text-rojal-gold">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-8 font-heading text-xl font-semibold text-white">{item.title}</h3>
                <p className="mt-4 text-sm leading-6 text-rojal-muted">{item.description}</p>
                <ul className="mt-8 space-y-2 border-t border-rojal-border pt-5 text-sm text-white/85">
                  {item.points.map((point) => (
                    <li key={point} className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-rojal-gold" />
                      {point}
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mx-auto mt-20 max-w-4xl"
      >
        <h2 className="font-heading text-3xl font-bold text-white">Learning Journey</h2>
        <div className="mt-8 space-y-5">
          {timeline.map((item, index) => (
            <div key={item} className="flex gap-4 rounded-lg border border-rojal-border bg-rojal-card p-5">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-rojal-gold text-sm font-bold text-black">
                {index + 1}
              </span>
              <p className="text-rojal-muted">{item}</p>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
