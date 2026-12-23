# Cornerstone

Static website: HTML, CSS and JavaScript, no build step.

## Run locally

    python3 -m http.server 5500

Then open http://localhost:5500.

## Notes

- The booking calendar is in `script.js` (Cal.com event `cornerstone-webops/30min`).
- `404.html` uses root paths, so host the site at a domain root.
- Production URL: https://cornerstone-web-ops.vercel.app/. If it changes, update the canonical, `og:url` and `og:image` tags, `sitemap.xml` and `robots.txt`.
