import { Bot, Code2, LucideIcon, Search } from "lucide-react";

export type PortfolioItem = {
  title: string;
  category: string;
  description: string;
  image: string;
  imageAlt: string;
  imagePrompt: string;
  icon: LucideIcon;
};

export const portfolioItems: PortfolioItem[] = [
  {
    title: "AI Growth Audit System",
    category: "AI Marketing",
    description: "A practical audit flow for identifying quick wins across SEO, content, automation, and conversion.",
    image: "/assets/img/portfolio/ai-growth-audit-system.svg",
    imageAlt: "AI growth audit interface with orange and blue diagnostic dashboards",
    imagePrompt:
      "An abstract dark user interface design system showcasing complex flowcharts, structural nodes, and clean metric tables glowing in bright orange and cool cyber blue. Sleek glassmorphism panels overlap each other over a shifting black background, clean geometric lines, high-tech optimization diagnostic tool visual, futuristic premium interface, aspect ratio 16:9.",
    icon: Bot
  },
  {
    title: "Organic Search Roadmap",
    category: "SEO Strategy",
    description: "Keyword mapping, technical priorities, and content direction designed for compounding visibility.",
    image: "/assets/img/portfolio/organic-search-roadmap.svg",
    imageAlt: "Organic search roadmap with futuristic pathway and SEO performance markers",
    imagePrompt:
      "A futuristic 3D structural pathway mapping chart winding forward like an ascending dark glass highway. Glowing typography keywords and clean performance target badges float along the curve. Deep space background with subtle orange nebulae highlights, strategic compounding trajectory diagram, architectural digital roadmap, aspect ratio 16:9.",
    icon: Search
  },
  {
    title: "Premium Web Presence",
    category: "Web Design",
    description: "Dark themed brand pages with strong layout hierarchy, responsive UI, and conversion-focused sections.",
    image: "/assets/img/portfolio/premium-web-presence.svg",
    imageAlt: "Triple-screen dark-mode website interface with orange conversion indicators",
    imagePrompt:
      "A beautifully arranged triple-screen viewport layout displaying sleek, dark-mode agency frontend interfaces with bold typography hierarchies. Clean reflections glinting off premium glass monitor edges, minimalist layouts, deep rich dark gray canvases contrasted by sharp orange call-to-action indicators, professional studio lighting, aspect ratio 16:9.",
    icon: Code2
  }
];
