# Paras Sachdeva — Portfolio

A minimal, premium personal portfolio. Warm-monochrome dark theme with an amber accent, light-mode toggle, and tasteful Framer Motion micro-interactions.

## Stack
- **Next.js 15** (App Router) · **React 19**
- **Tailwind CSS v4** (CSS-first design tokens)
- **Framer Motion** (scroll reveals, staggered hero, hover states)
- **Geist** Sans/Mono typography

## Develop
```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Structure
```
app/
  layout.tsx     # fonts, metadata, no-flash theme script
  page.tsx       # composes the page sections
  globals.css    # design tokens (light/dark) + textures
components/       # Nav, Hero, Experience, Projects, Skills, Contact, Reveal, ThemeToggle
lib/data.ts       # all content — edit here to update the site
```

All copy and data live in `lib/data.ts`, so updating the resume content never touches the components.
