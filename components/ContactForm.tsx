"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Loader2, Send, XCircle } from "lucide-react";
import { FormEvent, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";

type SubmitState = "idle" | "loading" | "success" | "error";

const formSubmitEndpoint = "https://formsubmit.co/ajax/growwithrojal@gmail.com";
const serviceOptions = [
  { value: "15-min-call", label: "15-Minute Discovery Call" },
  { value: "ai-marketing-strategy", label: "AI Marketing Strategy" },
  { value: "seo-optimization", label: "SEO Optimization" },
  { value: "content-strategy", label: "Content Strategy" },
  { value: "web-design", label: "Web Design" }
];

const budgetOptions = [
  "Under $500",
  "$500 - $1,000",
  "$1,000 - $2,500",
  "$2,500 - $5,000",
  "$5,000+"
];

const timelineOptions = [
  "ASAP",
  "Within 2 weeks",
  "Within 1 month",
  "1 - 3 months",
  "Flexible"
];

export default function ContactForm() {
  const searchParams = useSearchParams();
  const [submitState, setSubmitState] = useState<SubmitState>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [selectedService, setSelectedService] = useState("");

  useEffect(() => {
    const serviceParam = searchParams.get("service");
    if (!serviceParam) return;

    const matched = serviceOptions.find((option) => option.value === serviceParam);
    if (matched) {
      setSelectedService(matched.value);
    }
  }, [searchParams]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitState("loading");
    setErrorMessage("");

    const form = event.currentTarget;
    const formData = new FormData(form);
    formData.append("_captcha", "false");
    formData.append("_template", "table");
    formData.append("_subject", "New client message from Rojal portfolio");

    try {
      const response = await fetch(formSubmitEndpoint, {
        method: "POST",
        body: formData,
        headers: {
          Accept: "application/json"
        }
      });

      if (!response.ok) {
        throw new Error("The message could not be sent.");
      }

      form.reset();
      setSubmitState("success");
    } catch {
      setSubmitState("error");
      setErrorMessage("Something went wrong while sending your message. Please email growwithrojal@gmail.com directly.");
    }
  }

  if (submitState === "success") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-lg border border-rojal-gold/50 bg-rojal-card p-8 text-center shadow-gold"
      >
        <CheckCircle2 className="mx-auto h-12 w-12 text-rojal-gold" />
        <h2 className="mt-5 font-heading text-2xl font-semibold text-white">Message successfully sent!</h2>
        <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-rojal-muted">
          I will reach out to you soon. Your message has been sent to growwithrojal@gmail.com.
        </p>
        <button
          type="button"
          onClick={() => setSubmitState("idle")}
          className="mt-6 rounded-md border border-rojal-gold px-5 py-3 text-sm font-semibold text-rojal-gold transition hover:bg-rojal-gold hover:text-black"
        >
          Send another message
        </button>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-lg border border-rojal-border bg-rojal-card p-6 shadow-black/20">
      <input type="hidden" name="_to" value="growwithrojal@gmail.com" />
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="text-sm font-medium text-white">
          Name
          <input
            required
            className="mt-2 w-full rounded-md border border-rojal-border bg-rojal-background px-4 py-3 text-white outline-none transition focus:border-rojal-gold"
            type="text"
            name="name"
            placeholder="Your name"
          />
        </label>
        <label className="text-sm font-medium text-white">
          Email
          <input
            required
            className="mt-2 w-full rounded-md border border-rojal-border bg-rojal-background px-4 py-3 text-white outline-none transition focus:border-rojal-gold"
            type="email"
            name="email"
            placeholder="you@example.com"
          />
        </label>
      </div>
      <label className="mt-5 block text-sm font-medium text-white">
        Service
        <select
          required
          className="mt-2 min-h-11 w-full rounded-md border border-rojal-border bg-rojal-background px-4 py-3 text-white outline-none transition focus:border-rojal-gold"
          name="service"
          value={selectedService}
          onChange={(event) => setSelectedService(event.target.value)}
        >
          <option value="" disabled>
            Select a service
          </option>
          {serviceOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </label>
      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        <label className="block text-sm font-medium text-white">
          Budget Range
          <select
            required
            className="mt-2 min-h-11 w-full rounded-md border border-rojal-border bg-rojal-background px-4 py-3 text-white outline-none transition focus:border-rojal-gold"
            name="budget_range"
            defaultValue=""
          >
            <option value="" disabled>
              Select a budget range
            </option>
            {budgetOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>
        <label className="block text-sm font-medium text-white">
          Timeline
          <select
            required
            className="mt-2 min-h-11 w-full rounded-md border border-rojal-border bg-rojal-background px-4 py-3 text-white outline-none transition focus:border-rojal-gold"
            name="timeline"
            defaultValue=""
          >
            <option value="" disabled>
              Select a timeline
            </option>
            {timelineOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>
      </div>
      <label className="mt-5 block text-sm font-medium text-white">
        Subject
        <input
          required
          className="mt-2 w-full rounded-md border border-rojal-border bg-rojal-background px-4 py-3 text-white outline-none transition focus:border-rojal-gold"
          type="text"
          name="subject"
          placeholder="Project inquiry"
        />
      </label>
      <label className="mt-5 block text-sm font-medium text-white">
        Message
        <textarea
          required
          className="mt-2 min-h-40 w-full resize-y rounded-md border border-rojal-border bg-rojal-background px-4 py-3 text-white outline-none transition focus:border-rojal-gold"
          name="message"
          placeholder="Tell me about your goals..."
        />
      </label>

      {submitState === "error" && (
        <div className="mt-5 flex items-start gap-3 rounded-md border border-red-500/40 bg-red-500/10 p-4 text-sm text-red-200">
          <XCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <p>{errorMessage}</p>
        </div>
      )}

      <motion.button
        whileHover={{ scale: submitState === "loading" ? 1 : 1.03 }}
        whileTap={{ scale: submitState === "loading" ? 1 : 0.98 }}
        type="submit"
        disabled={submitState === "loading"}
        className="mt-6 inline-flex items-center gap-2 rounded-md bg-rojal-gold px-5 py-3 text-sm font-semibold text-black transition disabled:cursor-not-allowed disabled:opacity-70"
      >
        {submitState === "loading" ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
        {submitState === "loading" ? "Sending..." : "Send Message"}
      </motion.button>
    </form>
  );
}
