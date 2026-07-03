"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { portfolioItems } from "@/lib/portfolio-data";

export default function PortfolioPage() {
  return (
    <section className="px-5 py-12 md:py-14 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mx-auto max-w-7xl"
      >
        <div className="max-w-3xl">
          <span className="inline-flex rounded-full border border-rojal-gold/40 px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-rojal-gold">
            Selected Work // Portfolio
          </span>
          <h1 className="mt-5 font-heading text-4xl font-bold leading-tight text-white sm:text-6xl">
            Portfolio <span className="text-rojal-gold">Highlights</span>
          </h1>
          <p className="mt-5 text-sm leading-7 text-rojal-muted sm:text-base">
            Explore strategy, design, and optimization work built to turn digital attention into qualified leads.
          </p>
        </div>

        <div className="mt-10 grid auto-rows-[240px] gap-5 md:grid-cols-6">
          {portfolioItems.map((item, index) => {
            const Icon = item.icon;
            const featured = index === 0;

            return (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                whileHover={{ y: -8, boxShadow: "0 0 34px rgba(245, 166, 35, 0.16)" }}
                transition={{ type: "spring", stiffness: 240, damping: 22 }}
                className={`group relative overflow-hidden rounded-2xl border border-rojal-border bg-rojal-card ${
                  featured ? "md:col-span-4 md:row-span-2" : "md:col-span-2 md:row-span-1"
                }`}
              >
                {/*
                  Image generation prompt:
                  {item.imagePrompt}
                */}
                <img
                  src={item.image}
                  alt={item.imageAlt}
                  loading={index === 0 ? "eager" : "lazy"}
                  className="absolute inset-0 h-full w-full object-cover opacity-80 transition duration-700 md:group-hover:scale-105"
                  onError={(event) => {
                    event.currentTarget.style.opacity = "0";
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/55 to-black/10" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_15%,rgba(245,166,35,0.22),transparent_38%)] opacity-0 transition duration-500 md:group-hover:opacity-100" />

                <div className="relative z-10 flex h-full flex-col justify-end p-5 sm:p-7">
                  <div className="mb-auto flex h-12 w-12 items-center justify-center rounded-md border border-rojal-gold/45 bg-black/40 text-rojal-gold backdrop-blur">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="text-xs font-semibold uppercase tracking-[0.22em] text-rojal-gold">{item.category}</span>
                  <h2 className={`${featured ? "text-3xl sm:text-4xl" : "text-2xl"} mt-3 font-heading font-bold text-white`}>
                    {item.title}
                  </h2>
                  <p className="mt-4 max-w-2xl text-sm leading-6 text-rojal-muted">{item.description}</p>
                </div>
              </motion.article>
            );
          })}
        </div>

        <div className="mt-10 rounded-2xl border border-rojal-gold/40 bg-rojal-gold/[0.08] p-6 sm:flex sm:items-center sm:justify-between sm:gap-6">
          <div>
            <h2 className="font-heading text-2xl font-semibold text-white">Need a portfolio-grade growth system?</h2>
            <p className="mt-2 text-sm leading-6 text-rojal-muted">
              Let&apos;s map the strategy, pages, and assets your brand needs to convert attention into action.
            </p>
          </div>
          <Link
            href="/contact?service=15-min-call"
            className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-md bg-rojal-gold px-5 py-3 text-sm font-semibold text-black transition md:hover:shadow-gold active:scale-[0.98] sm:mt-0"
          >
            Start a Project <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </motion.div>
    </section>
  );
}
