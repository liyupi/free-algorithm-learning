#!/usr/bin/env node
/**
 * Algorithm Nav 2.0 — Automated SEO & GEO Indexing Push Script
 *
 * Pushes all canonical URLs from sitemap.xml to:
 *   1. IndexNow (Bing, ChatGPT Search, Yandex, Naver, Seznam — instant batch up to 10,000 URLs)
 *   2. Bing Webmaster URL Submission API (SubmitUrlbatch + SubmitFeed)
 *   3. Baidu Webmaster Active Push API (optional, when BAIDU_PUSH_TOKEN is set)
 *
 * Usage:
 *   node scripts/submit-seo.mjs                    # Live push using production sitemap
 *   node scripts/submit-seo.mjs --dry-run          # Verify sitemap & env without pushing
 *   node scripts/submit-seo.mjs --sitemap http://localhost:3000/sitemap.xml --dry-run
 *   node scripts/submit-seo.mjs --bing-limit 500   # Cap Bing SubmitUrlbatch count (default 500)
 *   node scripts/submit-seo.mjs --skip-bing        # Push IndexNow only
 *   node scripts/submit-seo.mjs --skip-indexnow    # Push Bing API only
 */

import fs from "node:fs";
import path from "node:path";

function parseArgs(argv) {
  const args = {
    dryRun: false,
    skipIndexNow: false,
    skipBing: false,
    skipBaidu: false,
    sitemap: "",
    envPath: "",
    bingLimit: 500,
    baiduLimit: 100,
  };
  for (let i = 0; i < argv.length; i++) {
    const token = argv[i];
    if (token === "--dry-run") args.dryRun = true;
    else if (token === "--skip-indexnow") args.skipIndexNow = true;
    else if (token === "--skip-bing") args.skipBing = true;
    else if (token === "--skip-baidu") args.skipBaidu = true;
    else if (token === "--sitemap" && argv[i + 1]) args.sitemap = argv[++i];
    else if (token === "--env" && argv[i + 1]) args.envPath = argv[++i];
    else if (token === "--bing-limit" && argv[i + 1]) args.bingLimit = Number(argv[++i]) || 500;
    else if (token === "--baidu-limit" && argv[i + 1]) args.baiduLimit = Number(argv[++i]) || 100;
  }
  return args;
}

function loadEnvFile(filePath) {
  if (!fs.existsSync(filePath)) return {};
  const out = {};
  const lines = fs.readFileSync(filePath, "utf8").split(/\r?\n/);
  for (const raw of lines) {
    const line = raw.trim();
    if (!line || line.startsWith("#")) continue;
    const eq = line.indexOf("=");
    if (eq <= 0) continue;
    const key = line.slice(0, eq).trim();
    let val = line.slice(eq + 1).trim();
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1);
    }
    out[key] = val;
  }
  return out;
}

function resolveEnv(explicitEnvPath) {
  const cwd = process.cwd();
  const candidates = explicitEnvPath
    ? [explicitEnvPath]
    : [path.join(cwd, ".env.production.ready"), path.join(cwd, ".env.local")];

  const merged = {};
  // Load from lowest to highest priority: file(s) -> process.env
  for (const file of candidates.reverse()) {
    Object.assign(merged, loadEnvFile(file));
  }
  for (const [k, v] of Object.entries(process.env)) {
    if (v !== undefined && v !== "") merged[k] = v;
  }
  return merged;
}

function extractLocUrls(xml) {
  const urls = [];
  const seen = new Set();
  // Match <url>...</url> blocks and take the first <loc> inside each block (skipping <image:loc>)
  const urlBlockRe = /<url>([\s\S]*?)<\/url>/gi;
  let match;
  while ((match = urlBlockRe.exec(xml)) !== null) {
    const locMatch = /<loc>\s*([^<\s]+)\s*<\/loc>/i.exec(match[1]);
    if (locMatch) {
      const url = locMatch[1].replace(/&amp;/g, "&").trim();
      if (!seen.has(url)) {
        seen.add(url);
        urls.push(url);
      }
    }
  }
  return urls;
}

function chunk(arr, size) {
  const out = [];
  for (let i = 0; i < arr.length; i += size) out.push(arr.slice(i, i + size));
  return out;
}

async function verifyIndexNowKeyFile(siteOrigin, indexNowKey) {
  const keyLocation = `${siteOrigin}/${indexNowKey}.txt`;
  try {
    const res = await fetch(keyLocation, { redirect: "follow" });
    const text = (await res.text()).trim();
    return { ok: res.ok && text === indexNowKey, status: res.status, keyLocation };
  } catch (err) {
    return { ok: false, status: 0, keyLocation, error: String(err) };
  }
}

