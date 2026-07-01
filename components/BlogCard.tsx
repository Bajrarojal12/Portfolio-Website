"use client";

import { motion } from "framer-motion";

type BlogCardProps = {
  category: string;
  title: string;
  date?: string;
};

export default function BlogCard({ category, title, date }: BlogCardProps) {
  return (
    <motion.article
      whileHover={{ y: -6, boxShadow: "0 0 28px rgba(245, 166, 35, 0.13)" }}
      className="overflow-hidden rounded-lg border border-rojal-border bg-rojal-card transition-colors hover:border-rojal-gold"
    >
      <div className="h-44 bg-[radial-gradient(circle_at_25%_20%,rgba(245,166,35,0.7),transparent_30%),linear-gradient(135deg,#191919,#2d2110,#0a0a0a)]" />
      <div className="p-6">
        <div className="flex items-center justify-between gap-3">
          <span className="rounded-full border border-rojal-gold/40 px-3 py-1 text-xs font-semibold text-rojal-gold">
            {category}
          </span>
          <span className="rounded-full bg-rojal-gold px-3 py-1 text-xs font-bold text-black">
            Coming Soon
          </span>
        </div>
        <h3 className="mt-5 font-heading text-xl font-semibold text-white">{title}</h3>
        {date && <p className="mt-3 text-sm text-rojal-muted">{date}</p>}
      </div>
    </motion.article>
  );
}
