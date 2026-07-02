# Rojal Bajracharya Portfolio

Premium personal portfolio for Rojal Bajracharya, an AI Marketing Consultant and Web Designer based in Kathmandu, Nepal.

## Features

- Next.js 14 App Router
- Tailwind CSS dark premium design system
- Framer Motion animations
- Dynamic hero typing animation
- Premium service cards with mouse-tracking spotlight borders
- Floating service icons and smooth reveal micro-interactions
- Quote flow using service query parameters
- Contact form with service auto-selection
- Blog drawer with reading progress, skeleton state, related reads, and localStorage bookmarks
- Dedicated testimonials page with review submission UI
- Responsive navbar and mobile dropdown
- Animated multi-column footer

## Services

- 15-Minute Discovery Call
- AI Marketing Strategy
- SEO Optimization
- Content Strategy
- Web Design

## Getting Started

```bash
npm install
npm run dev
```

Open:

```bash
http://localhost:3000
```

## Contact Form

The contact form reads a `service` query parameter and auto-selects the matching service.

Examples:

```text
/contact?service=15-min-call
/contact?service=ai-marketing-strategy
/contact?service=seo-optimization
/contact?service=content-strategy
/contact?service=web-design
```

The form currently submits to FormSubmit for:

```text
growwithrojal@gmail.com
```

The first real submission may require email activation from FormSubmit.

## Build

```bash
npm run build
npm start
```

## Deployment

Recommended hosting: Vercel.

```bash
npm run build
```

Then connect this repository to Vercel and deploy the `main` branch.
