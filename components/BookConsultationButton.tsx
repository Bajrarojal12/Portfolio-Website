"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { CalendarCheck } from "lucide-react";

type BookConsultationButtonProps = {
  className?: string;
  children?: React.ReactNode;
  href?: string;
};

export default function BookConsultationButton({
  className = "",
  children = "Book a Consultation",
  href = "/contact?service=15-min-call"
}: BookConsultationButtonProps) {
  return (
    <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.98 }}>
      <Link
        href={href}
        className={`inline-flex items-center justify-center gap-2 rounded-md bg-rojal-gold px-5 py-3 text-sm font-semibold text-black transition hover:shadow-gold ${className}`}
      >
        <CalendarCheck className="h-4 w-4" />
        {children}
      </Link>
    </motion.div>
  );
}
