"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import BookConsultationButton from "./BookConsultationButton";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/#portfolio", label: "Portfolio" },
  { href: "/testimonials", label: "Testimonials" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" }
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-rojal-background/70 shadow-[0_10px_40px_rgba(0,0,0,0.22)] backdrop-blur-2xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3.5 lg:px-8">
        <motion.div
          whileHover={{ y: -2, scale: 1.04, filter: "drop-shadow(0 0 14px rgba(245, 166, 35, 0.45))" }}
          transition={{ type: "spring", stiffness: 300, damping: 18 }}
        >
          <Link href="/" aria-label="Rojal Bajracharya home" className="flex items-center">
            <Image
              src="/images/logo.png"
              alt="Rojal Bajracharya Logo"
              width={120}
              height={40}
              className="object-contain"
              priority
            />
          </Link>
        </motion.div>

        <div className="hidden items-center gap-6 md:flex lg:gap-8">
          {links.map((link) => {
            const active = pathname === link.href;
            return (
              <motion.div key={link.href} whileHover={{ y: -2 }} transition={{ type: "spring", stiffness: 320, damping: 18 }}>
                <Link
                  href={link.href}
                  className={`group relative rounded-md px-2 py-2 text-sm font-medium transition ${
                    active ? "text-rojal-gold" : "text-white hover:text-rojal-gold"
                  }`}
                >
                  <span className="relative z-10">{link.label}</span>
                  <span className="absolute inset-0 scale-95 rounded-md bg-rojal-gold/0 opacity-0 transition duration-300 group-hover:scale-100 group-hover:bg-rojal-gold/10 group-hover:opacity-100" />
                  <span
                    className={`absolute bottom-0 left-1/2 h-0.5 -translate-x-1/2 rounded-full bg-rojal-gold transition-all duration-300 ease-out ${
                      active ? "w-[calc(100%-1rem)]" : "w-0 group-hover:w-[calc(100%-1rem)]"
                    }`}
                  />
                </Link>
              </motion.div>
            );
          })}
        </div>

        <div className="hidden md:block">
          <BookConsultationButton className="px-4 py-2" />
        </div>

        <button
          aria-label="Toggle menu"
          onClick={() => setOpen((value) => !value)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-rojal-border text-white md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-rojal-border bg-rojal-card md:hidden"
          >
            <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-4">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="rounded-md border border-transparent px-3 py-3 text-sm font-medium text-white transition hover:border-rojal-gold/30 hover:bg-rojal-background hover:text-rojal-gold hover:shadow-gold"
                >
                  {link.label}
                </Link>
              ))}
              <BookConsultationButton className="mt-2 w-full" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
