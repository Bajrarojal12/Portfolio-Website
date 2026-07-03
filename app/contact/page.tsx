"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Instagram, Linkedin, Mail, MapPin } from "lucide-react";
import { Suspense } from "react";
import BookConsultationButton from "@/components/BookConsultationButton";
import ContactForm from "@/components/ContactForm";

export default function ContactPage() {
  return (
    <section className="px-5 py-12 md:py-14 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mx-auto max-w-7xl"
      >
        <div className="rounded-lg border border-rojal-gold/50 bg-rojal-card p-8 shadow-gold sm:p-10">
          <h1 className="font-heading text-4xl font-bold text-white sm:text-5xl">Let&apos;s Work Together</h1>
          <p className="mt-4 max-w-2xl text-rojal-muted">
            Book a free consultation and let&apos;s map the next practical step for your digital growth.
          </p>
          <div className="mt-7">
            <BookConsultationButton>Book a Free Consultation</BookConsultationButton>
          </div>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="rounded-lg border border-rojal-border bg-rojal-card p-6">
            <h2 className="font-heading text-2xl font-semibold text-white">Contact Info</h2>
            <div className="mt-6 space-y-5 text-rojal-muted">
              <p className="flex items-center gap-3">
                <MapPin className="h-5 w-5 text-rojal-gold" />
                Kathmandu Nepal
              </p>
              <Link href="mailto:growwithrojal@gmail.com" className="flex items-center gap-3 transition hover:text-rojal-gold">
                <Mail className="h-5 w-5 text-rojal-gold" />
                growwithrojal@gmail.com
              </Link>
              <Link href="https://www.linkedin.com" className="flex items-center gap-3 transition hover:text-rojal-gold">
                <Linkedin className="h-5 w-5 text-rojal-gold" />
                LinkedIn
              </Link>
              <Link href="https://www.instagram.com" className="flex items-center gap-3 transition hover:text-rojal-gold">
                <Instagram className="h-5 w-5 text-rojal-gold" />
                Instagram
              </Link>
            </div>
          </div>

          <Suspense
            fallback={
              <div className="rounded-lg border border-rojal-border bg-rojal-card p-6">
                <div className="h-5 w-32 animate-pulse rounded bg-white/10" />
                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                  <div className="h-12 animate-pulse rounded bg-white/10" />
                  <div className="h-12 animate-pulse rounded bg-white/10" />
                </div>
                <div className="mt-5 h-12 animate-pulse rounded bg-white/10" />
                <div className="mt-5 h-40 animate-pulse rounded bg-white/10" />
              </div>
            }
          >
            <ContactForm />
          </Suspense>
        </div>
      </motion.div>
    </section>
  );
}
