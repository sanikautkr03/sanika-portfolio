# Sanika Uttarkar — Elite Portfolio

Premium, motion-rich software engineer portfolio inspired by Notion-level design principles (see `../website_design_system.md`).

## Stack

- **Next.js 16** (App Router) · **React 19** · **TypeScript**
- **Tailwind CSS v4** · **Framer Motion** · **GSAP** · **Lenis**
- **cmdk** command palette · **Lucide** icons

## Features

- Cinematic hero with terminal intro & mouse-reactive spotlight
- Lenis smooth scrolling · GSAP scroll reveals
- Custom cursor · scroll progress · magnetic CTAs
- Command palette (`⌘K` / `?`) · Konami easter egg
- Bento-style project cards with tilt & spotlight hover
- Full CV-driven sections: About, Skills, Experience, Projects, Research, Contact

## Getting started

```bash
cd portfolio
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
npm start
```

## Customize

Edit content in `src/data/profile.ts` — email, projects, experience, publications.

## Deploy

Optimized for [Vercel](https://vercel.com):

```bash
npx vercel
```
