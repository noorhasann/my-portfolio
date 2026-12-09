# Noor Hasan Shaikh — Portfolio

Personal portfolio for **Noor Hasan Shaikh** (Aspiring Software & Backend Engineer), featuring a neo-brutalist editorial main site, dedicated project write-ups, a printable résumé view, and an interactive infinite-canvas desk mode.

## Features & Routes

- **`/` — Main Portfolio**
  - Sticky header with light/dark theme toggle (`Cream` ↔ `Tokyo Night`)
  - Hero, About, Toolbox/Skills, collapsible Experience card, Selected Work showcase, interactive 53-week GitHub contribution heatmap, Education, Certifications, Languages, Contact, and Canvas promo
  - Smooth scrolling powered by [Lenis](https://github.com/darkroomengineering/lenis) and custom hollow ring cursor on desktop
- **`/canvas` — Interactive Desk Mode**
  - Pan & zoom infinite grid workspace with draggable colored-titlebar windows
  - macOS-style squircle dock, onboarding tour, and `Cmd/Ctrl + K` command palette
  - 20 selectable color themes (`Cream`, `Tokyo Night`, Catppuccin, Dracula, Nord, Rosé Pine, Gruvbox, Everforest, Kanagawa, Solarized, One Dark, Lab) and optional Web Audio UI click cues
- **`/work/[slug]` — Project Write-Ups**
  - Multi-slide interactive preview carousel, feature breakdown, architecture notes, tech stack, and GitHub links:
    - `/work/intelligent-ai-assistant`
    - `/work/flask-blog-engine`
    - `/work/ai-sentiment-analysis`
    - `/work/house-price-prediction`
- **`/resume` — Printable Résumé**
  - Clean résumé view with a **Print / Save as PDF** action

## Tech Stack

- **Framework:** Next.js 15 (App Router) & React 19
- **Language:** TypeScript
- **Styling:** Custom CSS with `[data-theme]` CSS custom properties & `Space Grotesk` + `JetBrains Mono` fonts
- **Icons & Smooth Scroll:** `lucide-react`, `lenis`

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

```bash
# Create production build
npm run build

# Start production server
npm run start
```

## Customization

- **Profile, Skills, Experience, Projects & Education:** Edit [`src/data/portfolio.ts`](src/data/portfolio.ts).
- **Color Themes:** Edit or add palettes in [`src/data/themes.ts`](src/data/themes.ts).
- **Profile Photo:** Replace [`public/pfp/noor.jpg`](public/pfp/noor.jpg) with your preferred portrait image.

## Deployment (Free)

### Vercel (Recommended)

1. Push this repository to GitHub.
2. Import the repository at [vercel.com](https://vercel.com) and click **Deploy** (zero configuration required).

### Static Export (GitHub Pages / Cloudflare Pages)

Add `output: "export"` to `next.config.ts` and run `npm run build` to output static files to `out/`.

## Contact

- **Email:** [noorhasann2809@gmail.com](mailto:noorhasann2809@gmail.com)
- **GitHub:** [github.com/noorhasann](https://github.com/noorhasann)
- **LinkedIn:** [linkedin.com/in/noor-hasan-shaikh-67677b373](https://www.linkedin.com/in/noor-hasan-shaikh-67677b373/)
