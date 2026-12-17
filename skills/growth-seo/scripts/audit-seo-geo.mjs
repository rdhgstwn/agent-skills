#!/usr/bin/env node
/**
 * Deterministic Technical SEO, Social Share (WhatsApp/OG/Twitter), JSON-LD & AI-GEO (`llms.txt`) Auditor
 *
 * Zero-dependency Node >= 18 CLI using native `fetch`.
 *
 * Checks:
 *   1. Site-level endpoints: /robots.txt, /sitemap.xml, and /llms.txt (AI Search / GEO readiness)
 *   2. Per-route HTML head & semantics:
 *      - HTTP 200 status
 *      - <title> presence & length (20..70 chars)
 *      - <meta name="description"> presence & length (50..170 chars)
 *      - <link rel="canonical"> absolute URL & host consistency (flags leaked .vercel.app / localhost)
 *      - Exactly one <h1> element in initial HTML
 *      - OpenGraph tags (og:title, og:description, og:image absolute URL + HEAD status & < 600KB WhatsApp check)
 *      - Twitter Card (twitter:card)
 *      - Valid JSON-LD (<script type="application/ld+json"> parseable JSON)
 *
 * Usage:
 *   node scripts/audit-seo-geo.mjs --base-url=https://luluscat.web.id --routes=/,/ketentuan,/privasi
 */

function parseArgs(argv) {
  const opts = {
    baseUrl: "http://localhost:3000",
    routes: ["/"],
    requireLlmsTxt: false,
    timeoutMs: 15000,
  };
  for (const arg of argv) {
    if (arg === "--help" || arg === "-h") {
      console.log(
        "Usage: node audit-seo-geo.mjs --base-url=https://domain.id [--routes=/,/about] [--require-llms-txt]"
      );
      process.exit(0);
    }
    if (arg.startsWith("--base-url=")) {
      opts.baseUrl = arg.slice("--base-url=".length).replace(/\/$/, "");
    } else if (arg.startsWith("--routes=")) {
      opts.routes = arg
        .slice("--routes=".length)
        .split(",")
        .map((r) => r.trim())
        .filter(Boolean);
    } else if (arg === "--require-llms-txt") {
      opts.requireLlmsTxt = true;
    } else if (arg.startsWith("--timeout=")) {
      opts.timeoutMs = Number(arg.slice("--timeout=".length)) || 15000;
    }
  }
  return opts;
}

async function fetchWithTimeout(url, init = {}, timeoutMs = 15000) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    return await fetch(url, {
      redirect: "follow",
      headers: { "user-agent": "rdhgstwn-seo-geo-auditor/1.0" },
      ...init,
      signal: ctrl.signal,
    });
  } finally {
    clearTimeout(timer);
  }
}

function extractAttr(tag, attr) {
  const re = new RegExp(`${attr}\\s*=\\s*["']([^"']*)["']`, "i");
  const m = tag.match(re);
  return m ? m[1].trim() : null;
}

function findMeta(html, key, attrName = "name") {
  const tags = html.match(/<meta\b[^>]*>/gi) || [];
  for (const tag of tags) {
    const k = extractAttr(tag, attrName);
    if (k && k.toLowerCase() === key.toLowerCase()) {
      return extractAttr(tag, "content") || "";
    }
  }
  return null;
}

