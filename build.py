"""Static site builder for DEEP NGO (Development Education and Environmental Programme).

Reads shared partials from src/partials/ and page body templates from src/pages/,
injects per-page SEO metadata, Open Graph/Twitter tags, canonical URLs, JSON-LD,
and aria-current="page", and writes clean static HTML files + sitemap.xml + robots.txt
to the repository root for GitHub Pages deployment.
"""

from pathlib import Path
import html
import json

ROOT = Path(__file__).resolve().parent
PAGES_DIR = ROOT / "src" / "pages"
PARTIALS_DIR = ROOT / "src" / "partials"
BASE_URL = "https://jhamanas.github.io/deepngo"
OG_IMAGE = f"{BASE_URL}/assets/images/adolescent-training.webp"

PAGES = [
    {
        "file": "index.html",
        "nav": "CURRENT_HOME",
        "title": "Development Education and Environmental Programme (DEEP) – West Champaran, Bihar",
        "description": "DEEP is a registered non-profit society working since 1991 in West Champaran, Bihar on Child Clubs, adolescent training, Anganwadi workshops, and environmental conservation.",
        "preload_hero": True,
        "json_ld": True,
        "sitemap": True,
    },
    {
        "file": "who-we-are.html",
        "nav": "CURRENT_WHO",
        "title": "Who We Are – DEEP (Development Education and Environmental Programme)",
        "description": "Learn about DEEP's grassroots work since 1991 in Nawalpur, Jogapatti, Bettiah, West Champaran, Bihar.",
        "sitemap": True,
    },
    {
        "file": "what-we-do.html",
        "nav": "CURRENT_WHAT",
        "title": "What We Do – Programmes | DEEP",
        "description": "Explore DEEP's community programmes in environmental awareness, rural livelihoods, Child Clubs, and adolescent education.",
        "sitemap": True,
    },
    {
        "file": "our-mission.html",
        "nav": "CURRENT_MISSION",
        "title": "Our Mission & Vision – DEEP",
        "description": "DEEP's mission, vision, and four strategic pillars for social justice and environmental sustainability in Bihar.",
        "sitemap": True,
    },
    {
        "file": "our-team.html",
        "nav": "CURRENT_TEAM",
        "title": "Our Team & Governing Board – DEEP",
        "description": "Meet the Governing Board and coordination leadership guiding Development Education and Environmental Programme (DEEP).",
        "sitemap": True,
    },
    {
        "file": "our-certificates.html",
        "nav": "CURRENT_CERTS",
        "title": "Our Certificates & Annual Disclosures – DEEP",
        "description": "View DEEP's Society Registration Certificate (No. 652), FCRA Registration Renewal (No. 031270027), and annual disclosure records.",
        "sitemap": True,
    },
    {
        "file": "donate-us.html",
        "nav": "CURRENT_DONATE",
        "title": "Donate Us – Support Education & Rural Development | DEEP",
        "description": "Support DEEP's educational and environmental work in West Champaran via domestic bank transfer, UPI, or FCRA-compliant contributions.",
        "sitemap": True,
    },
    {
        "file": "contact-us.html",
        "nav": "CURRENT_CONTACT",
        "title": "Contact Us – DEEP, Nawalpur, West Champaran",
        "description": "Contact DEEP in Nawalpur, Jogapatti, Bettiah, West Champaran, Bihar by WhatsApp, phone, email, or enquiry form.",
        "sitemap": True,
    },
    {
        "file": "privacy-policy.html",
        "nav": None,
        "title": "Privacy Policy – DEEP",
        "description": "Privacy Policy for Development Education and Environmental Programme (DEEP).",
        "sitemap": True,
    },
    {
        "file": "terms-conditions.html",
        "nav": None,
        "title": "Terms & Conditions – DEEP",
        "description": "Terms and Conditions governing use of the Development Education and Environmental Programme (DEEP) website.",
        "sitemap": True,
    },
    {
        "file": "404.html",
        "nav": None,
        "title": "Page Not Found – DEEP",
        "description": "The requested page could not be found on the DEEP website.",
        "sitemap": False,
    },
]

