import { Actor } from 'apify';
import * as cheerio from 'cheerio';
import { gotScraping } from 'got-scraping';

let cachedProxyConfig = undefined;
async function getDatacenterProxyUrl() {
  try {
    if (cachedProxyConfig === undefined) {
      cachedProxyConfig = (await Actor.createProxyConfiguration()) || null;
    }
    if (!cachedProxyConfig) return undefined;
    const url = await cachedProxyConfig.newUrl();
    if (/RESIDENTIAL|GOOGLE_SERP/i.test(String(url || ''))) return undefined;
    return url;
  } catch {
    cachedProxyConfig = null;
    return undefined;
  }
}

async function safeCharge(eventName, count = 1) {
  if (!count || count <= 0) return;
  try {
    if (typeof Actor.charge === 'function') {
      await Actor.charge({ eventName, count });
    }
  } catch (err) {
    console.log(`[Charge Info] ${eventName} (${count}): ${err.message}`);
  }
}

async function fetchHtml(url, timeoutMs = 7500) {
  for (const useProxy of [false, true]) {
    try {
      const proxyUrl = useProxy ? await getDatacenterProxyUrl() : undefined;
      if (useProxy && !proxyUrl) break;
      const res = await gotScraping({
        url,
        proxyUrl,
        timeout: { request: timeoutMs },
        retry: { limit: 0 },
        followRedirect: true,
        throwHttpErrors: false,
        headerGeneratorOptions: {
          browsers: [{ name: 'chrome', minVersion: 128 }],
          devices: ['desktop'],
          operatingSystems: ['macos', 'windows'],
        },
      });
      const body = String(res.body || '').slice(0, 800000);
      const isCf = (res.statusCode === 403 || res.statusCode === 429) && /cf-mitigated|Just a moment/i.test(body);
      if (isCf && !useProxy) continue;
      if (res.statusCode >= 200 && res.statusCode < 400 && body) {
        return { finalUrl: res.url || url, html: body };
      }
    } catch {
      if (!useProxy) continue;
    }
  }
  return null;
}

