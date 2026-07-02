export type BlogArticle = {
  id: string;
  category: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  body: string[];
  related: string[];
};

export const blogArticles: BlogArticle[] = [
  {
    id: "ai-campaigns-2026",
    category: "AI Marketing",
    title: "Synthesizing AI in Digital Campaigns: A 2026 Shift",
    excerpt:
      "Unpacking the synergy of generative models and customer behavior analytics to form high-conversion marketing matrices.",
    date: "June 2026",
    readTime: "4 min read",
    related: ["seo-foundations", "content-automation"],
    body: [
      "AI is most valuable when it compresses research, planning, personalization, and follow-up into a practical workflow. The goal is not to replace strategy, but to make the strategy easier to execute consistently.",
      "For small businesses, the first advantage comes from better customer understanding. AI can summarize objections, identify intent patterns, generate campaign angles, and help turn scattered ideas into a repeatable marketing operating system.",
      "The strongest campaigns still need human judgment. A useful AI campaign stack pairs clear positioning with automation, tracking, review cycles, and content that feels specific to the buyer."
    ]
  },
  {
    id: "seo-foundations",
    category: "SEO Strategy",
    title: "SEO Foundations & Semantic Search Dominance",
    excerpt:
      "Why legacy keyword stuffing is obsolete and how context-driven semantic clusters are winning modern search results.",
    date: "May 2026",
    readTime: "5 min read",
    related: ["ai-campaigns-2026", "organic-traffic"],
    body: [
      "Search engines reward clarity. Semantic SEO starts by understanding the relationship between topics, buyer intent, and the questions users ask before they are ready to buy.",
      "Instead of creating isolated pages around single keywords, modern SEO maps clusters of related ideas. This helps a site become more useful, easier to crawl, and more authoritative around a complete subject.",
      "A strong SEO foundation includes speed, internal linking, structured headings, local signals, and content that solves the next question before the visitor has to search again."
    ]
  },
  {
    id: "content-automation",
    category: "Content Strategy",
    title: "The Dynamic Funnel: Content Automation Scale",
    excerpt:
      "Building localized, contextually accurate marketing systems to scale content output while preserving brand voice.",
    date: "April 2026",
    readTime: "6 min read",
    related: ["ai-campaigns-2026", "seo-foundations"],
    body: [
      "Content automation should not mean generic output. The best systems use AI to accelerate research, repurposing, formatting, and publishing while preserving a clear human editorial direction.",
      "A dynamic funnel connects awareness, education, comparison, and conversion. Each content piece has a job, and automation helps maintain consistency across those jobs.",
      "The result is a content engine that learns from audience response, improves over time, and keeps the brand visible without overwhelming the team."
    ]
  },
  {
    id: "organic-traffic",
    category: "Organic Growth",
    title: "Scalable Organic Traffic Without Losing Trust",
    excerpt:
      "How to build long-term visibility through useful content, technical clarity, and repeated customer education.",
    date: "March 2026",
    readTime: "5 min read",
    related: ["seo-foundations", "content-automation"],
    body: [
      "Organic traffic scales when the website becomes a reliable source of answers. That requires consistent publishing, strong technical foundations, and a clear path from reading to action.",
      "Trust compounds when users repeatedly find useful explanations, transparent offers, and smooth ways to contact the business.",
      "A scalable traffic plan should balance ranking opportunities with conversion quality so the site attracts visitors who are likely to become qualified leads."
    ]
  }
];

export function getArticleById(id: string) {
  return blogArticles.find((article) => article.id === id);
}

export function getRelatedArticles(article: BlogArticle) {
  return article.related
    .map((id) => getArticleById(id))
    .filter((item): item is BlogArticle => Boolean(item));
}
