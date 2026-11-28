<div align="center">

<h1>Greenbit Solutions — Official Website</h1>

<p><em>Engineering intelligence for sustainable impact.</em></p>

<p>
  <a href="https://greenbitsolutions.in"><img src="https://img.shields.io/badge/website-live-2F5D45?style=flat&logo=googlechrome&logoColor=white" alt="Website" /></a>
  <img src="https://img.shields.io/badge/React-19.2-087EA4?style=flat&logo=react&logoColor=white" alt="React" />
  <img src="https://img.shields.io/badge/TypeScript-6.0-3178C6?style=flat&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Vite-8.0-646CFF?style=flat&logo=vite&logoColor=white" alt="Vite" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-3.4-06B6D4?style=flat&logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/Three.js-0.184-000000?style=flat&logo=threedotjs&logoColor=white" alt="Three.js" />
  <img src="https://img.shields.io/badge/deployed_on-Hostinger-673DE6?style=flat&logo=hostinger&logoColor=white" alt="Hostinger" />
  <img src="https://img.shields.io/badge/license-proprietary-555555?style=flat" alt="License" />
</p>

<p>
  <a href="https://greenbitsolutions.in">Live Site</a> &nbsp;•&nbsp;
  <a href="#screenshots">Screenshots</a> &nbsp;•&nbsp;
  <a href="#getting-started">Getting Started</a> &nbsp;•&nbsp;
  <a href="#deployment-hostinger">Deployment</a> &nbsp;•&nbsp;
  <a href="#designed--developed-by">Author</a>
</p>

</div>

---

The official website for **Greenbit Solutions**, a Gurugram-based company that builds AI solutions and runs sustainability work and research.

Built with **React 19 + TypeScript + Vite**, styled with **Tailwind CSS**, animated with **Framer Motion / GSAP**, and rendered with **Three.js / OGL** shader visuals. Contact forms go to PHP handlers on Hostinger.

> As an **SDE Intern at Greenbit Solutions**, I did this official company website end to end: the **UI/UX design**, the **development**, **SEO & GEO**, and **deployment** to production.

<p align="center"><img src="docs/screenshots/home.webp" alt="Greenbit Solutions home page" width="100%" /></p>

---

## Features

- **Cinematic hero** with a video background, a fallback image and a typewriter headline
- **Editorial product showcase**: an animated products section, an ecosystem artwork, an ambient shader field, a ticker and reveal-on-scroll effects
- **Dedicated product pages**:
  - Conference Management Toolkit
  - Accreditation Intelligence Platform (NBA/NAAC)
  - Smart IoT Home Garden Robot
- **Company pages**: About Us, Industries, Careers, Contact
- **Contact form** that sends email through PHPMailer over SMTP
- **SEO**: a per-route `useSEO` hook for title, meta description, canonical, Open Graph and keywords, plus `sitemap.xml` and `robots.txt`
- **GEO (Generative Engine Optimization)**: Schema.org JSON-LD structured data (`Organization`, `SoftwareApplication`, `AboutPage`, `ContactPage`, `WebPage`), and a `robots.txt` that allows AI crawlers (GPTBot, OAI-SearchBot, ChatGPT-User, PerplexityBot, ClaudeBot, Google-Extended) so AI search tools can cite the brand in their answers
- **UI/UX**: a custom design system with a muted sage and emerald palette, editorial layouts, a frosted-glass navigation bar, micro-interactions and a fully responsive design
- **Production `.htaccess`**: the SPA routing fallback, gzip compression, browser caching and security headers
- Responsive layout with a frosted-glass navbar and scroll-spy

---

## Screenshots

### Home

| How Greenbit Works | Product Ecosystem |
|---|---|
| ![How Greenbit Works](docs/screenshots/home-editorial.webp) | ![Product Ecosystem](docs/screenshots/home-products.webp) |

### Pages

| About Us | Industries |
|---|---|
| ![About Us](docs/screenshots/about.webp) | ![Industries](docs/screenshots/industries.webp) |

| Careers | Contact |
|---|---|
| ![Careers](docs/screenshots/careers.webp) | ![Contact](docs/screenshots/contact.webp) |

### Product Page & Mobile

| Conference Management Toolkit | Mobile |
|---|---|
| ![Conference Management Toolkit](docs/screenshots/product-conference-toolkit.webp) | <img src="docs/screenshots/mobile-home.webp" alt="Mobile home" width="260" /> |

---

## Tech Stack

| Layer | Tools |
|---|---|
| Framework | React 19, TypeScript, Vite |
| Routing | React Router v7 |
| Styling | Tailwind CSS, PostCSS, `clsx`, `tailwind-merge` |
| Animation | Framer Motion / Motion, GSAP |
| 3D / Shaders | Three.js, OGL, postprocessing, `@paper-design/shaders-react` |
| Icons | Lucide React |
| Backend (forms) | PHP + PHPMailer (Hostinger SMTP) |

---

## Project Structure

