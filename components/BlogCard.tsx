"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

type BlogCardProps = {
  category: string;
  title: string;
  date?: string;
  image?: string;
  imageAlt?: string;
};

export default function BlogCard({ category, title, date, image, imageAlt }: BlogCardProps) {
  return (
    <motion.article
      whileHover={{ y: -6, boxShadow: "0 0 28px rgba(245, 166, 35, 0.13)" }}
      className="group overflow-hidden rounded-lg border border-rojal-border bg-rojal-card transition-colors md:hover:border-rojal-gold"
    >
      <div className="relative h-44 overflow-hidden bg-[radial-gradient(circle_at_25%_20%,rgba(245,166,35,0.32),transparent_30%),linear-gradient(135deg,#191919,#2d2110,#0a0a0a)]">
        {image && (
          <img
            src={image}
            alt={imageAlt || `${title} cover image`}
            loading="lazy"
            className="h-full w-full object-cover opacity-80 transition duration-700 md:group-hover:scale-105"
            onError={(event) => {
              event.currentTarget.style.opacity = "0";
            }}
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
      </div>
      <div className="p-6">
        <div className="flex items-center justify-between gap-3">
          <span className="rounded-full border border-rojal-gold/40 px-3 py-1 text-xs font-semibold text-rojal-gold">
            {category}
          </span>
        </div>
        <h3 className="mt-5 font-heading text-xl font-semibold text-white">{title}</h3>
        {date && <p className="mt-3 text-sm text-rojal-muted">{date}</p>}
        <Link href="/blog" className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-bold uppercase tracking-[0.16em] text-rojal-gold">
          Read Article <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </motion.article>
  );
}
