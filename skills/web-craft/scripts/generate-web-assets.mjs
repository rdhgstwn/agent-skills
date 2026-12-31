#!/usr/bin/env node
/**
 * Automated Web Identity & OpenGraph Asset Generator (Playwright Chromium)
 *
 * From 1 master vector SVG logo + brand tokens, deterministically generates:
 *   - icon.svg              (clean vector favicon)
 *   - favicon.ico           (valid binary ICO container wrapping 32x32 PNG)
 *   - apple-touch-icon.png  (180x180)
 *   - icon-192.png          (192x192 PWA icon)
 *   - icon-512.png          (512x512 PWA icon)
 *   - og-image.png          (1200x630 high-contrast social share card < 300 KB)
 *   - manifest.webmanifest  (PWA web manifest)
 *
 * Usage:
 *   node scripts/generate-web-assets.mjs --logo=./brand/mark.svg --name="LulusCAT" --tagline="Simulasi CAT CPNS, BUMN, Psikotes & TOEFL" --domain="luluscat.web.id" --accent="#2F54EB" --out=./public
 */

import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";

function parseArgs(argv) {
  const opts = {
    logo: null,
    name: "Brand",
    shortName: null,
    tagline: "Precision Web Application",
    domain: "",
    badges: "",
    bg: "#F8FAFC",
    ink: "#18203B",
    accent: "#2F54EB",
    iconBg: "#FFFFFF",
    out: "./public",
    browser: "chromium",
  };
  for (const arg of argv) {
    if (arg === "--help" || arg === "-h") {
      console.log(
        'Usage: node generate-web-assets.mjs --logo=mark.svg --name="AppName" [--tagline="..."] [--domain="app.id"] [--badges="Chip 1,Chip 2"] [--accent="#2F54EB"] [--bg="#F8FAFC"] [--ink="#18203B"] [--out=./public]'
      );
      process.exit(0);
    }
    const idx = arg.indexOf("=");
    if (idx === -1) continue;
    const k = arg.slice(0, idx);
    const v = arg.slice(idx + 1);
    if (k === "--logo") opts.logo = v;
    else if (k === "--name") opts.name = v;
    else if (k === "--short-name") opts.shortName = v;
    else if (k === "--tagline") opts.tagline = v;
    else if (k === "--domain") opts.domain = v;
    else if (k === "--badges") opts.badges = v;
    else if (k === "--bg") opts.bg = v;
    else if (k === "--ink") opts.ink = v;
    else if (k === "--accent") opts.accent = v;
    else if (k === "--icon-bg") opts.iconBg = v;
    else if (k === "--out") opts.out = v;
    else if (k === "--browser") opts.browser = v;
  }
  opts.shortName = opts.shortName || opts.name.slice(0, 14);
  return opts;
}

async function loadPlaywright() {
  try {
    return await import("playwright");
  } catch {
    const cliFallback = path.join(
      os.homedir(),
      ".local/share/playwright-cli/node_modules/playwright/index.mjs"
    );
    if (fs.existsSync(cliFallback)) {
      return await import(pathToFileURL(cliFallback).href);
    }
    console.error('Error: "playwright" package not found locally or in ~/.local/share/playwright-cli.');
    process.exit(2);
  }
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/** Wraps a 32x32 PNG buffer inside a standards-compliant binary .ico container */
function wrapPngAsIco(pngBuffer, size = 32) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0); // Reserved
  header.writeUInt16LE(1, 2); // ICO type = 1
  header.writeUInt16LE(1, 4); // 1 image

  const entry = Buffer.alloc(16);
  entry.writeUInt8(size >= 256 ? 0 : size, 0);
  entry.writeUInt8(size >= 256 ? 0 : size, 1);
  entry.writeUInt8(0, 2); // Palette
  entry.writeUInt8(0, 3); // Reserved
  entry.writeUInt16LE(1, 4); // Color planes
  entry.writeUInt16LE(32, 6); // Bits per pixel
  entry.writeUInt32LE(pngBuffer.length, 8);
  entry.writeUInt32LE(6 + 16, 12); // Offset = 22

  return Buffer.concat([header, entry, pngBuffer]);
}

