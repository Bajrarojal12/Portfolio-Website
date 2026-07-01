"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Bot, BriefcaseBusiness, Code2, Compass, MailCheck, Megaphone, MessageSquareQuote, Search, Star } from "lucide-react";
import { useEffect, useState } from "react";
import BlogCard from "@/components/BlogCard";
import BookConsultationButton from "@/components/BookConsultationButton";
import HeroSection from "@/components/HeroSection";

const services = [
  {
    href: "/services/ai-marketing",
    title: "AI Marketing Strategy",
    description: "Practical AI workflows, campaign planning, and automation ideas tailored to your business.",
    image: "/images/services/ai-marketing.png",
    icon: Bot,
    bullets: ["AI workflow planning", "Campaign roadmap", "Growth experiments"]
  },
  {
    href: "/services/seo",
    title: "SEO Optimization",
    description: "Technical, on-page, and content SEO improvements built for long-term organic visibility.",
    image: "/images/services/seo.jpg",
    icon: Search,
    bullets: ["Keyword research", "On-page fixes", "Content opportunities"]
  },
  {
    href: "/services/content-strategy",
    title: "Content Strategy",
    description: "Clear content systems that turn audience intent into useful, searchable, brand-building assets.",
    image: "/images/services/content-strategy.jpg",
    icon: Megaphone,
    bullets: ["Content pillars", "Editorial calendar", "Distribution plan"]
  },
  {
    href: "/services/web-design",
    title: "Web Design",
    description: "Modern, responsive websites with clean design, persuasive structure, and fast performance.",
    image: "/images/services/web-design.png",
    icon: Code2,
    bullets: ["Responsive UI", "Conversion layout", "Premium visuals"]
  }
];

const testimonials = [
  { name: "Future Client", role: "Founder", initials: "FC" },
  { name: "Marketing Partner", role: "Business Owner", initials: "MP" },
  { name: "Growth Lead", role: "Startup Team", initials: "GL" }
];

const blogs = [
  { category: "AI Marketing", title: "How AI Can Make Small Business Marketing Smarter" },
  { category: "SEO", title: "SEO Basics Every Growing Brand Should Understand" },
  { category: "Web Design", title: "Designing Websites That Convert Visitors Into Leads" }
];

const portfolioItems = [
  {
    title: "AI Growth Audit System",
    category: "AI Marketing",
    description: "A practical audit flow for identifying quick wins across SEO, content, automation, and conversion.",
    image: "/images/services/ai-marketing.png"
  },
  {
    title: "Organic Search Roadmap",
    category: "SEO Strategy",
    description: "Keyword mapping, technical priorities, and content direction designed for compounding visibility.",
    image: "/images/services/seo.jpg"
  },
  {
    title: "Premium Web Presence",
    category: "Web Design",
    description: "Dark themed brand pages with strong layout hierarchy, responsive UI, and conversion-focused sections.",
    image: "/images/services/web-design.png"
  }
];

const ecosystemCards = [
  {
    title: "The Integration Specialist",
    eyebrow: "About me // Visionary",
    description:
      "AI marketing, SEO, content, and web design connected into one practical growth system for modern brands.",
    href: "/about",
    cta: "Read Full Bio",
    icon: Compass,
    className: "md:col-span-2"
  },
  {
    title: "Request Free Growth Audit",
    eyebrow: "Active Intake Inbox",
    description:
      "A complimentary review of your website, SEO visibility, content direction, and AI automation opportunities.",
    href: "/contact",
    cta: "Book 15-Min Audit",
    icon: MailCheck,
    className: "border-rojal-gold/50 bg-rojal-gold/[0.08]"
  },
  {
    title: "Engineered Cases",
    eyebrow: "Project Archive",
    description:
      "Explore strategy, design, and optimization work built to turn digital attention into qualified leads.",
    href: "/services",
    cta: "Explore Cases",
    icon: BriefcaseBusiness,
    className: ""
  },
  {
    title: "Client Trust Map",
    eyebrow: "Client Reviews",
    description:
      "A growing collection of outcomes, feedback, and proof points from business collaborations.",
    href: "/blog",
    cta: "Read Reviews",
    icon: MessageSquareQuote,
    className: ""
  }
];

