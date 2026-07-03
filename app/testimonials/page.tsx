"use client";

import { motion } from "framer-motion";
import { CheckCircle2, MessageSquarePlus, Quote, Send, Star } from "lucide-react";
import { FormEvent, useEffect, useState } from "react";

type Review = {
  name: string;
  role: string;
  company: string;
  initials: string;
  quote: string;
};

const defaultReviews: Review[] = [
  {
    name: "Saurav Karki",
    role: "SEO Strategist",
    company: "Organic Rank Nepal",
    initials: "SK",
    quote:
      "Rojal demonstrates a rare curiosity for AI automation. His campaigns are structured, semantic, and consistently deliver long-term value."
  },
  {
    name: "Alisha Shrestha",
    role: "Creative Director",
    company: "Prisma Creative Studio",
    initials: "AS",
    quote:
      "Collaborating with Rojal is an absolute breeze. He excels in structuring comprehensive content plans and injecting data-driven insights into strategy."
  },
  {
    name: "Prabin Bajracharya",
    role: "Founder",
    company: "Local Retail Nepal",
    initials: "PB",
    quote:
      "Rojal's understanding of social reach and AI techniques is exactly what modern businesses need to compete in crowded markets."
  },
  {
    name: "Deepak Sharma",
    role: "Marketing Director",
    company: "Heritage Trade",
    initials: "DS",
    quote:
      "Working with Rojal transformed our organic search visibility. The audits were clear, practical, and focused on real conversion outcomes."
  }
];

type ReviewState = "idle" | "success";

function getInitials(name: string) {
  return (
    name
      .split(" ")
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase())
      .join("") || "CR"
  );
}