async function pushIndexNow(siteUrl, indexNowKey, urls, dryRun) {
  const parsed = new URL(siteUrl);
  const host = parsed.host;
  const keyLocation = `${parsed.origin}/${indexNowKey}.txt`;

  console.log(`\n[1/3] IndexNow (Bing / ChatGPT Search / Yandex / Naver)`);
  console.log(`      Host: ${host} | URLs: ${urls.length} | KeyFile: ${keyLocation}`);

  if (dryRun) {
    console.log(`      [DRY-RUN] Skipping live POST to https://api.indexnow.org/indexnow`);
    return { status: "dry-run", count: urls.length };
  }

  const keyCheck = await verifyIndexNowKeyFile(parsed.origin, indexNowKey);
  if (!keyCheck.ok) {
    console.warn(
      `      [WARN] Live key file ${keyCheck.keyLocation} returned HTTP ${keyCheck.status} (expected 200 matching key).`
    );
    console.warn(
      `             Deploy Algorithm Nav 2.0 to ${host} first so /${indexNowKey}.txt is publicly reachable!`
    );
    return { status: "skipped-key-unreachable", count: 0 };
  }

  const batches = chunk(urls, 10000);
  let totalAccepted = 0;
  for (let i = 0; i < batches.length; i++) {
    const payload = {
      host,
      key: indexNowKey,
      keyLocation,
      urlList: batches[i],
    };
    const res = await fetch("https://api.indexnow.org/indexnow", {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify(payload),
    });
    const body = await res.text();
    if (res.status === 200 || res.status === 202) {
      totalAccepted += batches[i].length;
      console.log(`      Batch ${i + 1}/${batches.length}: HTTP ${res.status} OK (${batches[i].length} URLs)`);
    } else {
      console.error(`      Batch ${i + 1}/${batches.length}: HTTP ${res.status} FAILED — ${body.slice(0, 200)}`);
    }
  }
  return { status: totalAccepted > 0 ? "ok" : "error", count: totalAccepted };
}

async function pushBingWebmaster(siteOrigin, sitemapUrl, apiKey, urls, limit, dryRun) {
  const siteUrl = `${siteOrigin}/`;
  const targetUrls = urls.slice(0, Math.max(0, limit));
  console.log(`\n[2/3] Bing Webmaster Tools API (SubmitFeed + SubmitUrlbatch)`);
  console.log(`      Site: ${siteUrl} | Sitemap: ${sitemapUrl} | Batch URLs: ${targetUrls.length}/${urls.length}`);

  if (dryRun) {
    console.log(`      [DRY-RUN] Skipping Bing SubmitFeed & SubmitUrlbatch calls`);
    return { status: "dry-run", count: targetUrls.length };
  }

  // 2a. Resubmit sitemap feed so Bing re-crawls full XML immediately
  const feedRes = await fetch(
    `https://ssl.bing.com/webmaster/api.svc/json/SubmitFeed?apikey=${encodeURIComponent(apiKey)}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({ siteUrl, feedUrl: sitemapUrl }),
    }
  );
  const feedText = await feedRes.text();
  if (feedRes.ok) {
    console.log(`      SubmitFeed: HTTP ${feedRes.status} OK (${sitemapUrl})`);
  } else {
    console.warn(`      SubmitFeed: HTTP ${feedRes.status} — ${feedText.slice(0, 200)}`);
  }

  // 2b. Submit URL batches (100 per call, respecting Bing daily quota)
  const batches = chunk(targetUrls, 100);
  let submitted = 0;
  for (let i = 0; i < batches.length; i++) {
    const res = await fetch(
      `https://ssl.bing.com/webmaster/api.svc/json/SubmitUrlbatch?apikey=${encodeURIComponent(apiKey)}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json; charset=utf-8" },
        body: JSON.stringify({ siteUrl, urlList: batches[i] }),
      }
    );
    const text = await res.text();
    if (res.ok) {
      submitted += batches[i].length;
      console.log(`      SubmitUrlbatch ${i + 1}/${batches.length}: HTTP ${res.status} OK (${batches[i].length} URLs)`);
    } else {
      console.warn(`      SubmitUrlbatch ${i + 1}/${batches.length}: HTTP ${res.status} — ${text.slice(0, 200)}`);
      if (text.includes("Quota") || res.status === 429) {
        console.warn(`      Bing daily quota reached; remaining URLs are already covered by IndexNow + Sitemap.`);
        break;
      }
    }
  }
  return { status: "ok", count: submitted };
}

