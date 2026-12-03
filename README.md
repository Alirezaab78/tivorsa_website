# TIVORSA website

A lightweight, dependency-free static website for Cloudflare Pages. The site uses HTML, CSS, vanilla JavaScript, and a local SVG favicon; no build step or external services are required.

## Project structure

- `index.html` — website content and sections.
- `styles.css` — visual system and responsive layouts.
- `refinements.css` — readability, interaction, and responsive refinements.
- `visuals.css` — product mockups, diagrams, and visual showcase layouts.
- `assets/` — original local SVG interface concepts and benefit icons.
- `script.js` — contact configuration, mobile navigation, and copyright year.
- `404.html` — custom Cloudflare Pages not-found page.
- `favicon.svg`, `robots.txt`, `sitemap.xml` — identity and search-engine files.

## Run locally

From the project directory, run `python -m http.server 8000` and visit `http://localhost:8000/`. Alternatively, use any static file server.

## Edit content and contacts

Edit the relevant sections in `index.html`; services and FAQ answers use native `<details>` elements. The project invitation is separate from any future portfolio: add a new section for verified projects when available. No sample client projects or testimonials are included.

The interface illustrations in `assets/` are conceptual examples, not client work. The hero, service cards, showcase, and project invitation reuse these lightweight local SVGs; update the assets and descriptive text together if you replace them. The showcase explicitly labels them as illustrative concepts.

Set `businessEmail` and `whatsappNumber` in the `contactConfig` object at the top of `script.js` to the verified business details. Enter the WhatsApp number in international format using digits only, including the country code, without `+`, spaces, or punctuation. Valid configured values automatically enable matching email and WhatsApp links in both the contact section and footer. Empty or invalid values keep the corresponding links hidden; JavaScript is required for the links to appear. Test both links before publishing. Until at least one contact method is configured, visitors cannot send an inquiry through the site.

## Search engine configuration

No canonical URL or Open Graph URL is set until the final domain is known. After choosing the public domain, add an absolute canonical `<link>` and `og:url` to `index.html`. Add the absolute homepage URL as a `<url><loc>https://YOUR-DOMAIN/</loc></url>` entry inside `sitemap.xml`, then add `Sitemap: https://YOUR-DOMAIN/sitemap.xml` to `robots.txt`. The initial sitemap is intentionally empty rather than advertising a fictional domain.

## Deploy with GitHub and Cloudflare Pages

1. Push the project files to a GitHub repository.
2. In Cloudflare, create a Pages project and connect the repository.
3. Select the repository and production branch. Use the static HTML/no-framework option, leave the build command empty, and set the build output directory to `/` (the repository root).
4. Deploy. Cloudflare Pages serves `index.html` and uses `404.html` for missing pages. Add your custom domain when ready and complete the search-engine configuration above.

Check the deployment settings against Cloudflare's current Pages interface if its labels change.
