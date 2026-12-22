# Irfan Khan J — Portfolio (Clean Editorial Edition)

A calm, magazine-inspired portfolio built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and a lightweight **2D Canvas dot-field** (no heavy 3D, no photo required).

## Design System
- Background: `#F4F2ED` (warm off-white)
- Ink: `#111111`
- Muted: `#66645F`
- Single accent: `#2F4BFF` (cobalt)
- Typography: **Instrument Serif** (headings), **Inter** (body), **JetBrains Mono** (data labels)

## Features
- **Hero Dot-Field Canvas:** Animates smoothly from random scatter → clean data chart → `"IK"` monogram, with a quiet manual toggle (`01 Scatter · 02 Chart · 03 IK`) and pointer response.
- **No Photo Required:** Includes an optional `portrait` field in `src/content/site.ts`. Leave it empty (`""`) and the hero remains 100% complete.
- **Large Editorial Project Spreads:** Original SVG architecture diagrams clearly labeled **`Illustration`**, clip-path wipe + parallax reveal, desktop-only `"View"` custom cursor pill, and smooth shared-element Case Study modals.
- **Interactive Skills Index:** Grouped as in the resume (no percentage bars). Hovering or tapping any skill highlights related projects in cobalt `#2F4BFF`.
- **Experience & Certifications:** Clean editorial rule-separated rows and text-only certification list (no invented links or images).
- **Public Resume (`/resume`):** Print-ready copy with phone number omitted.
- **Validated Contact Form:** Supports Formspree (`NEXT_PUBLIC_FORMSPREE_ENDPOINT`) or Web3Forms (`NEXT_PUBLIC_WEB3FORMS_KEY`). Never fakes success if unconfigured.

## Updating Content & Swapping Real Images
Edit `src/content/site.ts`:
- Set `SITE_CONFIG.portrait = "/images/portrait.jpg"` to add a portrait photo later.
- Set `image: "/images/projects/ecommerce.png"` on any project to swap its SVG illustration for a real screenshot.

## Run Locally
```bash
npm install
npm run dev
npm run typecheck
npm run build
```
