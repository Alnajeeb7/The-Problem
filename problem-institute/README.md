# The Problem Institute

A dark-mode, minimal, research-institution-grade website for global problem evaluation and impact analysis.

## Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Charts:** Recharts
- **Icons:** Lucide React
- **Font:** Inter (Google Fonts)

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout with Inter font
│   ├── page.tsx            # Home page (assembles all sections)
│   ├── globals.css         # Global styles + CSS variables
│   └── submit/
│       └── page.tsx        # Problem submission page
│
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx      # Sticky nav with scroll transparency
│   │   └── Footer.tsx      # Full-detail footer
│   │
│   └── sections/
│       ├── Hero.tsx           # Full-screen hero with grid bg
│       ├── StatsBar.tsx       # Animated stats strip
│       ├── LogoStrip.tsx      # Infinite-scroll partner logos
│       ├── About.tsx          # Organization description + values
│       ├── Framework.tsx      # 12-dimension evaluation grid
│       ├── FeaturedProblems.tsx  # Problem cards with scores
│       ├── AIProcess.tsx      # Evaluation pipeline steps
│       ├── ResearchDashboard.tsx  # Recharts bar/radar/line
│       ├── Experts.tsx        # Expert review board cards
│       ├── Timeline.tsx       # Organization history
│       ├── CallToAction.tsx   # Final CTA section
│       └── SubmitForm.tsx     # Multi-section form + animation
│
├── lib/
│   ├── data.ts             # All static content / constants
│   └── utils.ts            # cn() utility (clsx + twMerge)
│
└── types/
    └── index.ts            # Shared TypeScript types
```

## Design Tokens

All design decisions are centralized in `src/app/globals.css`:

```css
--bg: #090909           /* Page background */
--card: #111111         /* Primary card background */
--card2: #161616        /* Hover card background */
--border: rgba(255,255,255,0.07)
--border-hover: rgba(255,255,255,0.14)
--green: #6BE675        /* Success / active indicator */
--red: #FF5B5B          /* Critical priority */
--orange: #FFA45B       /* High priority */
--yellow: #FFD45B       /* Elevated priority */
```

## Pages

| Route | Description |
|-------|-------------|
| `/` | Full landing page |
| `/submit` | Problem submission form with AI evaluation animation |

## Adding Real Backend

To connect real data:

1. **Supabase** — add `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` to `.env.local`
2. **AI Evaluation** — wire `OpenAI` or `Anthropic` API in a Route Handler at `src/app/api/evaluate/route.ts`
3. **Auth** — add Clerk or NextAuth to `src/app/layout.tsx`

## Deployment

```bash
npm run build
```

Deploy to Vercel — zero configuration required with Next.js.
