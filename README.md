# TheBytehub business website

Responsive static website for https://www.thebytehub.in/ using plain HTML, CSS and JavaScript.

## Files
- index.html — product, service and contact content
- styles.css — responsive design
- script.js — navigation and WhatsApp enquiry form

Contact: +91 82979 80935 | thebytehub92@gmail.com
Map: https://share.google/Ygsno9RaHsUqVEpkr

## Local preview
Open index.html directly in a browser, or run `python -m http.server 8000` from this directory.

## Deployment
Upload the three source files directly to the root of the existing private GitHub repository:
https://github.com/thebytehub92-arch/bytehubweb
Commit to the production branch (typically main). Keep the repository private.

In the connected Vercel project, use Framework Preset: Other, root directory: ./, no custom build or install command, and output directory: . (project root). Select an appropriate commercial-use plan for the business.
The Git integration should trigger a deployment after the commit. Verify that the production deployment shows Ready. In Settings > Domains, verify www.thebytehub.in and thebytehub.in, and leave the previously requested DNS-only CNAME records in Cloudflare unchanged unless Vercel issues new instructions.

## Notes
The enquiry form opens WhatsApp with a prepared message; no database or backend is required. The user must choose to send it in WhatsApp. Product availability, opening hours and street address have not been provided; the site links to the supplied Google Maps URL instead. Product graphics are illustrative. No guaranteed data recovery outcomes are advertised.
