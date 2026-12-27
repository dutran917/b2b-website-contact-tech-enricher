# Bulk B2B Website Email, Social, Ad Pixel & Tech-Stack Enricher

Enrich **1,000 to 10,000+ company domains per run** with verified business emails, phone numbers, social media profiles, CMS / E-Commerce platform detection, and installed vs. missing advertising pixels (`Meta Pixel`, `Google Ads / GA4`, `TikTok Pixel`, `Klaviyo`, `HubSpot`).

## Built for B2B Agencies, Clay / n8n Workflows & SDR Teams

- **High-Speed Bulk Concurrency:** Default 12 parallel HTTP workers enrich ~1,000 domains in under 2 minutes with zero browser overhead.
- **Automatic `/contact` & `/about` Deep Discovery:** Follows internal contact/about/impressum links when emails aren't exposed on the homepage.
- **Ad-Agency Qualification Signals (`missingAdPixels`):** Instantly filter Shopify, WordPress, or Webflow businesses that are running without a Meta Pixel, TikTok Pixel, or Klaviyo!
- **Fair Pay-Per-Event Pricing:** You are ONLY charged (`LEAD_DOMAIN_ENRICHED`) for reachable live domains pushed to your dataset — dead/offline domains cost `$0`.

## Sample Output JSON

```json
{
  "domain": "elevenlabs.io",
  "url": "https://elevenlabs.io/",
  "companyTitle": "ElevenLabs | AI Voice Generator & Text to Speech",
  "emails": ["press@elevenlabs.io"],
  "phones": [],
  "platformCms": "Next.js",
  "installedPixels": ["Google Tag Manager", "LinkedIn Insight Tag"],
  "missingAdPixels": ["Meta / Facebook Pixel", "TikTok Pixel"],
  "linkedinUrl": "https://www.linkedin.com/company/elevenlabsio",
  "twitterXUrl": "https://x.com/elevenlabsio"
}
```

---

## 🔗 Related Bulk B2B Cloud APIs & Free Tools by [@dutran917](https://apify.com/dutran917)

- **[Bulk B2B Website Email, Social & Tech Stack Enricher](https://apify.com/dutran917/b2b-website-contact-tech-enricher)** — Enrich 100–10,000+ company domains with verified emails, socials, CMS & missing ad pixels (`$5.00 / 1,000` domains).
- **[Bulk Shopify Store Product Catalog, Pricing & Stock Spy](https://apify.com/dutran917/shopify-product-catalog-price-spy)** — Extract complete product catalogs, variant prices, discounts & stock from 1–500+ Shopify stores (`$1.50 / 1,000` products).
- **[Bulk Website & Docs Sitemap-to-Markdown RAG Extractor](https://apify.com/dutran917/sitemap-to-markdown-rag-extractor)** — Convert documentation sites & sitemaps into clean, token-counted LLM Markdown for RAG & Vector DBs (`$3.00 / 1,000` pages).
- **[AI-SEO / GEO Citation Auditor & llms.txt Bulk Generator](https://apify.com/dutran917/apify-geo-llmstxt-auditor)** — Audit 16 AI crawlers, score GEO readiness (0–100) & generate `/llms.txt` in bulk (`$15.00 / 1,000` pages).
- **[YouTube Outlier Video, Viral Velocity & Hook Formula Finder](https://apify.com/dutran917/apify-youtube-outlier-analyzer)** — Extract 3x–20x breakout YouTube outlier videos & title hook formulas without an API key (`$5.00 / 1,000` outliers).
- **[Free Creator Calculators & Full B2B API Comparison Matrix](https://dutran917.github.io/tools/apify-b2b-cloud-apis/)** • **[Structured Pricing (`/pricing.md`)](https://dutran917.github.io/tools/pricing.md)**