```
├── public/
│   ├── products/              # Product GIFs / previews
│   ├── images/                # Static images & orb fallbacks
│   ├── hero.mp4               # Hero background video
│   ├── send.php               # Contact form handler (ConnectWithUs section)
│   ├── contact-handler.php    # Contact form handler (Contact page)
│   ├── .htaccess              # SPA routing, caching, security headers
│   ├── sitemap.xml
│   └── robots.txt
├── src/
│   ├── components/
│   │   ├── layout/            # Navbar
│   │   ├── sections/          # Hero, ProofSection, products/* sections
│   │   └── ui/                # Typewriter and other UI primitives
│   ├── pages/
│   │   ├── products/          # ConferenceToolkit, NbaNaacFramework, HomeGardenRobot
│   │   ├── AboutUs.tsx
│   │   ├── Careers.tsx
│   │   ├── Contact.tsx
│   │   └── Industries.tsx
│   ├── data/products.ts       # Product content (single source of truth)
│   ├── hooks/useSEO.ts        # Per-page SEO hook
│   ├── App.tsx                # Routes
│   └── main.tsx
├── tailwind.config.js
└── vite.config.ts
```

### Routes

| Path | Page |
|---|---|
| `/` | Home (Hero → Editorial Transition → Products) |
| `/about` | About Us |
| `/industries` | Industries |
| `/careers` | Careers |
| `/contact` | Contact |
| `/products/conference-toolkit` | Conference Management Toolkit |
| `/products/nba-naac-framework` | Accreditation Intelligence Platform |
| `/products/home-garden-robot` | Smart IoT Home Garden Robot |

---

## Getting Started

**Prerequisites:** Node.js 20+ and npm

```bash
# Clone
git clone https://github.com/HarshitaShibe/Greenbit-Website-Startup-.git
cd Greenbit-Website-Startup-

# Install dependencies
npm install

# Start dev server (http://localhost:5173)
npm run dev
```

### Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the Vite dev server with HMR |
| `npm run build` | Type-check and build for production into `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |

> **Note:** The PHP form handlers don't run on the Vite dev server. You can only test form submission on a PHP-enabled host, or with a local PHP server.

---

## Deployment (Hostinger)

1. Run `npm run build`.
2. Upload the **contents** of `dist/` to `public_html/`. The PHP handlers and `.htaccess` are copied there from `public/`.
3. Upload PHPMailer's `src` folder to `public_html/PHPMailer/src`, or install it with Composer: `composer require phpmailer/phpmailer`.
4. Set your SMTP settings in `send.php` / `contact-handler.php` (see below).
5. Turn on SSL in hPanel, then check that client-side routes like `/about` load directly. This tests the `.htaccess` fallback.

### Contact form configuration

Both handlers read these values:

```php
SMTP_HOST   = 'smtp.hostinger.com'
SMTP_PORT   = 465
SMTP_USER   = 'your-mailbox@yourdomain.com'
SMTP_PASS   = '<your-mailbox-password>'
TO_EMAIL    = 'info@yourdomain.com'
```

> **Important:** **Never commit real SMTP credentials.** Keep them only on the server, for example in a `config.php` outside version control (add it to `.gitignore`) or in environment variables. Once the site is live, set `ALLOWED_ORIGIN` to your own domain instead of `*`.

---

## SEO & GEO

Call `useSEO()` **once per route-level page**, never inside child sections:

```tsx
useSEO({
  title: "About Us | Greenbit",
  description: "…",
  path: "/about",
  keywords: "greenbit, …",
  jsonLd: { "@context": "https://schema.org", "@type": "AboutPage" },
});
```

Whenever you add a new route, update `public/sitemap.xml` too.

**GEO:** give each page JSON-LD structured data through the `jsonLd` field, so generative engines (ChatGPT, Perplexity, Claude, Google AI Overviews) can understand the company and its products and cite them correctly. The AI crawler rules are in `public/robots.txt`.

---

## About Greenbit Solutions

Greenbit Solutions builds intelligent systems that simplify complexity, automate operations and create measurable impact. Its work spans education, sustainability, infrastructure and AI.

**Address:** 196G, Second Floor, F-Block, Sector 57, Gurugram, Haryana 122001, India  
**Email:** [info@greenbitsolutions.in](mailto:info@greenbitsolutions.in)

---

## Designed & Developed by

**Harshita Shibe**, SDE Intern at Greenbit Solutions  
[LinkedIn](https://www.linkedin.com/in/harshita-shibe-a53488327/)

I designed, developed and deployed this official website on my own during my internship:

- **UI/UX design**: the visual identity, the layouts, the interactions and the responsive behaviour
- **Development**: the React + TypeScript architecture, the components, the animations and shader visuals, the product pages, and the contact form backend
- **SEO & GEO**: meta tags, structured data, the sitemap, and making the site visible to AI and generative search engines
- **Deployment**: the production build, Hostinger hosting, the server config (`.htaccess`) and the email setup

---

<p align="center"><sub>© Greenbit Solutions. All rights reserved.</sub></p>
