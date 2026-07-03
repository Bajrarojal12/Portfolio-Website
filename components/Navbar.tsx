"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useEffect, useState } from "react";
import BookConsultationButton from "./BookConsultationButton";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/testimonials", label: "Testimonials" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" }
];

const mobileLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" }
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const storedTheme = window.localStorage.getItem("rojal-theme");
    const nextTheme = storedTheme === "light" ? "light" : "dark";
    setTheme(nextTheme);
    document.documentElement.classList.toggle("light", nextTheme === "light");
  }, []);

  function toggleTheme() {
    const nextTheme = theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    window.localStorage.setItem("rojal-theme", nextTheme);
    document.documentElement.classList.toggle("light", nextTheme === "light");
  }

  const ThemeIcon = theme === "dark" ? Sun : Moon;

  return (
    <header className="sticky top-0 z-50 px-3 pt-3">
      <nav className="mx-auto flex max-w-7xl items-center justify-between rounded-full border border-rojal-border/80 bg-rojal-card/70 px-4 py-2.5 shadow-[0_18px_60px_rgba(0,0,0,0.22)] backdrop-blur-2xl lg:px-5">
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

        <div className="hidden items-center gap-3 md:flex">
          <button
            type="button"
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            onClick={toggleTheme}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-rojal-border bg-rojal-background/70 text-rojal-muted transition hover:border-rojal-gold hover:text-rojal-gold"
          >
            <ThemeIcon className="h-5 w-5" />
          </button>
          <BookConsultationButton className="rounded-full px-5 py-2.5" />
        </div>

        <button
          aria-label="Toggle menu"
          onClick={() => setOpen((value) => !value)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-rojal-border text-white transition active:scale-95 md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {open && (
        <motion.div
          initial={{ opacity: 0, y: -14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -14 }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[80] overflow-y-auto bg-rojal-background/98 px-4 py-4 backdrop-blur-2xl md:hidden"
        >
          <div className="flex items-center justify-between">
            <Link href="/" aria-label="Rojal Bajracharya home" onClick={() => setOpen(false)} className="flex items-center">
              <Image
                src="/images/logo.png"
                alt="Rojal Bajracharya Logo"
                width={96}
                height={34}
                className="object-contain"
                priority
              />
            </Link>
            <button
              aria-label="Close menu"
              onClick={() => setOpen(false)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-rojal-gold/40 bg-rojal-gold/10 text-rojal-gold transition active:scale-95"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <nav className="mt-8 flex flex-col gap-2">
            {mobileLinks.map((link, index) => {
              const active = pathname === link.href;
              const serial = String(index + 1).padStart(2, "0");

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={`group relative flex min-h-[54px] items-center gap-3 overflow-hidden rounded-xl border border-white/10 px-4 py-3 font-heading text-[clamp(1.25rem,6vw,1.75rem)] font-black uppercase tracking-wide transition duration-300 active:scale-[0.985] ${
                    active
                      ? "border-rojal-gold/45 bg-rojal-gold/10 text-rojal-gold shadow-[0_0_24px_rgba(245,166,35,0.12)]"
                      : "text-white active:border-rojal-gold/35 active:bg-rojal-gold/10"
                  }`}
                >
                  <span className="w-7 shrink-0 text-[10px] font-bold tracking-[0.24em] text-rojal-gold">{serial}</span>
                  <span className="relative">
                    {link.label}
                    <span
                      className={`absolute -bottom-1 left-1/2 h-0.5 -translate-x-1/2 rounded-full bg-rojal-gold transition-all duration-300 ${
                        active ? "w-full" : "w-0 group-focus-visible:w-full group-active:w-full"
                      }`}
                    />
                  </span>
                  <span
                    className={`ml-auto text-xl text-rojal-gold transition duration-300 ${
                      active
                        ? "translate-x-0 opacity-100"
                        : "translate-x-2 opacity-45 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 group-active:translate-x-0 group-active:opacity-100"
                    }`}
                  >
                    {"\u2197"}
                  </span>
                </Link>
              );
            })}
          </nav>

          <div className="mt-7">
            <button
              type="button"
              onClick={toggleTheme}
              className="mb-3 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-rojal-border bg-rojal-card text-sm font-semibold text-rojal-muted transition active:scale-[0.98]"
            >
              <ThemeIcon className="h-4 w-4 text-rojal-gold" />
              {theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"}
            </button>
            <BookConsultationButton className="min-h-12 w-full justify-center" />
          </div>
        </motion.div>
      )}
    </header>
  );
}