async function pushBaidu(siteOrigin, token, urls, limit, dryRun) {
  // Prefer Chinese canonical URLs for Baidu
  const zhUrls = urls.filter((u) => !u.startsWith(`${siteOrigin}/en`)).slice(0, Math.max(0, limit));
  console.log(`\n[3/3] Baidu Webmaster Push API`);
  console.log(`      Site: ${siteOrigin} | ZH URLs: ${zhUrls.length}`);

  if (dryRun) {
    console.log(`      [DRY-RUN] Skipping Baidu push`);
    return { status: "dry-run", count: zhUrls.length };
  }

  const endpoint = `http://data.zz.baidu.com/urls?site=${encodeURIComponent(siteOrigin)}&token=${encodeURIComponent(token)}`;
  const res = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "text/plain" },
    body: zhUrls.join("\n"),
  });
  const text = await res.text();
  console.log(`      Baidu response (HTTP ${res.status}): ${text.slice(0, 200)}`);
  return { status: res.ok ? "ok" : "error", count: res.ok ? zhUrls.length : 0 };
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  const env = resolveEnv(args.envPath);

  const siteUrl = (env.NEXT_PUBLIC_SITE_URL || "https://algo.codefather.cn").replace(/\/+$/, "");
  const sitemapUrl = args.sitemap || `${siteUrl}/sitemap.xml`;
  const indexNowKey = env.INDEXNOW_KEY || "";
  const bingApiKey = env.BING_WEBMASTER_API_KEY || "";
  const baiduToken = env.BAIDU_PUSH_TOKEN || "";

  console.log(`=========================================================`);
  console.log(` Algorithm Nav 2.0 — SEO & GEO Indexing Automation`);
  console.log(` Mode:    ${args.dryRun ? "DRY-RUN (no external submission)" : "LIVE PUSH"}`);
  console.log(` Site:    ${siteUrl}`);
  console.log(` Sitemap: ${sitemapUrl}`);
  console.log(`=========================================================`);

  const res = await fetch(sitemapUrl, {
    headers: { "User-Agent": "AlgoNav-SEO-Pusher/2.0" },
  });
  if (!res.ok) {
    throw new Error(`Failed to fetch sitemap ${sitemapUrl}: HTTP ${res.status}`);
  }
  const xml = await res.text();
  const urls = extractLocUrls(xml);
  const imageCount = (xml.match(/<image:loc>/gi) || []).length;
  const zhCount = urls.filter((u) => !u.includes("/en")).length;
  const enCount = urls.length - zhCount;

  console.log(
    `Fetched sitemap cleanly: ${urls.length} canonical URLs (${zhCount} ZH + ${enCount} EN), ${imageCount} image tags.`
  );

  if (urls.length === 0) {
    throw new Error("No <loc> URLs found in sitemap.xml");
  }

  // Prioritize flagship landing/hub pages first when Bing/Baidu daily limits apply
  const priorityOrder = (u) => {
    const p = new URL(u).pathname;
    if (p === "/" || p === "/en") return 0;
    if (["/lists/hot-100", "/en/lists/hot-100", "/roadmap", "/en/roadmap", "/templates", "/en/templates", "/lists", "/en/lists", "/compare", "/en/compare"].includes(p)) return 1;
    if (p.startsWith("/algorithms/") || p.startsWith("/data/")) return 2;
    if (p.startsWith("/problems/")) return 3;
    return 4;
  };
  const sortedUrls = [...urls].sort((a, b) => priorityOrder(a) - priorityOrder(b));

  if (!args.skipIndexNow) {
    if (!indexNowKey || indexNowKey.startsWith("replace-with")) {
      console.log(`\n[1/3] IndexNow skipped (INDEXNOW_KEY not configured)`);
    } else {
      await pushIndexNow(siteUrl, indexNowKey, sortedUrls, args.dryRun);
    }
  }

  if (!args.skipBing) {
    if (!bingApiKey) {
      console.log(`\n[2/3] Bing Webmaster API skipped (BING_WEBMASTER_API_KEY not configured)`);
    } else {
      await pushBingWebmaster(siteUrl, `${siteUrl}/sitemap.xml`, bingApiKey, sortedUrls, args.bingLimit, args.dryRun);
    }
  }

  if (!args.skipBaidu) {
    if (!baiduToken) {
      console.log(`\n[3/3] Baidu Push API skipped (optional BAIDU_PUSH_TOKEN not configured)`);
    } else {
      await pushBaidu(siteUrl, baiduToken, sortedUrls, args.baiduLimit, args.dryRun);
    }
  }

  console.log(`\nDone!`);
}

main().catch((err) => {
  console.error(`\n[ERROR] ${err.message || err}`);
  process.exit(1);
});
