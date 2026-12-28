# B2B Email & Ad Pixel Enricher (Bulk Website Contact, CMS & Tech Scraper)

> **Actively Maintained • Clay / n8n / Make / MCP Ready • Chrome TLS + Apify Proxy Fallback**

Enrich **100 to 10,000+ company websites in parallel** with verified business emails, phone numbers, social media profiles, CMS platform detection (`Shopify`, `WordPress`, `Webflow`, `Next.js`), and **missing advertising pixel signals** (`Meta Pixel`, `Google Tag / GA4`, `TikTok Pixel`, `LinkedIn Insight`, `Klaviyo`).

---

## 💰 Transparent Pay-Per-Event Pricing (1,000 Domains Free With Monthly Apify Credit)

| Event | Free Tier Price | Starter / Scale / Business Discounts | 1,000 Domains Cost |
|---|---|---|---|
| `LEAD_DOMAIN_ENRICHED` | **$0.005 / domain** | `$4.50` / `$4.00` / `$3.50` per 1,000 | **$5.00** *(covered by Apify's free $5/mo credit)* |
| Dead / Unreachable Domains | **$0.00** | **$0.00** | **$0.00** *(never charged)* |

---

## 🚀 Built for Lead-Gen Agencies, Clay Tables & Outbound SDRs

- **12x Parallel Chrome-TLS Workers:** Enriches ~1,000 domains in under 2 minutes without expensive headless browser compute overhead.
- **Smart `/contact` & `/about` Subpage Follow:** Automatically crawls discovered `/contact`, `/contact-us`, `/about`, or `/impressum` pages when no email appears on the homepage.
- **High-Intent Ad Agency Signals (`missingAdPixels`):** Instantly segment Shopify or local SMB domains running **without** a Meta Pixel, Google Analytics/Ads tag, or TikTok Pixel.

---

## 📦 Sample JSON Output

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
  "twitterXUrl": "https://x.com/elevenlabsio",
  "youtubeUrl": "https://www.youtube.com/@elevenlabsio",
  "enrichedAt": "2026-12-28T02:15:04.221Z"
}
```

---

## 🔌 Connect to Clay, n8n, Make & Claude/Cursor MCP

- **Clay / n8n / Make.com:** Call `POST https://api.apify.com/v2/acts/dutran917~b2b-website-contact-tech-enricher/run-sync-get-dataset-items?token=YOUR_APIFY_TOKEN` with `{"domains":["example.com"],"crawlContactPages":true}` to enrich Google Maps, Apollo, or CSV domain exports in real time.
- **Claude / Cursor MCP:** Connect `https://mcp.apify.com?actors=dutran917/b2b-website-contact-tech-enricher` with header `Authorization: Bearer YOUR_APIFY_API_TOKEN`.

---

## 🔗 Companion B2B Cloud APIs & Free Tools by [@dutran917](https://apify.com/dutran917)
- **[AI-SEO & llms.txt Auditor](https://apify.com/dutran917/apify-geo-llmstxt-auditor)** (`$15.00 / 1k` pages)
- **[YouTube Outlier & Hook Finder](https://apify.com/dutran917/apify-youtube-outlier-analyzer)** (`$5.00 / 1k` outliers)
- **[Shopify Price & Catalog Scraper](https://apify.com/dutran917/shopify-product-catalog-price-spy)** (`$1.50 / 1k` products)
- **[Sitemap to Markdown RAG Crawler](https://apify.com/dutran917/sitemap-to-markdown-rag-extractor)** (`$3.00 / 1k` pages)
- **[Full B2B API Guide](https://dutran917.github.io/tools/apify-b2b-cloud-apis/)** • **[Structured Pricing (`/pricing.md`)](https://dutran917.github.io/tools/pricing.md)**