export default function TestimonialsPage() {
  const [reviewState, setReviewState] = useState<ReviewState>("idle");
  const [reviews, setReviews] = useState<Review[]>(defaultReviews);

  useEffect(() => {
    const stored = window.localStorage.getItem("rojal-client-reviews");
    if (!stored) return;

    try {
      const savedReviews = JSON.parse(stored) as Review[];
      setReviews([...savedReviews, ...defaultReviews]);
    } catch {
      window.localStorage.removeItem("rojal-client-reviews");
    }
  }, []);

  function handleReviewSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const name = String(formData.get("name") || "").trim();
    const role = String(formData.get("role") || "").trim();
    const quote = String(formData.get("review") || "").trim();
    const newReview: Review = {
      name,
      role: role || "Client",
      company: "Submitted Review",
      initials: getInitials(name),
      quote
    };

    setReviews((current) => {
      const previousSaved = current.filter((review) => review.company === "Submitted Review");
      window.localStorage.setItem("rojal-client-reviews", JSON.stringify([newReview, ...previousSaved]));
      return [newReview, ...current];
    });

    form.reset();
    setReviewState("success");
  }

  return (
    <section className="px-5 py-20 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mx-auto max-w-7xl"
      >
        <div className="text-center">
          <span className="inline-flex rounded-full border border-rojal-gold/40 px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-rojal-gold">
            Reviews & Verdicts // 2026
          </span>
          <h1 className="mt-5 font-heading text-4xl font-bold text-white sm:text-6xl">
            Client <span className="text-rojal-gold">Trust</span>
          </h1>
          <div className="mx-auto mt-5 h-1 w-12 rounded-full bg-rojal-gold" />
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-6 text-rojal-muted">
            Honest feedback from collaborators, founders, and digital operators who value clear strategy and practical execution.
          </p>
        </div>

        <motion.article
          whileHover={{ y: -6, boxShadow: "0 0 34px rgba(245, 166, 35, 0.12)" }}
          className="relative mx-auto mt-12 overflow-hidden rounded-2xl border border-rojal-border bg-rojal-card p-8 md:max-w-4xl"
        >
          <Quote className="absolute right-8 top-8 h-24 w-24 text-white/[0.03]" />
          <div className="flex gap-1 text-rojal-gold">
            {Array.from({ length: 5 }).map((_, index) => (
              <Star key={index} className="h-5 w-5 fill-current" />
            ))}
          </div>
          <h2 className="mt-7 font-heading text-2xl font-semibold text-white">
            "Extremely forward-thinking approach to semantic SEO systems."
          </h2>
          <p className="mt-6 max-w-3xl text-sm italic leading-7 text-rojal-muted">
            "Rojal demonstrates a rare curiosity for AI automation. His dedication to learning next-gen workflows makes him a highly forward-thinking digital marketer."
          </p>
          <div className="mt-8 flex items-center gap-4 border-t border-rojal-border pt-5">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-rojal-gold/15 font-bold text-rojal-gold">
              SK
            </div>
            <div>
              <p className="font-heading text-sm font-semibold text-white">Saurav Karki</p>
              <p className="text-xs text-rojal-muted">SEO Strategist • Organic Rank Nepal</p>
            </div>
          </div>
        </motion.article>

        <div className="mt-16 text-center">
          <h2 className="font-heading text-2xl font-bold text-white">All Client Reviews</h2>
          <p className="mt-2 text-sm text-rojal-muted">Verified feedback and collaborator notes.</p>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {reviews.map((review) => (
            <motion.article
              key={`${review.name}-${review.quote}`}
              whileHover={{ y: -6, boxShadow: "0 0 28px rgba(245, 166, 35, 0.1)" }}
              className="rounded-2xl border border-rojal-border bg-rojal-card p-6"
            >
              <div className="flex justify-between gap-4">
                <div className="flex gap-1 text-rojal-gold">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star key={index} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <Quote className="h-6 w-6 text-white/10" />
              </div>
              <p className="mt-6 text-sm italic leading-7 text-white/85">"{review.quote}"</p>
              <div className="mt-6 flex items-center gap-3 border-t border-rojal-border pt-5">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-rojal-background text-xs font-bold text-rojal-gold">
                  {review.initials}
                </div>
                <div>
                  <p className="font-heading text-sm font-semibold text-white">{review.name}</p>
                  <p className="text-xs text-rojal-muted">
                    {review.role} / <span className="text-rojal-gold">{review.company}</span>
                  </p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="mt-16 grid gap-8 rounded-2xl border border-rojal-border bg-rojal-card p-6 md:grid-cols-[0.85fr_1.15fr] md:p-8">
          <div>
            <div className="flex h-12 w-12 items-center justify-center rounded-md border border-rojal-gold/40 bg-rojal-gold/10 text-rojal-gold">
              <MessageSquarePlus className="h-5 w-5" />
            </div>
            <h2 className="mt-6 font-heading text-3xl font-bold text-white">Write a Review</h2>
            <p className="mt-4 text-sm leading-6 text-rojal-muted">
              Clients can leave a short testimonial here. For a live production database, this can later connect to Supabase, Firebase, or a CMS.
            </p>
          </div>

          {reviewState === "success" ? (
            <div className="rounded-xl border border-rojal-gold/40 bg-rojal-gold/10 p-6 text-center">
              <CheckCircle2 className="mx-auto h-10 w-10 text-rojal-gold" />
              <h3 className="mt-4 font-heading text-xl font-semibold text-white">Review submitted</h3>
              <p className="mt-2 text-sm text-rojal-muted">Thank you. Your testimonial has been received for review.</p>
              <button
                onClick={() => setReviewState("idle")}
                className="mt-5 rounded-md border border-rojal-gold px-4 py-2 text-sm font-semibold text-rojal-gold transition hover:bg-rojal-gold hover:text-black"
              >
                Write another
              </button>
            </div>
          ) : (
            <form onSubmit={handleReviewSubmit} className="grid gap-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <input required name="name" placeholder="Your name" className="rounded-md border border-rojal-border bg-rojal-background px-4 py-3 text-sm text-white outline-none focus:border-rojal-gold" />
                <input required name="role" placeholder="Role / company" className="rounded-md border border-rojal-border bg-rojal-background px-4 py-3 text-sm text-white outline-none focus:border-rojal-gold" />
              </div>
              <select name="rating" className="rounded-md border border-rojal-border bg-rojal-background px-4 py-3 text-sm text-white outline-none focus:border-rojal-gold">
                <option>5 stars</option>
                <option>4 stars</option>
                <option>3 stars</option>
              </select>
              <textarea required name="review" placeholder="Write your testimonial..." className="min-h-32 rounded-md border border-rojal-border bg-rojal-background px-4 py-3 text-sm text-white outline-none focus:border-rojal-gold" />
              <button className="inline-flex w-fit items-center gap-2 rounded-md bg-rojal-gold px-5 py-3 text-sm font-semibold text-black transition hover:shadow-gold">
                Submit Review <Send className="h-4 w-4" />
              </button>
            </form>
          )}
        </div>
      </motion.div>
    </section>
  );
}