function Reveal({ children, className = "", id }: { children: React.ReactNode; className?: string; id?: string }) {
  return (
    <motion.section
      id={id}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6 }}
      className={className}
    >
      {children}
    </motion.section>
  );
}

function VisualServiceCard({ service }: { service: (typeof services)[number] }) {
  const Icon = service.icon;

  return (
    <motion.article
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      whileHover="hover"
      className="group relative min-h-[430px] overflow-hidden rounded-2xl border border-rojal-border bg-rojal-card shadow-black/30 transition-colors hover:border-rojal-gold hover:shadow-gold"
    >
      <Image
        src={service.image}
        alt={`${service.title} background`}
        fill
        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
        className="object-cover transition duration-700 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent transition duration-500 group-hover:from-black/95 group-hover:via-black/70 group-hover:to-black/10" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_100%,rgba(245,166,35,0),transparent_40%)] transition duration-500 group-hover:bg-[radial-gradient(circle_at_50%_100%,rgba(245,166,35,0.24),transparent_48%)]" />

      <div className="relative z-10 flex h-full min-h-[430px] flex-col justify-end p-6">
        <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-md border border-rojal-gold/50 bg-black/45 text-rojal-gold backdrop-blur transition group-hover:bg-rojal-gold group-hover:text-black">
          <Icon className="h-5 w-5" />
        </div>
        <h3 className="font-heading text-xl font-semibold text-white drop-shadow">{service.title}</h3>

        <motion.div
          variants={{
            hover: { y: -10, opacity: 1, height: "auto" }
          }}
          initial={{ y: 22, opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="mt-4 opacity-100 md:opacity-0 md:group-hover:opacity-100"
        >
          <p className="text-sm leading-6 text-white/82">{service.description}</p>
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

function PortfolioSection() {
  return (
    <Reveal id="portfolio" className="px-5 py-20 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.28em] text-rojal-gold">Selected Work</span>
            <h2 className="mt-4 font-heading text-3xl font-bold text-white sm:text-5xl">
              Portfolio <span className="text-rojal-gold">Highlights</span>
            </h2>
          </div>
          <Link href="/contact" className="inline-flex w-fit items-center gap-2 text-sm font-semibold text-rojal-gold">
            Start a project <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {portfolioItems.map((item) => (
            <motion.article
              key={item.title}
              whileHover={{ y: -8, boxShadow: "0 0 34px rgba(245, 166, 35, 0.15)" }}
              className="group relative min-h-[360px] overflow-hidden rounded-2xl border border-rojal-border bg-rojal-card"
            >
              <Image
                src={item.image}
                alt={`${item.title} preview`}
                fill
                sizes="(max-width: 1024px) 100vw, 33vw"
                className="object-cover transition duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/65 to-transparent" />
              <div className="relative z-10 flex min-h-[360px] flex-col justify-end p-6">
                <span className="text-xs font-semibold uppercase tracking-[0.22em] text-rojal-gold">{item.category}</span>
                <h3 className="mt-3 font-heading text-2xl font-semibold text-white">{item.title}</h3>
                <p className="mt-4 text-sm leading-6 text-rojal-muted">{item.description}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </Reveal>
  );
}

function EcosystemBento() {
  return (
    <Reveal className="border-y border-rojal-border bg-rojal-card/35 px-5 py-20 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.28em] text-rojal-gold">Bento Directory Map</span>
          <h2 className="mt-4 font-heading text-3xl font-bold text-white sm:text-5xl">
            Explore My <span className="text-rojal-gold">Ecosystem</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-rojal-muted">
            Navigate the core sections built around strategy, service clarity, trust, and direct consultation.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {ecosystemCards.map((card) => {
            const Icon = card.icon;

            return (
              <motion.article
                key={card.title}
                whileHover={{ y: -8, boxShadow: "0 0 34px rgba(245, 166, 35, 0.14)" }}
                transition={{ type: "spring", stiffness: 240, damping: 20 }}
                className={`rounded-2xl border border-rojal-border bg-rojal-card p-6 ${card.className}`}
              >
                <div className="flex h-full min-h-64 flex-col">
                  <div className="mb-8 flex h-11 w-11 items-center justify-center rounded-md border border-rojal-gold/40 bg-rojal-gold/10 text-rojal-gold">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-[0.24em] text-rojal-gold">{card.eyebrow}</span>
                  <h3 className="mt-3 font-heading text-2xl font-semibold text-white">{card.title}</h3>
                  <p className="mt-4 flex-1 text-sm leading-6 text-rojal-muted">{card.description}</p>
                  <Link href={card.href} className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-rojal-gold">
                    {card.cta} <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </Reveal>
  );
}

export default function Home() {
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveTestimonial((current) => (current + 1) % testimonials.length);
    }, 4200);

    return () => window.clearInterval(interval);
  }, []);

  const currentTestimonial = testimonials[activeTestimonial];

  return (
    <>
      <HeroSection />

      <Reveal className="px-5 py-20 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h2 className="font-heading text-3xl font-bold text-white sm:text-4xl">What I Offer</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {services.map((service) => (
              <VisualServiceCard key={service.href} service={service} />
            ))}
          </div>
        </div>
      </Reveal>

      <EcosystemBento />

      <PortfolioSection />

      <Reveal id="testimonials" className="border-y border-rojal-border bg-rojal-card/45 px-5 py-20 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <span className="block text-center text-xs font-semibold uppercase tracking-[0.28em] text-rojal-gold">Testimonials</span>
          <h2 className="mt-4 text-center font-heading text-3xl font-bold text-white sm:text-4xl">
            Client <span className="text-rojal-gold">Trust</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-sm leading-6 text-rojal-muted">
            Read client feedback or leave a review on the dedicated testimonials page.
          </p>
          <div className="mt-10 overflow-hidden rounded-lg border border-rojal-border bg-rojal-background p-6 sm:p-8">
            <motion.div
              key={currentTestimonial.name}
              initial={{ opacity: 0, x: 36 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -36 }}
              transition={{ duration: 0.45 }}
            >
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-full border border-rojal-gold bg-rojal-gold/10 font-heading font-bold text-rojal-gold">
                  {currentTestimonial.initials}
                </div>
                <div>
                  <h3 className="font-heading text-lg font-semibold text-white">{currentTestimonial.name}</h3>
                  <p className="text-sm text-rojal-muted">{currentTestimonial.role}</p>
                </div>
              </div>
              <div className="mt-6 flex gap-1 text-rojal-gold">
                {Array.from({ length: 5 }).map((_, starIndex) => (
                  <Star key={starIndex} className="h-5 w-5 fill-current" />
                ))}
              </div>
              <p className="mt-6 text-lg leading-8 text-rojal-muted">Coming Soon</p>
            </motion.div>
          </div>
          <div className="mt-8 flex justify-center gap-2">
            {testimonials.map((item, index) => (
              <button
                key={item.name}
                aria-label={`Show testimonial ${index + 1}`}
                onClick={() => setActiveTestimonial(index)}
                className={`h-2.5 rounded-full transition-all ${
                  activeTestimonial === index ? "w-8 bg-rojal-gold" : "w-2.5 bg-rojal-muted/50"
                }`}
              />
            ))}
          </div>
          <div className="mt-8 flex justify-center">
            <Link
              href="/testimonials"
              className="inline-flex items-center gap-2 rounded-md border border-rojal-gold px-5 py-3 text-sm font-semibold text-rojal-gold transition hover:bg-rojal-gold hover:text-black"
            >
              View All Testimonials <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </Reveal>

      <Reveal className="px-5 py-20 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <h2 className="font-heading text-3xl font-bold text-white sm:text-4xl">Latest Insights</h2>
            <Link href="/blog" className="text-sm font-semibold text-rojal-gold hover:underline">
              View All Posts
            </Link>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {blogs.map((blog) => (
              <BlogCard key={blog.title} {...blog} />
            ))}
          </div>
        </div>
      </Reveal>

      <Reveal className="px-5 pb-20 lg:px-8">
        <div className="mx-auto max-w-7xl rounded-lg border border-rojal-gold/50 bg-rojal-card p-8 text-center shadow-gold sm:p-12">
          <h2 className="font-heading text-3xl font-bold text-white sm:text-4xl">Ready to Grow Your Business?</h2>
          <p className="mx-auto mt-4 max-w-2xl text-rojal-muted">
            Let&apos;s discuss your project and create a strategy that works.
          </p>
          <div className="mt-8 flex justify-center">
            <BookConsultationButton>Book a Free Consultation</BookConsultationButton>
          </div>
        </div>
      </Reveal>
    </>
  );
}
