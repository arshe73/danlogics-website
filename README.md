# danlogics.com

The Danlogics marketing website — rebuilt from the original Blink export as a static
[Astro](https://astro.build) site with React components, Tailwind CSS and Framer Motion.
No Blink services are used.

## Develop

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # static site in dist/
```

## Structure

| Path | What it is |
| --- | --- |
| `src/pages/` | One `.astro` file per URL (titles and descriptions live here) |
| `src/views/` | The React page components |
| `src/components/sections/` | Home page sections |
| `src/components/layout/` | Navbar, Footer, case-study layout |
| `src/data/images.ts` | Every externally hosted image URL in one place |
| `src/lib/sendForm.ts` | Client side of the contact forms |
| `public/api/send.php` | Form handler on Hostinger — emails submissions to info@danlogics.com |
| `public/.htaccess` | Clean URLs, redirects, caching and security headers |

## Forms

All three forms (home Project Brief, `/initialize`, `/book-session`) post JSON to
`/api/send.php`, which emails `info@danlogics.com` and `arshad.anjum@gmail.com`
(edit `RECIPIENTS` in that file). It includes a honeypot field and a per-IP rate limit.

## Deploy

`npm run build`, then upload the contents of `dist/` to `public_html` on Hostinger
(or deploy the `deploy` branch, which holds the built files).
