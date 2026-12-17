# Development Education and Environmental Programme (DEEP)

Official static website for **Development Education and Environmental Programme (DEEP)** — a registered non-profit society working since 1991 in Nawalpur, Jogapatti, Bettiah, West Champaran, Bihar.

- **Live GitHub Pages URL:** https://jhamanas.github.io/deepngo/
- **Society Registration No.:** 652 (1990–1991, Registrar of Societies, Bihar)
- **FCRA Registration No.:** 031270027 (Ministry of Home Affairs, Government of India)

## Project Structure

```text
├── build.py                  # Builds static root HTML files, sitemap.xml, and robots.txt
├── src/
│   ├── partials/
│   │   ├── header.html       # Shared skip-link, sticky header, nav, EN/हिन्दी toggle
│   │   └── footer.html       # Shared Latest Updates strip, footer, lightbox dialog
│   └── pages/                # Page body templates (index, who-we-are, donate-us, etc.)
├── assets/
│   ├── css/styles.css        # Shared accessible responsive stylesheet
│   ├── js/main.js            # Mobile drawer, count-up stats, lightbox, EN/HI toggle, form
│   └── images/               # Compressed WebP photos, icons, certificates, and favicons
├── *.html                    # Generated static pages served directly by GitHub Pages
├── .nojekyll                 # Skips Jekyll processing on GitHub Pages
├── sitemap.xml               # Search engine sitemap
└── robots.txt                # Crawler instructions
```

## Editing Content

1. Edit shared navigation or footer links once in `src/partials/header.html` or `src/partials/footer.html`.
2. Edit page content in `src/pages/<page>.html`.
3. Rebuild all static HTML pages, `sitemap.xml`, and `robots.txt`:

```bash
python build.py
```

## Local Preview

Serve the repository root with Python's built-in HTTP server:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000/` in your browser.

## Contact Form Configuration

In `src/pages/contact-us.html`, set `data-endpoint` on `<form id="deep-contact-form" data-endpoint="">` to your **Formspree** or **Web3Forms** endpoint URL and re-run `python build.py`. When left empty, submissions gracefully provide direct **WhatsApp** and **Email (`mailto:`)** links.

## Deployment (GitHub Pages)

Push changes on `main` to `https://github.com/jhamanas/deepngo.git`. GitHub Pages deploys the root static files automatically (`.nojekyll` is enabled).
