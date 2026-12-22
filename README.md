# bridgr — Solar Energy Website

A premium, fully responsive marketing website for **bridgr**, a solar energy engineering and installation company. Built as a single-page application with React (Vite), Tailwind CSS, Framer Motion and Lucide icons.

The design direction is **bold, classic and editorial**: deep forest green and warm ivory foundations, restrained champagne accents, oversized typography, generous whitespace, full-bleed photography and understated motion.

---

## Table of contents

1. [Quick start](#quick-start)
2. [Pages & routes](#pages--routes)
3. [Homepage sections](#homepage-sections)
4. [Design system](#design-system)
5. [Project structure](#project-structure)
6. [Editing content & placeholders](#editing-content--placeholders)
7. [Contact form integration](#contact-form-integration)
8. [Motion & accessibility](#motion--accessibility)
9. [Performance & SEO](#performance--seo)
10. [Deployment](#deployment)

---

## Quick start

**Requirements:** Node.js 20.19+ (or 22.12+) and npm.

```bash
# Install dependencies
npm install

# Start the development server (http://localhost:5173)
npm run dev

# Create a production build in /dist
npm run build

# Preview the production build locally
npm run preview
```

---

## Pages & routes

| Route        | Page          | Purpose                                                                 |
| ------------ | ------------- | ----------------------------------------------------------------------- |
| `/`          | Home          | Full marketing experience: hero, credibility, about, services, projects, process, CTA |
| `/about`     | About Us      | Company story, mission, approach and values                              |
| `/services`  | Services      | Detailed breakdown of all six solar solutions                            |
| `/projects`  | Projects      | Filterable portfolio of featured installations                           |
| `/contact`   | Contact       | Validated enquiry form, direct phone/email links and office details     |
| `*`          | Not Found     | Friendly fallback page with links back to safety                         |

- Navigation is implemented with `react-router-dom`.
- Hash anchors (e.g. `/#services`, `/#projects`) smoothly scroll to homepage sections, including when navigating from another page.
- Each page updates `document.title` and the meta description.
- A skip-to-content link, focus management on route change and scroll restoration are included.

---

## Homepage sections

1. **Navigation** — Transparent over the hero, transitions to a solid ivory bar on scroll. Responsive mobile drawer with keyboard support and active-route states.
2. **Hero** — Full-viewport cinematic solar imagery, subtle parallax, dark editorial overlay, oversized headline *"Powering Tomorrow. Today."*, two primary CTAs, a floating capability panel and a scroll cue.
3. **Trust & Credibility** — Animated counters for projects completed, customers served, installed capacity and years of experience. Activated on scroll into view.
4. **About** — Two-column editorial composition with layered photography, mission statement and a link to the About page.
5. **Services & Solutions** — Asymmetrical grid featuring Residential, Commercial, Industrial, Battery Storage, Hybrid Systems and Maintenance.
6. **Why Choose Us** — Dark split layout with sticky heading and six numbered advantages: engineering, equipment, installation, efficiency, support and tailored solutions.
7. **Featured Projects** — Editorial gallery with varied image proportions, project metadata and a link to the full portfolio.
8. **Our Process** — Five-step timeline (Consultation → Site Assessment → System Design → Installation → Testing & Handover), horizontal on desktop and vertical on mobile.
9. **Final CTA** — Full-bleed closing panel: *"Your Energy Future Starts Here."*
10. **Footer** — Brand mark, description, navigation, services, contact details, social links and copyright.

---

## Design system

All tokens live in `src/index.css` under Tailwind CSS v4's `@theme` block, so they are available as utility classes (`bg-forest-900`, `text-champagne-400`, etc.).

### Colour palette

| Token              | Hex       | Role                                            |
| ------------------ | --------- | ----------------------------------------------- |
| `forest-950`       | `#08120D` | Deepest dark, footer and overlays               |
| `forest-900`       | `#0E1D15` | Primary dark surface                            |
| `forest-800`       | `#142B1F` | Elevated dark surface                           |
| `forest-700`       | `#1E3F2D` | Borders and highlights on dark                  |
| `forest-600`       | `#2B5740` | Primary brand green (light backgrounds)         |
| `ivory-50`         | `#FBF9F4` | Lightest background                             |
| `ivory-100`        | `#F5F1E8` | Warm off-white page background                  |
| `ivory-200`        | `#EAE4D7` | Subtle borders and dividers on light            |
| `champagne-300`    | `#E4CD9B` | Accent text on dark                             |
| `champagne-400`    | `#D2B170` | Muted solar accent                              |
| `champagne-500`    | `#B8935A` | Accent on light backgrounds                     |
| `stone-500/600`    | `#6F736E` / `#565A56` | Supporting body text                  |

### Typography

- **Display / headings:** `Manrope` (600–800), tight tracking (`-0.02em` to `-0.04em`).
- **Editorial accents:** `Instrument Serif` (italic) for emphasis words and pull quotes.
- **Body / UI:** `Manrope` (400–600).
- Fonts are loaded from Google Fonts in `index.html` with `display=swap` and system-font fallbacks.

### Spacing & shape

- Container: `.container-x` (`max-w-[1400px]`, responsive gutters).
- Section padding: `.section-y` (`py-20 sm:py-28 lg:py-36`).
- Corners are restrained: buttons use `rounded-full` or small radii; cards use sharp-to-small radii to keep the architectural feel.
- Borders and shadows are subtle, never glossy.

### Motion

- Centered on `framer-motion`: fade-up section reveals, staggered headlines, animated counters, gentle image scale-ins, refined hover states and a subtle hero parallax.
- **`prefers-reduced-motion` is respected** via Framer Motion's `useReducedMotion` and a global CSS fallback that disables transforms/animations.
- Timing is consistent: `0.6–0.8s` for reveals with an `[0.22, 1, 0.36, 1]` ease; short `0.2–0.3s` for interactions.

---

## Project structure

```
bridgr/
├── README.md
├── index.html                 # SEO metadata, font loading, JSON-LD
├── package.json
├── vite.config.js
├── public/
│   ├── favicon.svg
│   └── images/              # bridgr installation photography (public assets)
└── src/
    ├── main.jsx               # Entry point + Router
    ├── App.jsx                # Route definitions and layout shell
    ├── index.css              # Tailwind import, design tokens, base styles
    ├── data/
    │   └── site.js            # Single source of truth for all editable content
    ├── hooks/
    │   ├── useCountUp.js      # Reduced-motion-aware animated counter
    │   └── usePageMeta.js     # Per-page title and meta description
    ├── components/
    │   ├── layout/
    │   │   ├── Navbar.jsx
    │   │   ├── Footer.jsx
    │   │   ├── Logo.jsx
    │   │   └── ScrollManager.jsx
    │   ├── ui/
    │   │   ├── Button.jsx      # Link / button / external variants
    │   │   ├── Reveal.jsx      # Fade-up viewport reveal
    │   │   ├── Counter.jsx     # Animated statistic
    │   │   ├── Eyebrow.jsx
    │   │   └── PageHero.jsx    # Shared inner-page hero
    │   ├── sections/           # Homepage sections
    │   │   ├── Hero.jsx
    │   │   ├── TrustStats.jsx
    │   │   ├── AboutPreview.jsx
    │   │   ├── ServicesPreview.jsx
    │   │   ├── WhyChooseUs.jsx
    │   │   ├── FeaturedProjects.jsx
    │   │   ├── Process.jsx
    │   │   └── FinalCTA.jsx
    │   └── forms/
    │       └── ContactForm.jsx # Validated enquiry form
    └── pages/
        ├── Home.jsx
        ├── About.jsx
        ├── Services.jsx
        ├── Projects.jsx
        ├── Contact.jsx
        └── NotFound.jsx
```

---

## Editing content & placeholders

Nearly all copy, images, links and figures live in **`src/data/site.js`**. Update that file to change content without touching components.

> **Important — placeholder content**
> The brief requires that no company facts, statistics or project records are fabricated. The following items remain placeholders in `src/data/site.js` and **must be replaced with verified company information before launch**:
>
> - **Social URLs** — LinkedIn, Instagram and X profile links (`siteConfig.socials`).
> - **Statistics** — projects completed, customers served, installed capacity, years of experience. The statistics strip displays an "illustrative figures" note until real values are supplied.
> - **Projects** — sample project names, locations and descriptions for the portfolio layout.
> - **Photography** — a mix of bridgr's own installation photos (in `public/images/`, with clean kebab-case names) and curated Unsplash stand-ins for the remaining slots. Replace the remaining Unsplash URLs with real photography (recommended: 1600–2400px wide, WebP/AVIF).
>
> Contact details (phone numbers, email and Taifa, Accra location) are already wired to bridgr's supplied information in `siteConfig` and the JSON-LD block in `index.html`.
>
> The headline, service descriptions, process, "why choose us" advantages, CTA copy and navigation are brand-appropriate authored copy and can also be freely edited.

### Adding or editing a service / project

- **Services:** add an entry to `services` in `src/data/site.js` with `id`, `number`, `title`, `tagline`, `description`, `image`, `icon` (a Lucide icon name mapped in `ServicesPreview`/`Services`), `features[]`.
- **Projects:** add an entry to `projects` with `id`, `title`, `category`, `location`, `year`, `description`, `image`, `size` (`large` / `standard` / `wide`) and optional `featured`.
- **Images:** self-hosted bridgr photos live in `public/images/` and are referenced as `/images/<file>.jpg`; Unsplash URLs use `?auto=format&fit=crop&w=...&q=80` for optimisation. Keep filenames lowercase and kebab-cased.

---

## Contact form integration

`src/components/forms/ContactForm.jsx` implements complete client-side behaviour:

- Required field validation (name, email, phone optional, service interest, message) with inline, screen-reader-friendly error messages.
- Email format validation and a minimum character count on the message.
- Loading state, disabled submit while sending and a clear success confirmation panel.
- Honeypot field spam protection and an accessible status region (`role="status"`).

**It does not yet send data anywhere.** The submission handler contains a clearly marked integration point:

```js
// TODO: Replace this simulated submission with a real API request, e.g.:
// await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(values) })
```

Recommended options: a serverless function (Vercel/Netlify Functions), Formspree, Resend, or your CRM's public endpoint. Keep validation server-side as well.

Other clickable contact points (`tel:`, `mailto:`) are wired to `siteConfig.phones`, `siteConfig.email` and `siteConfig.address` — update them there.

---

## Motion & accessibility

- Semantic landmarks (`header`, `nav`, `main`, `section`, `footer`), single `<h1>` per page and ordered headings.
- Visible `:focus-visible` styles on all interactive elements.
- Mobile menu closes on `Escape` and route change; `aria-expanded` / `aria-controls` are managed.
- Form errors use `aria-invalid` and `aria-describedby`; the success message is announced.
- Decorative icons are `aria-hidden`; meaningful icon buttons carry accessible names.
- Reduced-motion users receive static, fully visible content instead of animated reveals.
- Colour pairings target WCAG AA contrast (ivory on forest, charcoal on ivory, champagne on dark surfaces).

---

## Performance & SEO

- Below-the-fold images use `loading="lazy"` and `decoding="async"`; the hero image is eagerly loaded with high fetch priority.
- Unsplash URLs request optimised widths and modern formats (`auto=format`).
- Route-level code splitting via `React.lazy` + `Suspense` keeps the initial bundle lean.
- `index.html` includes title, description, theme colour, Open Graph/Twitter tags and `LocalBusiness` JSON-LD structured data.
- Small, reusable components; content is data-driven and static (no unnecessary state or effects).
- Production build verified with no console errors or broken internal links.

---

## Deployment

The output is a static SPA (`dist/`). GitHub Pages deployment is automated by `.github/workflows/deploy.yml` whenever changes are pushed to `main`.

### GitHub Pages

1. In the repository, open **Settings → Pages** and set the source to **GitHub Actions**.
2. Push to `main`; the workflow installs from `package-lock.json`, builds the site with the `/bridgr/` base path, copies `index.html` to `404.html` for React Router route refreshes, and deploys `dist/`.
3. Check the **Actions** tab for deployment status. The site URL is `https://emerviceio-pixel.github.io/bridgr/`.

Vite's base path is enabled only in the GitHub Actions environment, so local development continues to use `/`. Local installation photos and the favicon use that same base-aware path.

### Other static hosts

- **Vercel / Netlify:** build command `npm run build`, output directory `dist`. Configure a rewrite so all routes fall back to `/index.html` (Netlify: `/*  /index.html  200`; Vercel: SPA rewrite in `vercel.json`).
- **Other hosts:** ensure the same SPA fallback rule for `/about`, `/services`, `/projects` and `/contact`.

Before going live, replace every item listed under [Editing content & placeholders](#editing-content--placeholders) and connect the contact form endpoint.

---

## Credits

- Photography: bridgr installation photography (`public/images/`) plus [Unsplash](https://unsplash.com) stand-in imagery for remaining slots.
- Icons: [Lucide](https://lucide.dev).
- Animations: [Framer Motion](https://www.framer.com/motion/).
