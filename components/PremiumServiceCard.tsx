"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, LucideIcon } from "lucide-react";
import { MouseEvent, useRef, useState } from "react";

export type PremiumService = {
  href: string;
  quoteHref: string;
  title: string;
  description: string;
  image: string;
  price?: string;
  icon: LucideIcon;
  bullets: string[];
};

export default function PremiumServiceCard({ service, compact = false }: { service: PremiumService; compact?: boolean }) {
  const cardRef = useRef<HTMLElement | null>(null);
  const [isRevealed, setIsRevealed] = useState(false);
  const Icon = service.icon;

  function handleMouseMove(event: MouseEvent<HTMLElement>) {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    card.style.setProperty("--mouse-x", `${event.clientX - rect.left}px`);
    card.style.setProperty("--mouse-y", `${event.clientY - rect.top}px`);
  }

  return (
    <motion.article
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onClick={(event) => {
        if ((event.target as HTMLElement).closest("a")) return;
        setIsRevealed(true);
      }}
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      whileHover="hover"
      tabIndex={0}
      onFocus={() => setIsRevealed(true)}
      className={`spotlight-card group relative overflow-hidden rounded-2xl bg-rojal-card shadow-black/30 ${
        compact ? "min-h-[390px]" : "min-h-[440px]"
      }`}
    >
      <Image
        src={service.image}
        alt={`${service.title} visual`}
        fill
        sizes={compact ? "(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw" : "(max-width: 768px) 100vw, 50vw"}
        className="object-cover transition duration-700 md:group-hover:scale-105"
      />
      <div
        className={`absolute inset-0 bg-gradient-to-t transition duration-500 ${
          isRevealed
            ? "from-black/95 via-black/76 to-black/20"
            : "from-black/90 via-black/36 to-transparent md:group-hover:from-black/95 md:group-hover:via-black/72 md:group-hover:to-black/10"
        }`}
      />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_100%,rgba(245,166,35,0),transparent_40%)] transition duration-500 md:group-hover:bg-[radial-gradient(circle_at_50%_100%,rgba(245,166,35,0.24),transparent_48%)]" />

      <div className={`relative z-10 flex h-full flex-col justify-end ${compact ? "min-h-[390px] p-5" : "min-h-[440px] p-5 sm:p-7"}`}>
        <div className="floating-icon mb-5 flex h-12 w-12 items-center justify-center rounded-md border border-rojal-gold/50 bg-black/45 text-rojal-gold backdrop-blur transition md:group-hover:bg-rojal-gold md:group-hover:text-black">
          <Icon className="h-5 w-5" />
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <h3 className="font-heading text-xl font-semibold text-white drop-shadow sm:text-2xl">{service.title}</h3>
          {service.price && (
            <span className="rounded-full border border-rojal-gold/40 bg-black/40 px-3 py-1 text-xs font-semibold text-rojal-gold">
              {service.price}
            </span>
          )}
        </div>

        <div
          className={`service-reveal mt-4 ${
            isRevealed
              ? "max-h-96 pointer-events-auto opacity-100"
              : "max-h-0 pointer-events-none opacity-0 md:pointer-events-auto md:group-hover:max-h-96 md:group-hover:opacity-100"
          }`}
        >
          <p className="text-sm leading-6 text-white/82">{service.description}</p>
          <ul className="mt-4 space-y-2 text-sm text-white/85">
            {service.bullets.map((bullet) => (
              <li key={bullet} className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-rojal-gold" />
                {bullet}
              </li>
            ))}
          </ul>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link
              href={service.href}
              className="inline-flex min-h-11 items-center gap-2 rounded-md border border-white/20 bg-black/35 px-4 py-2 text-sm font-semibold text-white backdrop-blur transition md:hover:border-rojal-gold md:hover:text-rojal-gold active:scale-[0.98]"
            >
              Read More <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href={service.quoteHref}
              className="inline-flex min-h-11 items-center gap-2 rounded-md bg-rojal-gold px-4 py-2 text-sm font-semibold text-black transition md:hover:shadow-gold active:scale-[0.98]"
            >
              Get a Quote <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
