"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, BookOpen, CalendarDays, Clock3 } from "lucide-react";

const articles = [
  {
    category: "SEO Strategy",
    title: "SEO Foundations & Semantic Search Dominance",
    excerpt:
      "Why legacy keyword stuffing is obsolete and how context-driven semantic clusters are winning modern search results.",
    date: "May 2026",
    read: "5 min read"
  },
  {
    category: "Content Strategy",
    title: "The Dynamic Funnel: Content Automation Scale",
    excerpt:
      "Building localized, contextually accurate marketing systems to scale content output across channels while preserving brand voice.",
    date: "April 2026",
    read: "6 min read"
  }
];

export default function BlogPage() {
  return (
    <section className="px-5 py-20 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mx-auto max-w-7xl"
      >
        <div className="text-center">
          <span className="inline-flex rounded-full border border-rojal-gold/40 px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-rojal-gold">
            Published Thoughts // 2026
          </span>
          <h1 className="mt-5 font-heading text-4xl font-bold text-white sm:text-6xl">
            The <span className="text-rojal-gold">Growth</span> Blog
          </h1>
          <div className="mx-auto mt-5 h-1 w-12 rounded-full bg-rojal-gold" />
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-6 text-rojal-muted">
            Exploring intersections of artificial intelligence models, semantic organic search optimization, local lead capture workflows, and Kathmandu e-commerce tactics.
          </p>
        </div>

        <motion.article
          whileHover={{ y: -6, boxShadow: "0 0 34px rgba(245, 166, 35, 0.12)" }}
          className="mt-14 grid overflow-hidden rounded-2xl border border-rojal-border bg-rojal-card md:grid-cols-[0.42fr_0.58fr]"
        >
          <div className="flex min-h-72 flex-col items-center justify-center bg-rojal-gold p-8 text-center text-black">
            <BookOpen className="h-12 w-12" />
            <span className="mt-8 text-xs font-bold uppercase tracking-[0.22em]">Featured Briefing</span>
            <h2 className="mt-3 font-heading text-3xl font-bold">Rojal Bajracharya&apos;s Growth Desk</h2>
          </div>
          <div className="flex min-h-72 flex-col justify-center p-8">
            <div className="flex flex-wrap items-center gap-4 text-xs uppercase tracking-[0.18em] text-rojal-muted">
              <span className="font-bold text-rojal-gold">AI Marketing</span>
              <span className="inline-flex items-center gap-1"><CalendarDays className="h-3.5 w-3.5" /> June 2026</span>
              <span className="inline-flex items-center gap-1"><Clock3 className="h-3.5 w-3.5" /> 4 min read</span>
            </div>
            <h2 className="mt-6 font-heading text-3xl font-bold text-white">
              Synthesizing AI in Digital Campaigns: A 2026 Shift
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-6 text-rojal-muted">
              Unpacking the synergy of generative models and customer behavior analytics to form high-conversion marketing matrices that automate lead pipelines and personalize outreach.
            </p>
            <Link href="/blog" className="mt-8 inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.18em] text-rojal-gold">
              Access Full Brief <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </motion.article>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {articles.map((article) => (
            <motion.article
              key={article.title}
              whileHover={{ y: -6, boxShadow: "0 0 28px rgba(245, 166, 35, 0.1)" }}
              className="rounded-2xl border border-rojal-border bg-rojal-card"
            >
              <div className="p-7">
                <div className="flex flex-wrap items-center gap-4 text-xs uppercase tracking-[0.18em] text-rojal-muted">
                  <span className="font-bold text-rojal-gold">{article.category}</span>
                  <span className="inline-flex items-center gap-1"><CalendarDays className="h-3.5 w-3.5" /> {article.date}</span>
                  <span className="inline-flex items-center gap-1"><Clock3 className="h-3.5 w-3.5" /> {article.read}</span>
                </div>
                <h2 className="mt-6 font-heading text-2xl font-bold text-white">{article.title}</h2>
                <p className="mt-4 text-sm leading-6 text-rojal-muted">{article.excerpt}</p>
              </div>
              <div className="border-t border-rojal-border p-7">
                <Link href="/blog" className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.18em] text-rojal-gold">
                  Read Article <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
