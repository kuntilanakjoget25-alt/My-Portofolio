# REVALDI.OS V2

Interactive developer-workspace portfolio for **Revaldi Dava Saputra**, built exactly to the `Revaldi.os.md` specification.

## Tech Stack
- Next.js 15 (App Router) + React 19 + TypeScript (strict)
- Tailwind CSS 4 (CSS-based design tokens in `src/app/globals.css`)
- Framer Motion (component/page animation) + GSAP (installed, ready for cinematic sequences)
- Lenis (installed, ready for smooth scroll where needed)
- Radix UI primitives (Dialog) styled in shadcn conventions
- Lucide React icons
- Self-hosted variable fonts: Cascadia Code, Inter, JetBrains Mono (all OFL-licensed, via `next/font/local`)

## Getting Started
```bash
npm install
npm run dev
```
Visit http://localhost:3000

## Build
```bash
npm run build
npm start
```

## Project Structure
```
src/
  app/                # Next.js App Router entry (layout, page, globals.css)
  components/
    background/        # 8-layer animated background system
    certificates/       # Certificate gallery + fullscreen viewer
    contact/             # Contact channels + validated form
    hero/                    # Hero workspace
    layout/                  # Navbar, Footer, Boot screen, Providers
    projects/                # Project grid, search, filters
    skills/                    # Cyber Skills Dashboard (glass cards, GSAP scroll-in + progress bars)
    shared/                     # Custom cursor
    ui/                          # Button, Badge, GlassPanel primitives
  data/                # Typed content: projects, certificates, skills, contact
  hooks/               # useAudio, useWorkspace, useTyping, useLocalStorage, etc.
  lib/                 # cn() utility, syntax highlighter
  types/               # Shared TypeScript interfaces
public/
  audio/               # click, hover, transition, success, error, intro (boot) sounds
  certificates/        # Original PDFs + rasterized preview images
  images/              # Profile photo
  screenshots/         # Project screenshots
```

## Notes / Known Simplifications
- Instagram, GitHub, and LinkedIn links are intentionally left inactive ("Coming Soon") — the client asked to hide these until real handles are provided. Update `src/data/contact.ts` once available.
- Audio file names differ slightly from the doc's originals — `intro.mp3` is used as the boot sound and `eror.mp3` as the error sound (matches the assets actually provided).
- No background-music loop is wired up since no such track was provided in the asset pack.
- The Skills workspace is a Cyber Skills Dashboard (4 glass cards: Frontend, Networking, Arduino & IoT, Tools) with GSAP scroll-triggered fade-up entrances, animated 0→N% progress bars, a gentle idle float, CSS-only hover glow/lift, and a lightweight canvas particle field scoped to that section only. The earlier simulated IDE/terminal was fully removed per request.
