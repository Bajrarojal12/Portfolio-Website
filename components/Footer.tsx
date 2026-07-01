"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUp, Instagram, Linkedin, Mail } from "lucide-react";
import { useEffect, useState } from "react";

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/#portfolio", label: "Portfolio" },
  { href: "/testimonials", label: "Testimonials" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" }
];

const socialLinks = [
  { href: "https://www.linkedin.com", label: "LinkedIn", icon: Linkedin },
  { href: "https://www.instagram.com", label: "Instagram", icon: Instagram }
];

const tagline = "Growing Brands Through AI & Strategy";

export default function Footer() {
  const [typedTagline, setTypedTagline] = useState("");

  useEffect(() => {
    let index = 0;
    const interval = window.setInterval(() => {
      setTypedTagline(tagline.slice(0, index + 1));
      index = index >= tagline.length ? 0 : index + 1;
    }, 85);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <motion.footer
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="relative overflow-hidden border-t border-white/10 bg-rojal-background"
    >
      <div className="absolute inset-0 footer-gradient opacity-90" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(245,166,35,0.14),transparent_34%)]" />
      <div className="relative h-px w-full bg-gradient-to-r from-transparent via-rojal-gold to-transparent opacity-80" />

      <div className="relative mx-auto grid max-w-7xl gap-10 px-5 py-12 sm:grid-cols-2 lg:grid-cols-[1.25fr_0.9fr_0.9fr_0.7fr] lg:px-8">
        <div>
          <motion.div
            whileHover={{ y: -3, scale: 1.05, filter: "drop-shadow(0 0 14px rgba(245, 166, 35, 0.42))" }}
            transition={{ type: "spring", stiffness: 300, damping: 18 }}
            className="inline-flex"
          >
            <Link href="/" aria-label="Rojal Bajracharya home" className="inline-flex items-center">
              <Image
                src="/images/logo.png"
                alt="Rojal Bajracharya Logo"
                width={104}
                height={38}
                className="object-contain"
              />
            </Link>
          </motion.div>
          <p className="mt-5 min-h-6 max-w-sm text-sm font-medium leading-6 text-rojal-muted">
            {typedTagline}
            <motion.span
              animate={{ opacity: [0, 1, 0] }}
              transition={{ duration: 0.8, repeat: Infinity }}
              className="text-rojal-gold"
            >
              |
            </motion.span>
          </p>
          <p className="mt-4 max-w-sm text-sm leading-6 text-rojal-muted">
            Premium AI marketing, SEO, content strategy, and web design for businesses ready to grow with clarity.
          </p>
        </div>

        <div>
          <h3 className="font-heading text-sm font-semibold uppercase tracking-[0.22em] text-rojal-gold">Quick Links</h3>
          <div className="mt-5 grid gap-3">
            {quickLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="group relative w-fit text-sm text-rojal-muted transition hover:text-white"
              >
                {link.label}
                <span className="absolute -bottom-1 left-1/2 h-0.5 w-0 -translate-x-1/2 rounded-full bg-rojal-gold transition-all duration-300 group-hover:w-full" />
              </Link>
            ))}
          </div>
        </div>

        <div>
          <h3 className="font-heading text-sm font-semibold uppercase tracking-[0.22em] text-rojal-gold">Social</h3>
          <div className="mt-5 grid gap-3">
            {socialLinks.map((social) => {
              const Icon = social.icon;

              return (
                <motion.a
                  key={social.label}
                  href={social.href}
                  whileHover={{ x: 4, color: "#F5A623" }}
                  className="inline-flex w-fit items-center gap-3 text-sm text-rojal-muted transition hover:text-rojal-gold"
                >
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-rojal-border bg-black/25">
                    <Icon className="h-4 w-4" />
                  </span>
                  {social.label}
                </motion.a>
              );
            })}
          </div>
        </div>

        <div>
          <h3 className="font-heading text-sm font-semibold uppercase tracking-[0.22em] text-rojal-gold">Contact</h3>
          <Link
            href="mailto:growwithrojal@gmail.com"
            className="mt-5 inline-flex items-center gap-3 break-all text-sm text-rojal-muted transition hover:text-rojal-gold"
          >
            <Mail className="h-4 w-4 shrink-0" />
            growwithrojal@gmail.com
          </Link>
          <motion.button
            aria-label="Back to top"
            whileHover={{ scale: 1.12, boxShadow: "0 0 24px rgba(245, 166, 35, 0.42)" }}
            whileTap={{ scale: 0.96 }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="mt-7 inline-flex h-11 w-11 items-center justify-center rounded-md border border-rojal-gold/40 bg-rojal-gold/10 text-rojal-gold transition hover:border-rojal-gold"
          >
            <ArrowUp className="h-5 w-5" />
          </motion.button>
        </div>
      </div>

      <div className="relative border-t border-white/10 px-5 py-5 text-center text-xs text-rojal-muted">
        © 2025 Rojal Bajracharya. All rights reserved.
      </div>
    </motion.footer>
  );
}