function detectTechAndPixels(rawHtml) {
  const h = String(rawHtml || '');
  let platformCms = 'Custom / Static Web';
  if (/cdn\.shopify\.com|Shopify\.theme/i.test(h)) platformCms = 'Shopify';
  else if (/woocommerce/i.test(h)) platformCms = 'WordPress + WooCommerce';
  else if (/wp-content|wp-includes/i.test(h)) platformCms = 'WordPress';
  else if (/webflow\.com|data-wf-site/i.test(h)) platformCms = 'Webflow';
  else if (/wix\.com|wixstatic\.com/i.test(h)) platformCms = 'Wix';
  else if (/squarespace\.com|static1\.squarespace/i.test(h)) platformCms = 'Squarespace';
  else if (/__NEXT_DATA__|_next\/static/i.test(h)) platformCms = 'Next.js';
  else if (/hs-scripts\.com|hubspot/i.test(h)) platformCms = 'HubSpot CMS';

  const signals = {
    'Meta / Facebook Pixel': /connect\.facebook\.net|fbq\s*\(/i.test(h),
    'Google Tag Manager': /googletagmanager\.com\/gtm\.js/i.test(h),
    'Google Analytics 4 / Ads': /googletagmanager\.com\/gtag\/js|googleadservices\.com/i.test(h),
    'TikTok Pixel': /analytics\.tiktok\.com/i.test(h),
    'LinkedIn Insight Tag': /snap\.licdn\.com/i.test(h),
    Klaviyo: /static\.klaviyo\.com/i.test(h),
    'HubSpot Tracking': /js\.hs-scripts\.com|js\.hsforms\.net/i.test(h),
    Intercom: /widget\.intercom\.io/i.test(h),
    'Stripe Checkout': /js\.stripe\.com/i.test(h),
  };

  const installedPixels = Object.entries(signals)
    .filter(([, present]) => present)
    .map(([name]) => name);

  const coreAdChannels = ['Meta / Facebook Pixel', 'Google Analytics 4 / Ads', 'TikTok Pixel'];
  const missingAdPixels = coreAdChannels.filter((c) => !signals[c]);

  return { platformCms, installedPixels, missingAdPixels };
}

function extractContactsAndSocials(html, baseOrigin) {
  const $ = cheerio.load(html);
  const mailtos = $('a[href^="mailto:"]')
    .map((_, el) => ($(el).attr('href') || '').replace(/^mailto:/i, '').split('?')[0].trim())
    .get();
  const tels = $('a[href^="tel:"]')
    .map((_, el) => ($(el).attr('href') || '').replace(/^tel:/i, '').trim())
    .get();

  const visibleText = $('body').text();
  const regexEmails = visibleText.match(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,10}/g) || [];
  const emails = Array.from(new Set([...mailtos, ...regexEmails]))
    .map((e) => e.toLowerCase().replace(/[.,;)]+$/, ''))
    .filter(
      (e) =>
        e.includes('@') &&
        !/example\.|yourdomain|domain\.com|sentry|wixpress|noreply|no-reply|\.(png|jpg|jpeg|gif|svg|webp|css|js)$/i.test(e)
    )
    .slice(0, 8);

  const regexPhones = visibleText.match(/\+?\d[\d\s().-]{7,16}\d/g) || [];
  const phones = Array.from(new Set([...tels, ...regexPhones]))
    .map((p) => p.replace(/\s+/g, ' ').trim())
    .filter((p) => {
      const digits = p.replace(/\D/g, '');
      return digits.length >= 9 && digits.length <= 15 && !/^(19|20)\d{6}$/.test(digits);
    })
    .slice(0, 4);

  const socials = {
    linkedinUrl: null,
    facebookUrl: null,
    instagramUrl: null,
    twitterXUrl: null,
    youtubeUrl: null,
    tiktokUrl: null,
  };
  const contactPageCandidates = [];

  $('a[href]').each((_, el) => {
    const rawHref = ($(el).attr('href') || '').trim();
    if (!rawHref) return;
    if (/linkedin\.com\/(company|in)\//i.test(rawHref) && !socials.linkedinUrl) socials.linkedinUrl = rawHref;
    else if (/facebook\.com\/(?!sharer)/i.test(rawHref) && !socials.facebookUrl) socials.facebookUrl = rawHref;
    else if (/instagram\.com\//i.test(rawHref) && !socials.instagramUrl) socials.instagramUrl = rawHref;
    else if (/(?:twitter|x)\.com\/(?!intent)/i.test(rawHref) && !socials.twitterXUrl) socials.twitterXUrl = rawHref;
    else if (/youtube\.com\/(@|channel|c|user)/i.test(rawHref) && !socials.youtubeUrl) socials.youtubeUrl = rawHref;
    else if (/tiktok\.com\/@/i.test(rawHref) && !socials.tiktokUrl) socials.tiktokUrl = rawHref;

    try {
      const resolved = new URL(rawHref, baseOrigin);
      if (resolved.origin === baseOrigin && /\/(contact|about|impressum|support|team)/i.test(resolved.pathname)) {
        contactPageCandidates.push(resolved.href);
      }
    } catch {}
  });

  const title = ($('title').first().text() || '').replace(/\s+/g, ' ').trim();
  const metaDesc = ($('meta[name="description"]').attr('content') || '').replace(/\s+/g, ' ').trim();

  return {
    title,
    metaDesc,
    emails,
    phones,
    socials,
    contactPageCandidates: Array.from(new Set(contactPageCandidates)).slice(0, 2),
  };
}

await Actor.init();

try {
  const input = (await Actor.getInput()) || {};
  const rawDomains =
    Array.isArray(input.domains) && input.domains.length > 0
      ? input.domains
      : ['https://apify.com', 'https://elevenlabs.io'];
  const crawlContactPages = input.crawlContactPages !== false;
  const concurrency = Math.min(25, Math.max(1, Number(input.concurrency || 12)));

  async function enrichOne(rawTarget) {
    let entry;
    try {
      const clean = /^https?:\/\//i.test(String(rawTarget).trim())
        ? String(rawTarget).trim()
        : `https://${String(rawTarget).trim()}`;
      entry = new URL(clean);
    } catch {
      return;
    }

    const homeRes = await fetchHtml(entry.href, 10000);
    if (!homeRes) return;

    const finalOrigin = new URL(homeRes.finalUrl).origin;
    const tech = detectTechAndPixels(homeRes.html);
    const homeData = extractContactsAndSocials(homeRes.html, finalOrigin);

    const allEmails = new Set(homeData.emails);
    const allPhones = new Set(homeData.phones);
    const mergedSocials = { ...homeData.socials };

    if (crawlContactPages && (allEmails.size === 0 || !mergedSocials.linkedinUrl)) {
      const fallbacks =
        homeData.contactPageCandidates.length > 0
          ? homeData.contactPageCandidates
          : [`${finalOrigin}/contact`, `${finalOrigin}/about`];
      for (const subUrl of fallbacks.slice(0, 2)) {
        const subRes = await fetchHtml(subUrl, 7500);
        if (!subRes) continue;
        const subData = extractContactsAndSocials(subRes.html, finalOrigin);
        subData.emails.forEach((e) => allEmails.add(e));
        subData.phones.forEach((p) => allPhones.add(p));
        for (const k of Object.keys(mergedSocials)) {
          if (!mergedSocials[k] && subData.socials[k]) mergedSocials[k] = subData.socials[k];
        }
        if (allEmails.size > 0) break;
      }
    }

    await Actor.pushData({
      domain: new URL(homeRes.finalUrl).hostname,
      url: homeRes.finalUrl,
      companyTitle: homeData.title.slice(0, 120),
      metaDescription: homeData.metaDesc.slice(0, 240),
      emails: Array.from(allEmails).slice(0, 8),
      phones: Array.from(allPhones).slice(0, 4),
      platformCms: tech.platformCms,
      installedPixels: tech.installedPixels,
      missingAdPixels: tech.missingAdPixels,
      ...mergedSocials,
      enrichedAt: new Date().toISOString(),
    });

    await safeCharge('LEAD_DOMAIN_ENRICHED', 1);
  }

  let cursor = 0;
  const workers = Array.from({ length: Math.min(concurrency, rawDomains.length) }, async () => {
    while (cursor < rawDomains.length) {
      const target = rawDomains[cursor++];
      await enrichOne(target);
    }
  });
  await Promise.all(workers);
} finally {
  await Actor.exit();
}
