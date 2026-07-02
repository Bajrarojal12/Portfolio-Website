"use client";

import { motion } from "framer-motion";
import { ArrowRight, Bookmark, BookOpen, CalendarDays, Check, Clock3, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { BlogArticle, blogArticles, getRelatedArticles } from "@/lib/blog-data";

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

  const featured = blogArticles[0];
  const articles = blogArticles.slice(1);
  const related = activeArticle ? getRelatedArticles(activeArticle) : [];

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
          <div className="flex min-h-72 flex-col items-center justify-center bg-rojal-gold p-8 text-center text-black">
            <BookOpen className="h-12 w-12" />
            <span className="mt-8 text-xs font-bold uppercase tracking-[0.22em]">Featured Briefing</span>
            <h2 className="mt-3 font-heading text-3xl font-bold">Rojal Bajracharya&apos;s Growth Desk</h2>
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
              className="mt-8 inline-flex min-h-11 w-fit items-center gap-2 text-sm font-bold uppercase tracking-[0.18em] text-rojal-gold transition hover:text-white active:scale-[0.98]"
            >
              Read More <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </motion.article>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {articles.map((article) => (
            <motion.article
              key={article.id}
              whileHover={{ y: -6, boxShadow: "0 0 28px rgba(245, 166, 35, 0.1)" }}
              whileTap={{ scale: 0.99 }}
              className="rounded-2xl border border-rojal-border bg-rojal-card"
            >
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
                  className="inline-flex min-h-11 items-center gap-2 text-sm font-bold uppercase tracking-[0.18em] text-rojal-gold transition hover:text-white"
                >
                  Read More <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  onClick={() => toggleBookmark(article.id)}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-rojal-border text-rojal-muted transition hover:border-rojal-gold hover:text-rojal-gold"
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
            className="ml-auto flex h-full w-full max-w-2xl flex-col border-l border-rojal-border bg-rojal-background shadow-2xl"
          >
            <div className="h-1 bg-rojal-border">
              <div className="h-full bg-rojal-gold transition-all" style={{ width: `${progress}%` }} />
            </div>
            <div className="flex items-center justify-between border-b border-rojal-border p-5">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-rojal-gold">{activeArticle.category}</p>
                <p className="mt-1 text-xs text-rojal-muted">{activeArticle.date} • {activeArticle.readTime}</p>
              </div>
              <button
                onClick={() => setActiveArticle(null)}
                className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-rojal-border text-white transition hover:border-rojal-gold hover:text-rojal-gold"
                aria-label="Close article"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div ref={articleRef} onScroll={handleArticleScroll} className="flex-1 overflow-y-auto">
              {isLoading ? (
                <ArticleSkeleton />
              ) : (
                <article className="p-6 sm:p-8">
                  <h2 className="font-heading text-3xl font-bold leading-tight text-white sm:text-4xl">
                    {activeArticle.title}
                  </h2>
                  <button
                    onClick={() => toggleBookmark(activeArticle.id)}
                    className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-md border border-rojal-border px-4 py-2 text-sm font-semibold text-rojal-muted transition hover:border-rojal-gold hover:text-rojal-gold"
                  >
                    {bookmarks.includes(activeArticle.id) ? <Check className="h-4 w-4" /> : <Bookmark className="h-4 w-4" />}
                    {bookmarks.includes(activeArticle.id) ? "Saved" : "Save for Later"}
                  </button>
                  <div className="mt-8 space-y-6 text-base leading-8 text-rojal-muted">
                    {activeArticle.body.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                  <div className="mt-10 border-t border-rojal-border pt-8">
                    <h3 className="font-heading text-xl font-semibold text-white">Recommended Reads</h3>
                    <div className="mt-5 flex snap-x gap-4 overflow-x-auto pb-3">
                      {related.map((article) => (
                        <button
                          key={article.id}
                          onClick={() => openArticle(article)}
                          className="min-w-64 snap-start rounded-xl border border-rojal-border bg-rojal-card p-4 text-left transition hover:border-rojal-gold"
                        >
                          <span className="text-xs font-bold uppercase tracking-[0.18em] text-rojal-gold">{article.category}</span>
                          <p className="mt-3 font-heading text-base font-semibold text-white">{article.title}</p>
                        </button>
                      ))}
                    </div>
                  </div>
                </article>
              )}
            </div>
          </motion.aside>
        </div>
      )}
    </section>
  );
}