NAV_KEYS = [
    "CURRENT_HOME",
    "CURRENT_WHO",
    "CURRENT_WHAT",
    "CURRENT_MISSION",
    "CURRENT_TEAM",
    "CURRENT_CERTS",
    "CURRENT_DONATE",
    "CURRENT_CONTACT",
]

NGO_JSON_LD = {
    "@context": "https://schema.org",
    "@type": "NGO",
    "name": "Development Education and Environmental Programme",
    "alternateName": "DEEP",
    "url": f"{BASE_URL}/",
    "logo": f"{BASE_URL}/assets/images/logo.webp",
    "foundingDate": "1991",
    "email": "deepngo@gmail.com",
    "telephone": "+91-9431427533",
    "address": {
        "@type": "PostalAddress",
        "streetAddress": "Nawalpur, Jogapatti, Bettiah",
        "addressLocality": "West Champaran",
        "addressRegion": "Bihar",
        "postalCode": "845452",
        "addressCountry": "IN",
    },
}


def build() -> None:
    header_tpl = (PARTIALS_DIR / "header.html").read_text(encoding="utf-8")
    footer_tpl = (PARTIALS_DIR / "footer.html").read_text(encoding="utf-8")

    sitemap_urls = []

    for page in PAGES:
        filename = page["file"]
        body_html = (PAGES_DIR / filename).read_text(encoding="utf-8")
        canonical = f"{BASE_URL}/" if filename == "index.html" else f"{BASE_URL}/{filename}"
        esc_title = html.escape(page["title"])
        esc_desc = html.escape(page["description"])

        header = header_tpl
        for key in NAV_KEYS:
            replacement = ' aria-current="page"' if key == page["nav"] else ""
            header = header.replace(f"{{{{{key}}}}}", replacement)

        preload_tag = (
            '  <link rel="preload" as="image" href="assets/images/adolescent-training.webp" />\n'
            if page.get("preload_hero")
            else ""
        )
        json_ld_tag = (
            f'  <script type="application/ld+json">\n{json.dumps(NGO_JSON_LD, indent=2)}\n  </script>\n'
            if page.get("json_ld")
            else ""
        )

        full_html = f"""<!DOCTYPE html>
<html lang="en-US">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>{esc_title}</title>
  <meta name="description" content="{esc_desc}" />
  <link rel="canonical" href="{canonical}" />
  <meta property="og:type" content="website" />
  <meta property="og:title" content="{esc_title}" />
  <meta property="og:description" content="{esc_desc}" />
  <meta property="og:url" content="{canonical}" />
  <meta property="og:image" content="{OG_IMAGE}" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="{esc_title}" />
  <meta name="twitter:description" content="{esc_desc}" />
  <meta name="twitter:image" content="{OG_IMAGE}" />
  <link rel="icon" href="assets/images/cropped-imgi_1_logo-1-32x32.jpg" sizes="32x32" />
  <link rel="icon" href="assets/images/cropped-imgi_1_logo-1-192x192.jpg" sizes="192x192" />
  <link rel="apple-touch-icon" href="assets/images/cropped-imgi_1_logo-1-180x180.jpg" />
{preload_tag}  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Roboto+Slab:wght@400;600;700&family=Roboto:wght@400;500;600;700&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="assets/css/styles.css" />
{json_ld_tag}</head>
<body>
{header}
  <main id="main-content" tabindex="-1">
{body_html}  </main>

{footer_tpl}
</body>
</html>
"""
        (ROOT / filename).write_text(full_html, encoding="utf-8")
        print(f"Built {filename}")
        if page.get("sitemap"):
            sitemap_urls.append(canonical)

    sitemap_entries = "\n".join(f"  <url><loc>{u}</loc></url>" for u in sitemap_urls)
    sitemap_xml = f"""<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
{sitemap_entries}
</urlset>
"""
    (ROOT / "sitemap.xml").write_text(sitemap_xml, encoding="utf-8")

    robots_txt = f"""User-agent: *
Allow: /

Sitemap: {BASE_URL}/sitemap.xml
"""
    (ROOT / "robots.txt").write_text(robots_txt, encoding="utf-8")
    print("Built sitemap.xml and robots.txt")


if __name__ == "__main__":
    build()
