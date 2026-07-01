"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Bot, Code2, Megaphone, Search } from "lucide-react";

const services = [
  {
    href: "/services/ai-marketing",
    title: "AI Marketing Strategy",
    description: "AI-assisted campaign planning, automation opportunities, customer journey mapping, and growth experiments.",
    image: "/images/services/ai-marketing.png",
    price: "Custom package",
    icon: Bot,
    bullets: ["AI opportunity audit", "Campaign roadmap", "Automation ideas"]
  },
  {
    href: "/services/seo",
    title: "SEO Optimization",
    description: "Keyword research, technical fixes, on-page improvements, and content recommendations for organic growth.",
    image: "/images/services/seo.jpg",
    price: "Custom package",
    icon: Search,
    bullets: ["Keyword research", "Technical review", "On-page fixes"]
  },
  {
    href: "/services/content-strategy",
    title: "Content Strategy",
    description: "A practical editorial system that connects brand goals, audience intent, and search opportunities.",
    image: "/images/services/content-strategy.jpg",
    price: "Custom package",
    icon: Megaphone,
    bullets: ["Content pillars", "Calendar planning", "Distribution guidance"]
  },
  {
    href: "/services/web-design",
    title: "Web Design",
    description: "Responsive landing pages and websites designed to feel premium, load fast, and support conversion.",
    image: "/images/services/web-design.png",
    price: "Custom package",
    icon: Code2,
    bullets: ["Responsive layouts", "Conversion structure", "Modern visual system"]
  }
];

function ServiceVisualCard({ service }: { service: (typeof services)[number] }) {
  const Icon = service.icon;

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      whileHover="hover"
      className="group relative min-h-[460px] overflow-hidden rounded-2xl border border-rojal-border bg-rojal-card shadow-black/30 transition-colors hover:border-rojal-gold hover:shadow-gold"
    >
      <Image
        src={service.image}
        alt={`${service.title} visual`}
        fill
        sizes="(max-width: 768px) 100vw, 50vw"
        className="object-cover transition duration-700 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent transition duration-500 group-hover:from-black/95 group-hover:via-black/70 group-hover:to-black/10" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_100%,rgba(245,166,35,0),transparent_40%)] transition duration-500 group-hover:bg-[radial-gradient(circle_at_50%_100%,rgba(245,166,35,0.24),transparent_48%)]" />

      <div className="relative z-10 flex h-full min-h-[460px] flex-col justify-end p-6 sm:p-7">
        <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-md border border-rojal-gold/50 bg-black/45 text-rojal-gold backdrop-blur transition group-hover:bg-rojal-gold group-hover:text-black">
          <Icon className="h-6 w-6" />
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <h2 className="font-heading text-2xl font-semibold text-white">{service.title}</h2>
          <span className="rounded-full border border-rojal-gold/40 bg-black/40 px-3 py-1 text-xs font-semibold text-rojal-gold">
            {service.price}
          </span>
        </div>

        <motion.div
          variants={{
            hover: { y: -10, opacity: 1 }
          }}
          initial={{ y: 22, opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="mt-4 opacity-100 md:opacity-0 md:group-hover:opacity-100"
        >
          <p className="max-w-xl text-sm leading-6 text-white/82">{service.description}</p>
          <ul className="space-y-2 text-sm text-white/85">
            {service.bullets.map((bullet) => (
              <li key={bullet} className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-rojal-gold" />
                {bullet}
              </li>
            ))}
          </ul>
          <Link
            href={service.href}
            className="mt-5 inline-flex items-center gap-2 rounded-md border border-white/20 bg-black/35 px-4 py-2 text-sm font-semibold text-white backdrop-blur transition hover:border-rojal-gold hover:text-rojal-gold"
          >
            Read More <ArrowRight className="h-4 w-4" />
          </Link>
        </motion.div>
      </div>
    </motion.article>
  );
}

export default function ServicesPage() {
  return (
    <section className="px-5 py-20 lg:px-8">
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
            className="inline-flex w-fit items-center gap-2 rounded-md bg-rojal-gold px-5 py-3 text-sm font-semibold text-black transition hover:shadow-gold"
          >
            Book Consultation <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {services.map((service) => (
            <ServiceVisualCard key={service.href} service={service} />
          ))}
        </div>
      </motion.div>
    </section>
  );
}
