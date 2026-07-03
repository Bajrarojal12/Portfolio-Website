"use client";

import { motion } from "framer-motion";
import { ArrowRight, Bookmark, BookOpen, CalendarDays, Check, Clock3, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { BlogArticle, blogArticles, getRelatedArticles } from "@/lib/blog-data";

function slugify(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

function BlogImage({
  article,
  className,
  loading = "lazy"
}: {
  article: BlogArticle;
  className: string;
  loading?: "lazy" | "eager";
}) {
  return (
    <img
      src={article.image}
      alt={article.imageAlt}
      loading={loading}
      className={className}
      data-image-prompt={article.imagePrompt}
      onError={(event) => {
        event.currentTarget.style.opacity = "0";
      }}
    />
  );
}

function ArticleSkeleton() {
  return (
    <div className="space-y-5 p-6">
      <div className="h-5 w-32 animate-pulse rounded bg-white/10" />
      <div className="h-9 w-5/6 animate-pulse rounded bg-white/10" />
      <div className="space-y-3">
        <div className="h-4 w-full animate-pulse rounded bg-white/10" />
        <div className="h-4 w-11/12 animate-pulse rounded bg-white/10" />
        <div className="h-4 w-9/12 animate-pulse rounded bg-white/10" />
      </div>
      <div className="h-36 w-full animate-pulse rounded-xl bg-white/10" />
    </div>
  );
}

export default function BlogPage() {
  const [activeArticle, setActiveArticle] = useState<BlogArticle | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [bookmarks, setBookmarks] = useState<string[]>([]);
  const [progress, setProgress] = useState(0);
  const articleRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const stored = window.localStorage.getItem("rojal-bookmarks");
    if (stored) {
      setBookmarks(JSON.parse(stored) as string[]);
    }
  }, []);

  useEffect(() => {
    window.localStorage.setItem("rojal-bookmarks", JSON.stringify(bookmarks));
  }, [bookmarks]);

  function openArticle(article: BlogArticle) {
    setIsLoading(true);
    setActiveArticle(article);
    setProgress(0);
    window.setTimeout(() => setIsLoading(false), 380);
  }

  function toggleBookmark(id: string) {
    setBookmarks((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id]
    );
  }

  function handleArticleScroll() {
    const node = articleRef.current;
    if (!node) return;
    const maxScroll = node.scrollHeight - node.clientHeight;
    setProgress(maxScroll <= 0 ? 100 : Math.min(100, Math.round((node.scrollTop / maxScroll) * 100)));
  }

  const featured = blogArticles.find((article) => article.id === "meta-ads-nepal-2026") || blogArticles[0];
  const articles = blogArticles.filter((article) => article.id !== featured.id);
  const related = activeArticle ? getRelatedArticles(activeArticle) : [];
  const sections = activeArticle?.sections || [];

  return (
    <section className="px-5 py-14 md:py-16 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mx-auto max-w-7xl"
      >
        <div className="text-center">
          <span className="inline-flex rounded-full border border-rojal-gold/40 px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-rojal-gold">
            Published Thoughts // 2026
          </span>
          <h1 className="mt-5 font-heading text-4xl font-bold text-white sm:text-6xl">
            The <span className="text-rojal-gold">Growth</span> Blog
          </h1>
          <div className="mx-auto mt-5 h-1 w-12 rounded-full bg-rojal-gold" />
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-6 text-rojal-muted">
            Explore AI marketing, semantic search, local lead capture workflows, and practical growth systems without leaving the page.
          </p>
        </div>

        <motion.article
          whileHover={{ y: -6, boxShadow: "0 0 34px rgba(245, 166, 35, 0.12)" }}
          className="mt-10 grid overflow-hidden rounded-2xl border border-rojal-border bg-rojal-card md:grid-cols-[0.42fr_0.58fr]"
        >
          <div className="relative flex min-h-72 flex-col items-center justify-center overflow-hidden bg-rojal-gold p-8 text-center text-black">
            {/*
              Blog 1 Cover prompt:
              A sleek dark smartphone floating symmetrically, displaying vibrant, glowing 3D analytics charts and floating neon Facebook/Instagram micro-icons. The background shows a twilight view of Kathmandu's cityscape with the Himalayas layered softly under a dark blue sky. Abstract digital data streams and orange neon laser paths wrap around the phone. Ultra-premium tech agency aesthetic, cinematic lighting, shot on 35mm lens, photorealistic, aspect ratio 16:9
            */}
            <BlogImage article={featured} loading="eager" className="absolute inset-0 h-full w-full object-cover opacity-75 mix-blend-multiply" />
            <div className="absolute inset-0 bg-gradient-to-br from-rojal-gold/95 via-rojal-gold/80 to-black/60" />
            <div className="relative z-10">
              <BookOpen className="mx-auto h-12 w-12" />
              <span className="mt-8 block text-xs font-bold uppercase tracking-[0.22em]">Featured Briefing</span>
              <h2 className="mt-3 font-heading text-3xl font-bold">Rojal Bajracharya&apos;s Growth Desk</h2>
            </div>
          </div>
          <div className="flex min-h-72 flex-col justify-center p-8">
            <div className="flex flex-wrap items-center gap-4 text-xs uppercase tracking-[0.18em] text-rojal-muted">
              <span className="font-bold text-rojal-gold">{featured.category}</span>
              <span className="inline-flex items-center gap-1"><CalendarDays className="h-3.5 w-3.5" /> {featured.date}</span>
              <span className="inline-flex items-center gap-1"><Clock3 className="h-3.5 w-3.5" /> {featured.readTime}</span>
            </div>
            <h2 className="mt-6 font-heading text-3xl font-bold text-white">{featured.title}</h2>
            <p className="mt-4 max-w-2xl text-sm leading-6 text-rojal-muted">{featured.excerpt}</p>
            <button
              onClick={() => openArticle(featured)}
              className="mt-8 inline-flex min-h-11 w-fit items-center gap-2 text-sm font-bold uppercase tracking-[0.18em] text-rojal-gold transition md:hover:text-white active:scale-[0.98]"
            >
              Read Full Article <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </motion.article>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {articles.map((article) => (
            <motion.article
              key={article.id}
              whileHover={{ y: -6, boxShadow: "0 0 28px rgba(245, 166, 35, 0.1)" }}
              whileTap={{ scale: 0.99 }}
              className="group rounded-2xl border border-rojal-border bg-rojal-card"
            >
              <div className="relative h-48 overflow-hidden rounded-t-2xl border-b border-rojal-border bg-gradient-to-br from-rojal-gold/15 via-white/5 to-black">
                {/*
                  Blog cover prompt is stored on each article as imagePrompt in lib/blog-data.ts.
                  Blog 2: premium metallic laptop, dark dashboard, holographic AI neural network, Nepalese architecture sunrise grid.
                  Blog 3: dark mahogany workstation, studio monitor with mountain travel photography, neon wireframe drawing tablet.
                */}
                <BlogImage
                  article={article}
                  className="h-full w-full object-cover opacity-80 transition duration-700 md:group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              </div>
              <div className="p-7">
                <div className="flex flex-wrap items-center gap-4 text-xs uppercase tracking-[0.18em] text-rojal-muted">
                  <span className="font-bold text-rojal-gold">{article.category}</span>
                  <span className="inline-flex items-center gap-1"><CalendarDays className="h-3.5 w-3.5" /> {article.date}</span>
                  <span className="inline-flex items-center gap-1"><Clock3 className="h-3.5 w-3.5" /> {article.readTime}</span>
                </div>
                <h2 className="mt-6 font-heading text-2xl font-bold text-white">{article.title}</h2>
                <p className="mt-4 text-sm leading-6 text-rojal-muted">{article.excerpt}</p>
              </div>
              <div className="flex items-center justify-between gap-4 border-t border-rojal-border p-7">
                <button
                  onClick={() => openArticle(article)}
                  className="inline-flex min-h-11 items-center gap-2 text-sm font-bold uppercase tracking-[0.18em] text-rojal-gold transition md:hover:text-white"
                >
                  Read Full Article <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  onClick={() => toggleBookmark(article.id)}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-rojal-border text-rojal-muted transition md:hover:border-rojal-gold md:hover:text-rojal-gold"
                  aria-label="Save for later"
                >
                  {bookmarks.includes(article.id) ? <Check className="h-4 w-4" /> : <Bookmark className="h-4 w-4" />}
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </motion.div>

      {activeArticle && (
        <div className="fixed inset-0 z-[70] bg-black/70 backdrop-blur-sm">
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 260, damping: 28 }}
            className="ml-auto flex h-full w-full max-w-5xl flex-col border-l border-rojal-border bg-rojal-background shadow-2xl"
          >
            <div className="h-1 bg-rojal-border">
              <div className="h-full bg-rojal-gold transition-all" style={{ width: `${progress}%` }} />
            </div>
            <div className="flex items-center justify-between border-b border-rojal-border p-5">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-rojal-gold">{activeArticle.category}</p>
                <p className="mt-1 text-xs text-rojal-muted">{activeArticle.date} / {activeArticle.readTime}</p>
              </div>
              <button
                onClick={() => setActiveArticle(null)}
                className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-rojal-border text-white transition md:hover:border-rojal-gold md:hover:text-rojal-gold"
                aria-label="Close article"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div ref={articleRef} onScroll={handleArticleScroll} className="flex-1 overflow-y-auto scroll-smooth">
              {isLoading ? (
                <ArticleSkeleton />
              ) : (
                <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-[190px_1fr]">
                  {sections.length > 0 && (
                    <aside className="hidden lg:block">
                      <div className="sticky top-6 rounded-xl border border-rojal-border bg-rojal-card p-4">
                        <p className="text-xs font-bold uppercase tracking-[0.2em] text-rojal-gold">In This Article</p>
                        <div className="mt-4 grid gap-3">
                          {sections.map((section) => (
                            <a
                              key={section.heading}
                              href={`#${slugify(section.heading)}`}
                              className="text-sm leading-5 text-rojal-muted transition md:hover:text-rojal-gold"
                            >
                              {section.heading}
                            </a>
                          ))}
                        </div>
                      </div>
                    </aside>
                  )}

                  <article>
                    <h2 className="font-heading text-3xl font-bold leading-tight text-white sm:text-4xl">
                      {activeArticle.title}
                    </h2>
                    <div className="mt-6 overflow-hidden rounded-2xl border border-rojal-border bg-gradient-to-br from-rojal-gold/10 via-white/5 to-black">
                      {/*
                        Article cover prompt is available as data-image-prompt on the img tag and in lib/blog-data.ts.
                      */}
                      <BlogImage article={activeArticle} className="h-64 w-full object-cover opacity-85 sm:h-80" />
                    </div>
                    <button
                      onClick={() => toggleBookmark(activeArticle.id)}
                      className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-md border border-rojal-border px-4 py-2 text-sm font-semibold text-rojal-muted transition md:hover:border-rojal-gold md:hover:text-rojal-gold"
                    >
                      {bookmarks.includes(activeArticle.id) ? <Check className="h-4 w-4" /> : <Bookmark className="h-4 w-4" />}
                      {bookmarks.includes(activeArticle.id) ? "Saved" : "Save for Later"}
                    </button>
                    {sections.length > 0 ? (
                      <div className="mt-8 space-y-9 text-base leading-8 text-rojal-muted">
                        {sections.map((section) => (
                          <section key={section.heading} id={slugify(section.heading)} className="scroll-mt-8">
                            <h3 className="font-heading text-2xl font-semibold text-white">{section.heading}</h3>
                            <div className="mt-4 space-y-5">
                              {section.body.map((paragraph) => (
                                <p key={paragraph}>{paragraph}</p>
                              ))}
                            </div>
                          </section>
                        ))}
                      </div>
                    ) : (
                      <div className="mt-8 space-y-6 text-base leading-8 text-rojal-muted">
                        {activeArticle.body.map((paragraph) => (
                          <p key={paragraph}>{paragraph}</p>
                        ))}
                      </div>
                    )}
                    <div className="mt-10 border-t border-rojal-border pt-8">
                      <h3 className="font-heading text-xl font-semibold text-white">Recommended Reads</h3>
                      <div className="mt-5 flex snap-x gap-4 overflow-x-auto pb-3 [touch-action:pan-x_pan-y]">
                        {related.map((article) => (
                          <button
                            key={article.id}
                            onClick={() => openArticle(article)}
                            className="min-w-64 snap-start rounded-xl border border-rojal-border bg-rojal-card p-4 text-left transition md:hover:border-rojal-gold"
                          >
                            <span className="text-xs font-bold uppercase tracking-[0.18em] text-rojal-gold">{article.category}</span>
                            <p className="mt-3 font-heading text-base font-semibold text-white">{article.title}</p>
                          </button>
                        ))}
                      </div>
                    </div>
                  </article>
                </div>
              )}
            </div>
          </motion.aside>
        </div>
      )}
    </section>
  );
}