function findCanonical(html) {
  const links = html.match(/<link\b[^>]*>/gi) || [];
  for (const tag of links) {
    const rel = extractAttr(tag, "rel");
    if (rel && rel.toLowerCase().split(/\s+/).includes("canonical")) {
      return extractAttr(tag, "href");
    }
  }
  return null;
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  const expectedHost = new URL(opts.baseUrl).host;
  const isLocalTarget = expectedHost.includes("localhost") || expectedHost.startsWith("127.");
  const errors = [];
  const warnings = [];

  console.log(`Auditing SEO & AI-GEO posture for ${opts.baseUrl} ...`);

  // 1. Site-wide discovery files
  for (const endpoint of ["/robots.txt", "/sitemap.xml", "/llms.txt"]) {
    const url = `${opts.baseUrl}${endpoint}`;
    try {
      const res = await fetchWithTimeout(url, {}, opts.timeoutMs);
      if (!res.ok) {
        if (endpoint === "/llms.txt" && !opts.requireLlmsTxt) {
          warnings.push(`[AI-GEO] ${endpoint} missing (${res.status}) — add public/llms.txt for ChatGPT/Perplexity citations.`);
        } else {
          errors.push(`[SITE] ${endpoint} returned HTTP ${res.status}`);
        }
      } else {
        const body = await res.text();
        console.log(`  [OK] ${endpoint} (${body.length} chars)`);
      }
    } catch (err) {
      errors.push(`[SITE] Failed to fetch ${url}: ${err.message}`);
    }
  }

  // 2. Per-route audit
  for (const rawRoute of opts.routes) {
    const route = rawRoute.startsWith("/") ? rawRoute : `/${rawRoute}`;
    const url = `${opts.baseUrl}${route}`;
    let html = "";

    try {
      const res = await fetchWithTimeout(url, {}, opts.timeoutMs);
      if (!res.ok) {
        errors.push(`[${route}] HTTP ${res.status}`);
        continue;
      }
      html = await res.text();
    } catch (err) {
      errors.push(`[${route}] Request error: ${err.message}`);
      continue;
    }

    const titleMatch = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
    const title = titleMatch ? titleMatch[1].replace(/\s+/g, " ").trim() : "";
    if (!title) errors.push(`[${route}] Missing <title>`);
    else if (title.length < 15 || title.length > 75) {
      warnings.push(`[${route}] <title> length is ${title.length} chars (recommended 20..70): "${title}"`);
    }

    const desc = findMeta(html, "description", "name");
    if (!desc) errors.push(`[${route}] Missing <meta name="description">`);
    else if (desc.length < 45 || desc.length > 175) {
      warnings.push(`[${route}] meta description length is ${desc.length} chars (recommended 50..165)`);
    }

    const canonical = findCanonical(html);
    if (!canonical) {
      errors.push(`[${route}] Missing <link rel="canonical">`);
    } else if (!canonical.startsWith("http")) {
      errors.push(`[${route}] Canonical URL must be absolute, got "${canonical}"`);
    } else if (!isLocalTarget) {
      const canonHost = new URL(canonical).host;
      if (canonHost !== expectedHost) {
        errors.push(`[${route}] Canonical host mismatch: expected "${expectedHost}", got "${canonHost}" (${canonical})`);
      }
    }

    const h1Count = (html.match(/<h1\b[^>]*>/gi) || []).length;
    if (h1Count === 0) warnings.push(`[${route}] Zero <h1> tags in initial server HTML`);
    else if (h1Count > 1) warnings.push(`[${route}] Multiple (${h1Count}) <h1> tags found (expected 1)`);

    const ogTitle = findMeta(html, "og:title", "property");
    const ogDesc = findMeta(html, "og:description", "property");
    const ogImage = findMeta(html, "og:image", "property");
    const twCard = findMeta(html, "twitter:card", "name") || findMeta(html, "twitter:card", "property");

    if (!ogTitle) errors.push(`[${route}] Missing og:title`);
    if (!ogDesc) errors.push(`[${route}] Missing og:description`);
    if (!twCard) warnings.push(`[${route}] Missing twitter:card (use "summary_large_image")`);

    if (!ogImage) {
      errors.push(`[${route}] Missing og:image`);
    } else if (!ogImage.startsWith("http")) {
      errors.push(`[${route}] og:image must be an absolute URL for WhatsApp/X unfurling, got "${ogImage}"`);
    } else {
      try {
        let probeUrl = ogImage;
        if (isLocalTarget) {
          const parsedOg = new URL(ogImage);
          probeUrl = `${opts.baseUrl}${parsedOg.pathname}${parsedOg.search}`;
        }
        const imgRes = await fetchWithTimeout(probeUrl, { method: "GET" }, opts.timeoutMs);
        if (!imgRes.ok) {
          errors.push(`[${route}] og:image returned HTTP ${imgRes.status} (${probeUrl})`);
        } else {
          const buf = await imgRes.arrayBuffer();
          const kb = Math.round(buf.byteLength / 1024);
          if (kb > 600) {
            warnings.push(`[${route}] og:image is ${kb} KB (> 600 KB may fail WhatsApp link preview!)`);
          }
        }
      } catch (err) {
        warnings.push(`[${route}] Could not verify og:image (${ogImage}): ${err.message}`);
      }
    }

    const ldBlocks = [...html.matchAll(/<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)];
    if (ldBlocks.length === 0) {
      warnings.push(`[${route}] No JSON-LD structured data found (recommended for AI-GEO entity graph)`);
    } else {
      for (const [, rawJson] of ldBlocks) {
        try {
          JSON.parse(rawJson.trim());
        } catch (err) {
          errors.push(`[${route}] Invalid JSON-LD syntax: ${err.message}`);
        }
      }
    }

    console.log(`  [CHECKED] ${route} -> title="${title.slice(0, 48)}${title.length > 48 ? "..." : ""}"`);
  }

  for (const w of warnings) console.warn(`  WARN: ${w}`);
  if (errors.length > 0) {
    console.error(`\nSEO/GEO Audit FAILED (${errors.length} error(s), ${warnings.length} warning(s)):`);
    for (const e of errors) console.error(`  FAIL: ${e}`);
    process.exit(1);
  }

  console.log(`\nSEO/GEO Audit PASSED (${opts.routes.length} route(s), ${warnings.length} advisory warning(s)).`);
}

main().catch((err) => {
  console.error("Fatal audit error:", err);
  process.exit(1);
});
