# Lumiere — Fashion Boutique

A modern, responsive fashion-boutique ecommerce frontend built with React, Vite, and Tailwind CSS. It features elegant GSAP scroll & hover animations, a light/dark theme toggle, and curated real fashion imagery.

> Frontend only. Cart and theme state are persisted client-side via `localStorage`. There is no backend; checkout is a mock flow.

## Tech stack

- **React 19** + **Vite** — fast modern tooling
- **Tailwind CSS v4** (`@tailwindcss/vite`) with class-based dark mode
- **GSAP** + **ScrollTrigger** — scroll reveals, parallax, marquees, hover effects
- **React Router** — Home, Shop, Product Detail, Cart
- **lucide-react** — icons
- Fonts: **Playfair Display** (display) + **Manrope** (sans) via Google Fonts

## Getting started

```bash
npm install
npm run dev
```

Then open the printed local URL (default http://localhost:5173).

### Build

```bash
npm run build
npm run preview
```

## Project structure

```
src/
  components/    Navbar, Footer, ProductCard, Marquee, Reveal, ThemeToggle, ...
  context/       ThemeContext, CartContext
  data/          products.js (mock catalog with Unsplash imagery)
  hooks/         useGsapReveal, useMediaQuery
  lib/           animations.js (GSAP helpers), format.js
  pages/         Home, Shop, ProductDetail, Cart
  App.jsx        Routes + providers
  main.jsx       Entry
  index.css      Tailwind, theme tokens, base styles
```

## Notes

- All motion respects `prefers-reduced-motion`.
- Images are served from Unsplash CDN URLs; an internet connection is required to view them.