/** Renders a rounded-tile RGBA PNG in Chromium via HTML5 Canvas (supports transparent corners without omitBackground) */
async function renderIconPngInBrowser(page, svgMarkup, size, iconBg) {
  const dataUrl = await page.evaluate(
    async ({ svg, sz, bg }) => {
      const canvas = document.createElement("canvas");
      canvas.width = sz;
      canvas.height = sz;
      const ctx = canvas.getContext("2d");
      const r = Math.round(sz * 0.22);
      const pad = Math.round(sz * 0.17);

      if (bg && bg !== "transparent") {
        ctx.beginPath();
        ctx.moveTo(r, 0);
        ctx.arcTo(sz, 0, sz, sz, r);
        ctx.arcTo(sz, sz, 0, sz, r);
        ctx.arcTo(0, sz, 0, 0, r);
        ctx.arcTo(0, 0, sz, 0, r);
        ctx.closePath();
        ctx.fillStyle = bg;
        ctx.fill();
      }

      const blob = new Blob([svg], { type: "image/svg+xml;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      try {
        const img = new Image();
        await new Promise((res, rej) => {
          img.onload = res;
          img.onerror = rej;
          img.src = url;
        });
        ctx.drawImage(img, pad, pad, sz - pad * 2, sz - pad * 2);
      } finally {
        URL.revokeObjectURL(url);
      }
      return canvas.toDataURL("image/png");
    },
    { svg: svgMarkup, sz: size, bg: iconBg }
  );
  const base64 = dataUrl.replace(/^data:image\/png;base64,/, "");
  return Buffer.from(base64, "base64");
}

function buildOgHtml(svgMarkup, opts) {
  const chips = opts.badges
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean)
    .slice(0, 4);

  const chipsHtml = chips
    .map(
      (c) =>
        `<span style="padding:10px 18px;border-radius:8px;background:#E7ECF7;border:1px solid #D1DCF0;color:${opts.ink};font-size:20px;font-weight:600;">${escapeHtml(c)}</span>`
    )
    .join("");

  return `<!doctype html><html><head><meta charset="utf-8"><style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    html, body {
      width: 1200px; height: 630px; overflow: hidden;
      background: ${opts.bg}; color: ${opts.ink};
      font-family: "Plus Jakarta Sans", "Inter", system-ui, sans-serif;
    }
    .canvas {
      position: relative; width: 1200px; height: 630px;
      padding: 68px 76px;
      display: flex; flex-direction: column; justify-content: space-between;
      border: 1px solid rgba(24,32,59,0.08);
    }
    .accent-bar {
      position: absolute; top: 0; left: 0; right: 0; height: 8px;
      background: ${opts.accent};
    }
    .top { display: flex; align-items: center; justify-content: space-between; }
    .brand { display: flex; align-items: center; gap: 18px; }
    .logo-box { width: 56px; height: 56px; display: flex; align-items: center; justify-content: center; }
    .logo-box svg { width: 100%; height: 100%; }
    .brand-name { font-size: 34px; font-weight: 800; letter-spacing: -0.03em; }
    .domain {
      font-size: 20px; font-weight: 600; color: ${opts.accent};
      padding: 8px 16px; border-radius: 8px; border: 1px solid rgba(47,84,235,0.22);
      background: rgba(47,84,235,0.06);
    }
    .headline {
      font-size: 58px; font-weight: 800; line-height: 1.12;
      letter-spacing: -0.035em; max-width: 980px;
    }
    .footer { display: flex; align-items: center; gap: 12px; flex-wrap: wrap; }
  </style></head><body>
    <div class="canvas">
      <div class="accent-bar"></div>
      <div class="top">
        <div class="brand">
          <div class="logo-box">${svgMarkup}</div>
          <div class="brand-name">${escapeHtml(opts.name)}</div>
        </div>
        ${opts.domain ? `<div class="domain">${escapeHtml(opts.domain)}</div>` : ""}
      </div>
      <div class="headline">${escapeHtml(opts.tagline)}</div>
      <div class="footer">${chipsHtml}</div>
    </div>
  </body></html>`;
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  if (!opts.logo || !fs.existsSync(opts.logo)) {
    console.error("Error: Provide an existing vector SVG file via --logo=path/to/logo.svg");
    process.exit(1);
  }

  const svgMarkup = fs.readFileSync(opts.logo, "utf8").trim();
  if (!svgMarkup.includes("<svg")) {
    console.error("Error: --logo file does not contain valid <svg> markup.");
    process.exit(1);
  }

  const outDir = path.resolve(opts.out);
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, "icon.svg"), svgMarkup + "\n");

  const playwright = await loadPlaywright();
  const engine = playwright[opts.browser] || playwright.chromium;
  const browser = await engine.launch({ headless: true });

  try {
    const iconTargets = [
      { size: 32, file: null }, // for favicon.ico
      { size: 180, file: "apple-touch-icon.png" },
      { size: 192, file: "icon-192.png" },
      { size: 512, file: "icon-512.png" },
    ];

    const iconPage = await browser.newPage({ viewport: { width: 512, height: 512 } });
    await iconPage.setContent("<!doctype html><html><body></body></html>", { waitUntil: "load" });
    for (const t of iconTargets) {
      const png = await renderIconPngInBrowser(iconPage, svgMarkup, t.size, opts.iconBg);

      if (t.size === 32) {
        fs.writeFileSync(path.join(outDir, "favicon.ico"), wrapPngAsIco(png, 32));
        console.log(`[generated] favicon.ico (32x32)`);
      }
      if (t.file) {
        fs.writeFileSync(path.join(outDir, t.file), png);
        console.log(`[generated] ${t.file} (${t.size}x${t.size})`);
      }
    }
    await iconPage.close();

    // OpenGraph 1200x630 card
    const ogPage = await browser.newPage({ viewport: { width: 1200, height: 630 } });
    await ogPage.setContent(buildOgHtml(svgMarkup, opts), { waitUntil: "networkidle" });
    await ogPage.evaluate(async () => {
      if (document.fonts && document.fonts.ready) await document.fonts.ready;
    });
    const ogPath = path.join(outDir, "og-image.png");
    await ogPage.screenshot({ path: ogPath, type: "png" });
    await ogPage.close();
    const ogKb = Math.round(fs.statSync(ogPath).size / 1024);
    console.log(`[generated] og-image.png (1200x630, ${ogKb} KB)`);

    // Web App Manifest
    const manifest = {
      name: opts.name,
      short_name: opts.shortName,
      description: opts.tagline,
      start_url: "/",
      display: "standalone",
      background_color: opts.bg,
      theme_color: opts.accent,
      icons: [
        { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
        { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
        { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
      ],
    };
    fs.writeFileSync(path.join(outDir, "manifest.webmanifest"), JSON.stringify(manifest, null, 2) + "\n");
    console.log(`[generated] manifest.webmanifest`);
  } finally {
    await browser.close();
  }
}

main().catch((err) => {
  console.error("Fatal asset generation error:", err);
  process.exit(1);
});
