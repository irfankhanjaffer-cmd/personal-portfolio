# Irfan Khan J — Portfolio ("Signal from Noise")

Built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **React Three Fiber / Three.js**, **Framer Motion**, and **Lucide Icons**.

## Features
- **Intro Loader** (≤1.5s, once per session, skippable) — points converge into an `IK` monogram.
- **Floating Glass Dock Navigation** with active-section indicator and accessible mobile menu.
- **Hero WebGL Particle Portrait** — automatically samples `public/images/portrait.jpg` when present, responds to pointer movement, dissolves into a data network on scroll, pauses offscreen, caps DPR, and includes a clean procedural signal-portrait fallback plus a no-WebGL fallback.
- **3D Data Core Skills Section** — selecting a category shifts the core hue and updates the real HTML skills list & linked projects (no percentage bars).
- **Projects & Expandable Case Studies** — animated pipeline flow diagram (`Raw Data → Cleaning & EDA → PostgreSQL → Power BI`) and detailed case studies for E-Commerce Pipeline and MindTwin (`In progress`).
- **Scroll-Drawn Experience Timeline** clearly labeled by type (`Entrepreneurship`, `Project-based`, `Virtual Internship`).
- **Certifications & Compact Vmakitec Founder Section**.
- **Public Resume (`/resume`)** — clean, ATS-friendly, print-ready copy **without your phone number**.
- **Validated Contact Form** — supports Formspree or Web3Forms via environment variables (no secrets in git). Never fakes success if unconfigured.
- **SEO & Accessibility** — metadata, Open Graph image (`/opengraph-image`), `sitemap.xml`, `robots.txt`, Person JSON-LD structured data, skip link, keyboard support, and `prefers-reduced-motion`.

## Adding Your Real Assets
1. **Portrait photo:** Place a sharp, front-facing, well-lit photo with a plain/dark background at:
   `public/images/portrait.jpg`
   The hero WebGL canvas will automatically sample it into a recognizable particle portrait.
2. **Project screenshots:** Place screenshots at:
   - `public/images/projects/ecommerce-dashboard.png`
   - `public/images/projects/mindtwin-preview.png`
3. **Certificate images (optional):**
   - `public/images/certificates/oracle-agentic-ai.png`
   - `public/images/certificates/nptel-bi-analytics.png`

## Updating Content
All text, skills, projects, experience, certifications, and links live in one typed config file:
`src/content/site.ts`

## Enabling Live Contact Form Delivery
Copy `.env.example` to `.env.local` and configure **one** provider:
- **Formspree:** `NEXT_PUBLIC_FORMSPREE_ENDPOINT=https://formspree.io/f/your_form_id`
- **Web3Forms:** `NEXT_PUBLIC_WEB3FORMS_KEY=your_access_key`

## Local Development & Verification
```bash
npm install
npm run dev
npm run typecheck
npm run build
```

## Deploy to Vercel
Push to GitHub, import the repository in Vercel, set `NEXT_PUBLIC_SITE_URL` and your contact form env var, and deploy.
