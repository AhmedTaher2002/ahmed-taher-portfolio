# Ahmed Taher — Portfolio

My personal site: a static, bilingual (Arabic / English) portfolio for my work as a full-stack engineer, built with plain HTML, CSS and JavaScript, no framework and no build step.

**Live:** https://ahmed-taher-full-stack.pages.dev/ · **English:** https://ahmed-taher-full-stack.pages.dev/?lang=en

## What is in it

- Project cards for the systems I have actually built and deployed: ERP, point of sale, pharmacy and supermarket management, hotel reservations, online examinations, fleet management and a microservices platform.
- A short "about" section in my own voice, in Arabic and English.
- A Developers section, one card per person with the fields they cover (code, UI, data, mobile, ops, AI), built from a single array in `app.js`.
- A 3D scene in the hero: an amber constellation of polyhedra over a dust field, loaded only when it is on screen and replaced by a static fallback on phones and for reduced motion.
- Years of experience counted from my 2024 graduation, so the number updates itself.
- Dark and light themes, and an Arabic / English toggle that flips the page direction and the metadata.
- Contact links: two email addresses, LinkedIn, GitHub and WhatsApp.

## Stack

Plain HTML, CSS and JavaScript. Fonts are self-hosted (Space Grotesk and Alexandria) so the page makes no third-party font requests. No trackers, no analytics.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Markup, metadata, theme and language bootstrapping |
| `app.js` | All site content plus the Arabic / English dictionary |
| `style.css` | Base layout and theme tokens |
| `sections.css` | Section-level layout |
| `personal.css` | The visual identity layer: colour, type, spacing |
| `scene3d.js` | The hero 3D scene: amber constellation, lazily loaded, skipped for reduced motion and small screens |
| `assets/vendor/` | three.js, self-hosted so the page fetches nothing from a CDN |
| `assets/` | Screenshots of the live systems, favicon, social preview image |
| `fonts/` | Self-hosted woff2 files |
| `robots.txt`, `sitemap.xml` | Search engine files |

## Running it locally

No build step. Serve the folder over HTTP and open it:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000/ for Arabic, or http://localhost:8000/?lang=en for English.

## Deploying

The site is published on Cloudflare Pages as a direct upload:

```bash
npx wrangler@4 pages deploy . --project-name ahmed-taher-full-stack --branch main
```

## Contact

- Email: [ahmed.taher.salah.1@gmail.com](mailto:ahmed.taher.salah.1@gmail.com) · [ahmedtaheersalah@gmail.com](mailto:ahmedtaheersalah@gmail.com)
- LinkedIn: [in/ahmed-taher-salah](https://www.linkedin.com/in/ahmed-taher-salah/)
- GitHub: [@AhmedTaher2002](https://github.com/AhmedTaher2002)
- WhatsApp: [+20 114 378 8004](https://wa.me/201143788004)
