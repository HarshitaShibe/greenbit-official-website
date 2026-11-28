# Greenbit Solutions — Official Website

The marketing website for **Greenbit Solutions**, a Gurugram-based company that builds AI solutions and runs sustainability work and research.

Live site: [greenbitsolutions.in](https://greenbitsolutions.in)

Built with **React 19 + TypeScript + Vite**, styled with **Tailwind CSS**, animated with **Framer Motion / GSAP**, and rendered with **Three.js / OGL** shader visuals. Contact forms go to PHP handlers on Hostinger.

> 🎓 I designed and built this website end to end as a **Frontend Development Intern at Greenbit Solutions**.

![Greenbit Solutions — Home](docs/screenshots/home.webp)

---

## ✨ Features

- **Cinematic hero** with a video background, a fallback image and a typewriter headline
- **Editorial product showcase**: an animated products section, an ecosystem artwork, an ambient shader field, a ticker and reveal-on-scroll effects
- **Dedicated product pages**:
  - Conference Management Toolkit
  - Accreditation Intelligence Platform (NBA/NAAC)
  - Smart IoT Home Garden Robot
- **Company pages**: About Us, Industries, Careers, Contact
- **Contact form** that sends email through PHPMailer over SMTP
- **SEO built in**: a per-route `useSEO` hook for title, meta, Open Graph and JSON-LD, plus `sitemap.xml` and `robots.txt`
- **Production `.htaccess`**: the SPA routing fallback, gzip compression, browser caching and security headers
- Responsive layout with a frosted-glass navbar and scroll-spy

---

## 📸 Screenshots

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

## 🛠 Tech Stack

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

## 📁 Project Structure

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

## 🚀 Getting Started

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

## 📦 Deployment (Hostinger)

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

> ⚠️ **Never commit real SMTP credentials.** Keep them only on the server, for example in a `config.php` outside version control (add it to `.gitignore`) or in environment variables. Once the site is live, set `ALLOWED_ORIGIN` to your own domain instead of `*`.

---

## 🔍 SEO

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

---

## 🏢 About Greenbit Solutions

Greenbit Solutions builds intelligent systems that simplify complexity, automate operations and create measurable impact. Its work spans education, sustainability, infrastructure and AI.

📍 196G, Second Floor, F-Block, Sector 57, Gurugram, Haryana 122001, India
✉️ [info@greenbitsolutions.in](mailto:info@greenbitsolutions.in)

---

## 👩‍💻 Designed & Developed by

**Harshita Shibe**, Frontend Development Intern at Greenbit Solutions · [LinkedIn](https://www.linkedin.com/in/harshita-shibe-a53488327/)

During the internship I built the whole frontend: the UI/UX design, the component architecture, the animations and shader visuals, the product pages, the contact form integration, SEO, and deployment on Hostinger.

---

© Greenbit Solutions. All rights reserved.
