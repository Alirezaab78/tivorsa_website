# TIVORSA website

A lightweight, dependency-free static website for Cloudflare Pages. The site uses HTML, CSS, vanilla JavaScript, and a local SVG favicon; no build step or external services are required.

## Project structure

- `index.html` — website content and sections.
- `styles.css` — visual system and responsive layouts.
- `script.js` — mobile navigation and copyright year.
- `404.html` — custom Cloudflare Pages not-found page.
- `favicon.svg`, `robots.txt`, `sitemap.xml` — identity and search-engine files.

## Run locally

From the project directory, run `python -m http.server 8000` and visit `http://localhost:8000/`. Alternatively, use any static file server.

## Edit content and contacts

Edit the relevant sections in `index.html`; services and FAQ answers use native `<details>` elements. The project invitation section can be replaced with verified portfolio entries when available. No sample client projects or testimonials are included.

Email and WhatsApp details have not been supplied, so the contact section and footer clearly say they are coming soon. Once verified, replace the placeholders in `#contact` with an email link such as `<a href="mailto:YOUR_EMAIL">YOUR_EMAIL</a>` and a WhatsApp link such as `<a href="https://wa.me/YOUR_INTERNATIONAL_NUMBER">WhatsApp</a>` (international digits only, without `+`, spaces, or punctuation). Update the footer to match. Test both links before publishing.

## Search engine configuration

No canonical URL or Open Graph URL is set until the final domain is known. After choosing the public domain, add an absolute canonical `<link>` and `og:url` to `index.html`. Add the absolute homepage URL as a `<url><loc>https://YOUR-DOMAIN/</loc></url>` entry inside `sitemap.xml`, then add `Sitemap: https://YOUR-DOMAIN/sitemap.xml` to `robots.txt`. The initial sitemap is intentionally empty rather than advertising a fictional domain.

## Deploy with GitHub and Cloudflare Pages

1. Push the project files to a GitHub repository.
2. In Cloudflare, create a Pages project and connect the repository.
3. Select the repository and production branch. Use the static HTML/no-framework option, leave the build command empty, and set the build output directory to `/` (the repository root).
4. Deploy. Cloudflare Pages serves `index.html` and uses `404.html` for missing pages. Add your custom domain when ready and complete the search-engine configuration above.

Check the deployment settings against Cloudflare's current Pages interface if its labels change.
