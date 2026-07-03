"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Bot, Code2, Megaphone, Search } from "lucide-react";
import PremiumServiceCard from "@/components/PremiumServiceCard";

const services = [
  {
    href: "/services/ai-marketing",
    title: "AI Marketing Strategy",
    description: "AI-assisted campaign planning, automation opportunities, customer journey mapping, and growth experiments.",
    image: "/images/services/ai-marketing.png",
    quoteHref: "/contact?service=ai-marketing-strategy",
    price: "Custom package",
    icon: Bot,
    bullets: ["AI opportunity audit", "Campaign roadmap", "Automation ideas"]
  },
  {
    href: "/services/seo",
    title: "SEO Optimization",
    description: "Keyword research, technical fixes, on-page improvements, and content recommendations for organic growth.",
    image: "/images/services/seo.jpg",
    quoteHref: "/contact?service=seo-optimization",
    price: "Custom package",
    icon: Search,
    bullets: ["Keyword research", "Technical review", "On-page fixes"]
  },
  {
    href: "/services/content-strategy",
    title: "Content Strategy",
    description: "A practical editorial system that connects brand goals, audience intent, and search opportunities.",
    image: "/images/services/content-strategy.jpg",
    quoteHref: "/contact?service=content-strategy",
    price: "Custom package",
    icon: Megaphone,
    bullets: ["Content pillars", "Calendar planning", "Distribution guidance"]
  },
  {
    href: "/services/web-design",
    title: "Web Design",
    description: "Responsive landing pages and websites designed to feel premium, load fast, and support conversion.",
    image: "/images/services/web-design.png",
    quoteHref: "/contact?service=web-design",
    price: "Custom package",
    icon: Code2,
    bullets: ["Responsive layouts", "Conversion structure", "Modern visual system"]
  }
];

export default function ServicesPage() {
  return (
    <section className="px-5 py-12 md:py-14 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mx-auto max-w-7xl"
      >
        <span className="text-sm font-semibold uppercase tracking-[0.22em] text-rojal-gold">Services</span>
        <div className="mt-4 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div>
            <h1 className="font-heading text-4xl font-bold text-white sm:text-5xl">My Services</h1>
            <p className="mt-4 max-w-2xl text-rojal-muted">
              Strategy, search, content, and web design services shaped for modern digital growth.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex min-h-11 w-fit items-center gap-2 rounded-md bg-rojal-gold px-5 py-3 text-sm font-semibold text-black transition md:hover:shadow-gold active:scale-[0.98]"
          >
            Book Consultation <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {services.map((service) => (
            <PremiumServiceCard key={service.href} service={service} />
          ))}
        </div>
      </motion.div>
    </section>
  );
}
