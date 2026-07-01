"use client";

import Link from "next/link";
import { notFound } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, CheckCircle2, Search } from "lucide-react";

const serviceContent = {
  "ai-marketing": {
    eyebrow: "AI Growth Systems Specialist",
    title: "Build Your AI-Powered Growth Engine",
    description:
      "Deploy practical AI systems that sharpen targeting, speed up campaigns, and turn marketing operations into repeatable growth workflows.",
    cta: "Request AI Audit",
    metrics: [
      { value: "3x", label: "faster campaign planning" },
      { value: "12+", label: "automation opportunities mapped" },
      { value: "24/7", label: "lead nurturing potential" }
    ],
    overview:
      "AI marketing works best when it supports a clear business strategy. I map your customer journey, identify bottlenecks, and design AI-assisted workflows for research, content, campaign planning, and follow-up.",
    deliverables: [
      "AI opportunity audit and campaign roadmap",
      "Prompt systems for content and customer research",
      "Automation ideas for lead capture and follow-up",
      "Measurement framework for campaign improvement"
    ],
    process: [
      ["01", "Business & Funnel Audit", "Review your offer, audience, channels, and current conversion path."],
      ["02", "AI Workflow Mapping", "Identify repeatable tasks that can be accelerated with AI tools and automation."],
      ["03", "Campaign System Design", "Create a practical campaign structure with messaging, content, and reporting flow."],
      ["04", "Optimization Monitoring", "Track performance signals and refine the system around real customer behavior."]
    ]
  },
  seo: {
    eyebrow: "SEO & Organic Growth Specialist",
    title: "Own Kathmandu's Organic Search Footprint",
    description:
      "Build pure equity with robust keyword architectures, lightning-fast technical layouts, and secure local map optimization maps designed to turn organic search traffic into qualified pipelines.",
    cta: "Inquire for Details",
    metrics: [
      { value: "412%", label: "avg increase in map impressions" },
      { value: "3.1s", label: "reduced web load speed" },
      { value: "25+", label: "local rankings dominating page 1" }
    ],
    overview:
      "In organic digital marketing, shortcuts do not work. I design bespoke SEO maps from scratch. By using advanced semantic grouping, I cover search intent across every step of your customer's acquisition pipeline, ensuring your brand stands out in organic search panels.",
    deliverables: [
      "Interactive semantic map and keyword cluster sheet",
      "Technical audit report with speed tuning actions",
      "Optimized Google Business Profile and Kathmandu map plan",
      "Bi-weekly organic visibility tracking and analytics setup"
    ],
    process: [
      ["01", "Technical SEO Audit", "Analyze Core Web Vitals, indexability, site speed, structure, metadata, and search signals."],
      ["02", "Semantic Keyword Maps", "Group keywords by buyer intent instead of search volume to build content that captures relevant searchers."],
      ["03", "Local Google Map Dominance", "Optimize listings, citations, reviews, structured data, and location signals across Nepal."],
      ["04", "Acquisition Monitoring", "Set up dashboards to track impressions, clicks, CTR, rankings, and conversion events."]
    ]
  },
  "content-strategy": {
    eyebrow: "Content Strategy Architect",
    title: "Design a Content System That Compounds",
    description:
      "Create content pillars, editorial calendars, and distribution workflows that build trust while supporting search visibility and lead generation.",
    cta: "Plan Content System",
    metrics: [
      { value: "4", label: "core content pillars" },
      { value: "30d", label: "editorial calendar mapped" },
      { value: "2x", label: "repurposing efficiency" }
    ],
    overview:
      "Content should not feel random. I build a strategy around audience intent, search demand, brand authority, and channel distribution so every post supports a larger growth objective.",
    deliverables: [
      "Audience and intent research",
      "Content pillar and topic cluster map",
      "Editorial calendar with publishing priorities",
      "Repurposing workflow for social and email"
    ],
    process: [
      ["01", "Audience Intent Mapping", "Understand what your buyers need before, during, and after purchase."],
      ["02", "Pillar Strategy", "Create core themes that connect brand authority with search opportunity."],
      ["03", "Calendar Buildout", "Plan publish-ready topics, formats, and distribution angles."],
      ["04", "Performance Review", "Measure engagement, rankings, and conversion signals to refine the content engine."]
    ]
  },
  "web-design": {
    eyebrow: "Full-Stack Web Design Specialist",
    title: "Launch a Premium Website Built to Convert",
    description:
      "Design a modern, fast, responsive web experience with strong hierarchy, clean interactions, and conversion-focused page structure.",
    cta: "Discuss Website",
    metrics: [
      { value: "100%", label: "responsive layout coverage" },
      { value: "5+", label: "conversion sections planned" },
      { value: "1", label: "premium brand experience" }
    ],
    overview:
      "A website is not just a visual asset. It is your trust engine. I focus on layout, speed, clarity, visual polish, and conversion paths so visitors understand what you do and why they should act.",
    deliverables: [
      "Responsive page design and layout system",
      "Conversion-focused content hierarchy",
      "Modern dark theme and premium visual direction",
      "Performance-minded implementation guidance"
    ],
    process: [
      ["01", "Brand & Offer Clarity", "Define the page goal, offer structure, trust signals, and primary conversion path."],
      ["02", "Interface Direction", "Design sections, visual hierarchy, spacing, and responsive layout behavior."],
      ["03", "Frontend Build", "Create fast, accessible, and polished pages with clean component structure."],
      ["04", "Launch Review", "Check mobile fit, performance, links, forms, and final content polish."]
    ]
  }
};

