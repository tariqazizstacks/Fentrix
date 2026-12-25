# Fentrix Technologies — Website

React + Vite + TypeScript · Tailwind CSS · Framer Motion · React Three Fiber · Lucide React.
Design: Futuristic Dark with Neon Green (`#00F078`) as the primary brand colour and Electric Orange (`#FF6B35`) as the accent.

## Quick start

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build -> dist/ (also regenerates robots.txt + sitemap.xml)
npm run preview    # serve the production build locally
npm run typecheck  # optional strict TypeScript check
```

Requires Node.js 18.18 or newer.

## Pages and sections

Home (`/`) is a single scrolling page with working section navigation:
Hero · About · Mission & Vision · Services · Technologies · Projects (filters) · Founder & CEO · Team Leadership · Team Members (tabs) · Careers & Open Positions · Contact · FAQ · Footer.

Separate routes: `/privacy` (Privacy Policy), `/terms` (Terms & Conditions) and a custom 404 for every unknown URL.
Also included: loading animation, custom cursor + trail, 3D hero scene with green/orange lighting, 3D tilt cards, dual-colour animated borders, dark/light theme toggle, mobile menu, back-to-top button.

## Where to edit content (all centralised)

| What | File |
| --- | --- |
| Company name, email, social links, form endpoint | `src/config/site.ts` (values come from `.env`) |
| Founder + every team member | `src/data/team.ts` |
| Services | `src/data/services.ts` |
| Technologies | `src/data/technologies.ts` |
| Projects | `src/data/projects.ts` |
| Careers / open positions | `src/data/careers.ts` |
| FAQ | `src/data/faq.ts` |
| Colours / fonts | `tailwind.config.js`, `src/index.css` |

## Team data and photographs

* **Tariq Aziz (Founder & CEO)** is the only real person in the data. His biography text is a short role-based description — please review and edit it.
* **Every other team entry is an editable placeholder** (`placeholder: true`, shown with a "Placeholder" badge). No real employees or personal details were invented.
* To add a real member: edit the entry in `src/data/team.ts`, put the photo in `public/images/team/` (suggested 800×880 JPG/WebP), point `photo` at it and delete `placeholder: true`.
* **LinkedIn / GitHub:** no URLs were supplied, so they are empty. Add them in `src/data/team.ts` (founder: `founder.linkedin`, `founder.github`). Empty links are hidden on the production site and appear as faded placeholders in `npm run dev`.

## Images and logo

All artwork is local in `public/images/` (no external image URLs). It is **generated placeholder artwork**, not photography:
service illustrations, project thumbnails, hero and about visuals, 13 portrait placeholders, logo, favicons and the social sharing image (`public/og-image.png`).
The logo (`public/images/logo-mark.svg`, `logo.svg`, favicons) is a stand-in. **Replace it with the real Fentrix logo files**, and keep the real logo colours if they differ from the palette.
`python3 scripts/generate-assets.py` (needs Pillow) regenerates the placeholders.

## Contact form — backend required

The form validates input in the browser but a static site cannot send email by itself.
* Set `VITE_FORM_ENDPOINT` in `.env` to any service that accepts a JSON `POST` (Formspree, Getform, your own API). The success message is shown **only** if that server answers with an OK status.
* With no endpoint configured, the form says plainly that **nothing has been sent** and offers a button that opens the visitor's email app with the message pre-filled.
* Careers "Apply" buttons open an email to `VITE_CAREERS_EMAIL`, or an external URL if you set `applyUrl` on a position.
* The positions in `src/data/careers.ts` and projects in `src/data/projects.ts` are **samples** — edit or remove them before launch.

## SEO

`index.html` contains title, description, Open Graph, Twitter/X cards, canonical URL, favicon links, manifest and Organization JSON-LD. Per-route titles/descriptions/canonicals are set in `src/components/Seo.tsx`.
Set `VITE_SITE_URL` (e.g. `https://fentrix.com`) in `.env` or in Vercel's environment variables; the build then writes the real domain into the canonical/OG/JSON-LD tags, `robots.txt` and `sitemap.xml`. Until then `https://your-domain.com` is used as a placeholder.

## Deploy to Vercel

1. Push the folder to GitHub (or run `npx vercel` in this folder).
2. Framework preset: **Vite** (build `npm run build`, output `dist`) — already set in `vercel.json`.
3. Add the variables from `.env.example` under Project → Settings → Environment Variables.
`vercel.json` rewrites unknown paths to the app so direct links to `/privacy`, `/terms` and the 404 page work.

## Notes

* Fonts (Sora, Manrope) load from Google Fonts with system fallbacks. To self-host, download them into `public/fonts/` and replace the `<link>` in `index.html`.
* The custom cursor, 3D animation and motion effects switch off for touch devices and for visitors who prefer reduced motion. If WebGL is unavailable the hero shows a static illustration.
* Legal pages are generic templates — have them reviewed by a legal professional.
* `package-lock.json` is not included (it is generated by your first `npm install`).
