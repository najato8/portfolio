# Najat Ouhmou — Personal Portfolio

My personal portfolio: who I am, what I've built, and how to reach me.

**Live site:** [najatouhmou.vercel.app](https://najatouhmou.vercel.app)

## Stack

- [Next.js 16](https://nextjs.org/) (App Router, Turbopack) + TypeScript
- [Tailwind CSS 4](https://tailwindcss.com/)
- Bilingual FR/EN with a lightweight client-side locale context (no i18n library)
- Dark / light theme via [next-themes](https://github.com/pacocoursey/next-themes)
- Deployed on [Vercel](https://vercel.com/)

## Architecture notes

- All copy (both languages) lives in [`src/lib/content.ts`](src/lib/content.ts) — one file to edit any text on the site.
- Locale preference persists to `localStorage` and falls back to the browser language.
- Brand icons (GitHub, LinkedIn) are hand-rolled inline SVGs in [`src/components/brand-icons.tsx`](src/components/brand-icons.tsx) since lucide-react v1 removed them.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## About me

Engineering student at ENSIASD (Data Science, Big Data & AI, 2025–2028) with a full-stack background — Java/Spring Boot, Python/Flask, Flutter. Currently looking for a June–July internship.

- GitHub: [@najato8](https://github.com/najato8)
- LinkedIn: [najat-oudaoud-ouhmou](https://www.linkedin.com/in/najat-oudaoud-ouhmou)