export default function ServiceDetailPage({ params }: { params: { slug: string } }) {
  const service = serviceContent[params.slug as keyof typeof serviceContent];

  if (!service) {
    notFound();
  }

  return (
    <section className="px-5 py-20 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mx-auto max-w-7xl"
      >
        <Link href="/services" className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-rojal-muted transition hover:text-rojal-gold">
          <ArrowLeft className="h-4 w-4" />
          Back to all services
        </Link>

        <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_0.42fr] lg:items-start">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-rojal-gold/40 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-rojal-gold">
              <Search className="h-3.5 w-3.5" />
              {service.eyebrow}
            </span>
            <h1 className="mt-6 max-w-4xl font-heading text-4xl font-bold leading-tight text-white sm:text-6xl">
              {service.title}
            </h1>
            <p className="mt-6 max-w-4xl text-lg leading-8 text-rojal-muted">{service.description}</p>
          </div>

          <div className="rounded-2xl border border-rojal-border bg-rojal-card p-6">
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-rojal-gold">Interested in this?</span>
            <p className="mt-4 text-sm leading-6 text-rojal-muted">
              Get a complimentary 15-minute digital review and strategy brief for your business.
            </p>
            <Link
              href="/contact"
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-md bg-rojal-gold px-5 py-3 text-sm font-bold uppercase tracking-[0.12em] text-black transition hover:shadow-gold"
            >
              {service.cta} <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <div className="mt-14 grid gap-5 rounded-2xl border border-rojal-border bg-rojal-card p-7 md:grid-cols-3">
          {service.metrics.map((metric) => (
            <div key={metric.label}>
              <p className="font-heading text-4xl font-bold text-rojal-gold">{metric.value}</p>
              <p className="mt-2 text-xs font-bold uppercase tracking-[0.16em] text-rojal-muted">{metric.label}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 grid gap-10 lg:grid-cols-[1fr_0.9fr]">
          <div>
            <h2 className="border-b border-rojal-border pb-4 font-heading text-3xl font-bold text-white">Overview of Service</h2>
            <p className="mt-8 text-base leading-8 text-rojal-muted">{service.overview}</p>
            <h3 className="mt-10 text-sm font-bold uppercase tracking-[0.22em] text-rojal-gold">Key Deliverables</h3>
            <ul className="mt-5 space-y-3 text-sm text-white">
              {service.deliverables.map((item) => (
                <li key={item} className="flex gap-3">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-rojal-gold" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="border-b border-rojal-border pb-4 font-heading text-3xl font-bold text-white">Strategic Execution Process</h2>
            <div className="mt-8 space-y-4">
              {service.process.map(([step, title, description]) => (
                <motion.article
                  key={step}
                  whileHover={{ x: 6, borderColor: "#F5A623" }}
                  className="rounded-lg border border-rojal-border bg-rojal-card p-5"
                >
                  <div className="flex gap-4">
                    <span className="font-heading text-lg font-bold text-rojal-gold">{step}</span>
                    <div>
                      <h3 className="font-heading text-lg font-semibold text-white">{title}</h3>
                      <p className="mt-2 text-sm leading-6 text-rojal-muted">{description}</p>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
