"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, LucideIcon } from "lucide-react";

type ServiceCardProps = {
  href: string;
  title: string;
  description: string;
  price?: string;
  icon: LucideIcon;
};

export default function ServiceCard({
  href,
  title,
  description,
  price,
  icon: Icon
}: ServiceCardProps) {
  return (
    <motion.div
      whileHover={{ y: -8, boxShadow: "0 0 32px rgba(245, 166, 35, 0.16)" }}
      transition={{ type: "spring", stiffness: 260, damping: 20 }}
      className="h-full rounded-lg border border-rojal-border bg-rojal-card p-6 transition-colors hover:border-rojal-gold"
    >
      <Link href={href} className="flex h-full flex-col">
        <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-md border border-rojal-gold/40 bg-rojal-gold/10 text-rojal-gold">
          <Icon className="h-6 w-6" />
        </div>
        <h3 className="font-heading text-xl font-semibold text-white">{title}</h3>
        <p className="mt-3 flex-1 text-sm leading-6 text-rojal-muted">{description}</p>
        {price && <p className="mt-5 text-sm font-semibold text-rojal-gold">{price}</p>}
        <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-rojal-gold">
          Learn More <ArrowRight className="h-4 w-4" />
        </span>
      </Link>
    </motion.div>
  );
}
