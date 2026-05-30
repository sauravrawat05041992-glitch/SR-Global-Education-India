# SR Global Education

A premium, conversion-focused education consultancy website for **SR Global Education** — India's trusted medical admission experts helping students pursue MBBS and allied health degrees at top international universities.

## Overview

This is a fully responsive, single-page marketing website built with TanStack Start (React 19, TanStack Router), Tailwind CSS 4, and TypeScript. The site presents SR Global Education's services, partner countries, universities, courses, student testimonials, and a lead-capture contact form.

## Key Technologies

| Technology | Version | Purpose |
|---|---|---|
| TanStack Start | 1.167.x | Full-stack React framework with SSR |
| TanStack Router | 1.168.x | File-based routing |
| React | 19 | UI rendering |
| Tailwind CSS | 4 | Styling with CSS-variable-based theme |
| TypeScript | 5.7 | Type safety (strict mode) |
| Vite | 7 | Build tool |
| Netlify | — | Deployment platform |
| Lucide React | 0.576 | Icon library |
| Plus Jakarta Sans | Google Fonts | Body typography |
| Playfair Display | Google Fonts | Display/heading typography |

## Design System

- **Primary**: Deep Navy `#0B1F3A`
- **Accent**: Royal Gold `#D4AF37`
- **Background**: Ivory `#F9F7F2`
- **Fonts**: Playfair Display (headings), Plus Jakarta Sans (body)
- **Style**: Luxury corporate — glassmorphism, premium card shadows, animated counters, scroll-reveal animations

## Project Structure

```
src/
  components/
    Navbar.tsx            # Sticky transparent→solid navbar
    Hero.tsx              # Full-screen hero with stats
    About.tsx             # Company intro, mission/vision, timeline
    Countries.tsx         # 8 destination country cards
    Universities.tsx      # 6 partner university cards
    Courses.tsx           # 8 medical program cards
    Testimonials.tsx      # Testimonial carousel (5 students)
    AdmissionProcess.tsx  # 7-step interactive process timeline
    WhyChooseUs.tsx       # 8 feature cards + CTA banner
    Stats.tsx             # Animated counter statistics
    FAQ.tsx               # Accordion FAQ (8 questions)
    Contact.tsx           # Lead capture form with validation
    Footer.tsx            # Newsletter + links + social
  routes/
    __root.tsx            # Root layout, SEO meta, Google Fonts
    index.tsx             # Homepage assembling all sections
  styles.css              # Tailwind v4 + custom animations + theme
```

## Running Locally

```bash
# Install dependencies
npm install

# Start development server (with Netlify emulation)
npm run dev
# Or with Netlify CLI
netlify dev

# Production build
npm run build
```

The dev server runs on `http://localhost:3000`. Netlify Dev wraps it at `http://localhost:8888`.

## Deployment

The site deploys automatically to Netlify on push. Configuration in `netlify.toml`:
- Build command: `vite build`
- Publish directory: `dist/client`
