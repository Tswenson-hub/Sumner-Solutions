# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

React + TypeScript portfolio website built with Vite and styled with Tailwind CSS v4. Generated from a Figma design. Single-page application with scroll-snapping sections.

## Commands

```bash
npm i              # Install dependencies
npm run dev        # Start dev server on port 3000 (auto-opens browser)
npm run build      # Production build to /build directory
```

No linting, testing, or CI/CD is configured.

## Architecture

**Entry point:** `index.html` → `src/main.tsx` → `src/App.tsx`

**App.tsx is the main file (~1100 lines).** It contains all section components inline rather than in separate files:
- `Navigation` – fixed top nav with smooth scroll-to-section and social links
- `HeroSection` – typewriter animation, profile photo, ConveyorBelt tech stack scroller
- `ProjectsSection` – interactive ProjectBubble components with hover animations and iframe previews
- `CertificationsSection` – education, certifications with scroll-triggered animations via IntersectionObserver

**Component directories:**
- `src/components/ui/` – 50+ Radix UI wrapper components (shadcn/ui pattern)
- `src/components/figma/` – Figma-exported components (ImageWithFallback)
- `src/imports/` – Figma-exported page layouts and SVG constants

**Path alias:** `@` maps to `src/` (configured in vite.config.ts)

**vite.config.ts** contains extensive dependency aliases for Radix UI packages and Figma asset path mappings.

## Styling

- Tailwind CSS v4 utility-first with custom Poppins font
- Dark background (#1f1f1f) with cyan (#0FFCBE) and blue (#106EBE) accent colors
- CSS keyframe animations (conveyor belt, typewriter) plus Motion library for complex animations
- Custom scrollbar theming in globals.css

## State Management

Local useState/useEffect hooks only — no global state library. IntersectionObserver tracks section visibility for scroll-triggered animations.
