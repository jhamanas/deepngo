# Development Education and Environmental Programme (DEEP)

Official website for **Development Education and Environmental Programme (DEEP)** — a registered non-profit society working since 1991 in Nawalpur, Jogapatti, Bettiah, West Champaran, Bihar.

- **Live GitHub Pages URL:** https://jhamanas.github.io/deepngo/
- **Society Registration No.:** 652 (1990–1991, Registrar of Societies, Bihar)
- **FCRA Registration No.:** 031270027 (Ministry of Home Affairs, Government of India)

## Project Structure

```text
├── build.py                  # Builds static HTML files, sitemap.xml, and robots.txt
├── src/
│   ├── partials/
│   │   ├── header.html       # Shared skip-link, header, nav, EN/हिन्दी toggle
│   │   └── footer.html       # Shared Recent Updates strip, footer, lightbox dialog
│   └── pages/                # Page body templates
├── assets/
│   ├── css/styles.css        # Shared warm editorial CSS (coral-crimson & charcoal)
│   ├── js/main.js            # Mobile menu, lightbox dialog, EN/HI toggle, contact form
│   └── images/               # Compressed WebP photos, certificates, and favicons
├── *.html                    # Generated static pages served directly by GitHub Pages
├── .nojekyll                 # Skips Jekyll processing on GitHub Pages
├── sitemap.xml               # Search engine sitemap
└── robots.txt                # Crawler rules
```

## Editing & Building

1. Edit navigation or footer links once in `src/partials/header.html` or `src/partials/footer.html`.
2. Edit page content in `src/pages/<page>.html`.
3. Rebuild all static pages:

```bash
python build.py
```

## Local Preview

```bash
python -m http.server 8000
```

Then open `http://localhost:8000/` in your browser.

## Contact Form Endpoint

In `src/pages/contact-us.html`, set `data-endpoint` on `<form id="deep-contact-form" data-endpoint="">` to your **Formspree** or **Web3Forms** endpoint URL and re-run `python build.py`. When left empty, submissions provide direct **WhatsApp** and **Email (`mailto:`)** links.
