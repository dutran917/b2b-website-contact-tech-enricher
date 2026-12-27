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
