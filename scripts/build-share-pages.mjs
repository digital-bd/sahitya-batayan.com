// প্রকাশিত প্রতিটি লেখার জন্য পূর্ণাঙ্গ, সার্চ-ইঞ্জিনে পাঠযোগ্য HTML পাতা ও sitemap তৈরি করে।
// বিদ্যমান a/<slug-or-id>.html URL অপরিবর্তিত রাখা হয়; কোনো পুরোনো HTML ফাইল স্বয়ংক্রিয়ভাবে মোছা হয় না.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SUPABASE_URL = (process.env.SUPABASE_URL || "https://wiaovopnunhdzcjfchkv.supabase.co").replace(/\/$/, "");
const KEY = process.env.SUPABASE_KEY || "sb_publishable_A4bEGZp8sZyRBTC1MmY61A_wFWf6Eld";
const SITE = (process.env.SITE_URL || "https://digital-bd.github.io/sahitya-batayan.com/").replace(/\/?$/, "/");
const OUT = process.env.OUT_DIR || "a";
const SEO_METADATA_FILE = process.env.SEO_METADATA_FILE || "seo/approved-article-metadata.json";
const SEO_REPORT_PATH = process.env.SEO_REPORT_PATH || "";
const FALLBACK_IMG = SITE + "og-banner.jpg";
const PAGE = 500;
const STATIC_URLS = ["", "epaper.html", "notices.html", "about.html", "contact.html", "privacy.html"];

const esc = (value) => String(value ?? "").replace(/[&<>"']/g, (c) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
}[c]));
const seg = new Intl.Segmenter("bn", { granularity: "grapheme" });
function cut(value, max) {
  let out = "", count = 0;
  for (const { segment } of seg.segment(String(value ?? ""))) {
    if (count++ >= max) return out.trimEnd() + "…";
    out += segment;
  }
  return out;
}
function safeFile(article) {
  if (article.slug && /^[A-Za-z0-9_-]+$/.test(article.slug)) return article.slug;
  const id = String(article.id ?? "");
  if (!/^[A-Za-z0-9_-]+$/.test(id)) throw new Error("লেখার নিরাপদ ID পাওয়া যায়নি; কোনো ফাইল লেখা হয়নি।");
  return id;
}
function validDate(value) {
  if (!value) return "";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "" : date.toISOString();
}
function safeImage(value) {
  try {
    const url = new URL(String(value || ""));
    return url.protocol === "https:" ? url.href : FALLBACK_IMG;
  } catch {
    return FALLBACK_IMG;
  }
}
function xmlEsc(value) {
  return String(value).replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&apos;"
  }[c]));
}
async function fetchAll() {
  const rows = [];
  for (let offset = 0; ; offset += PAGE) {
    const query = "select=id,slug,title,seo_title,seo_description,canonical_url,excerpt,category,author_name,content,cover_image_url,published_at,updated_at,created_at&status=eq.published&order=published_at.desc,id.asc&limit=" + PAGE + "&offset=" + offset;
    const response = await fetch(SUPABASE_URL + "/rest/v1/articles?" + query, {
      headers: { apikey: KEY, Authorization: "Bearer " + KEY }
    });
    if (!response.ok) throw new Error("ডাটাবেস থেকে প্রকাশিত লেখা আনা যায়নি: HTTP " + response.status + " " + await response.text());
    const batch = await response.json();
    if (!Array.isArray(batch)) throw new Error("ডাটাবেসের উত্তর প্রত্যাশিত তালিকা নয়।");
    rows.push(...batch);
    if (batch.length < PAGE) break;
    if (rows.length > 50000) throw new Error("৫০,০০০-এর বেশি লেখা পাওয়া গেছে; sitemap সীমা যাচাই প্রয়োজন।");
  }
  return rows;
}
function plainText(value) {
  return String(value ?? "")
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, " ")
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;|&#160;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/\s+/g, " ")
    .trim();
}
function canonicalFor(article, fallback) {
  const candidate = String(article.canonical_url || "").trim();
  if (!candidate) return fallback;
  try {
    const parsed = new URL(candidate);
    const site = new URL(SITE);
    if (parsed.protocol !== "https:" || parsed.origin !== site.origin ||
        !parsed.pathname.startsWith(site.pathname) ||
        parsed.pathname !== new URL(fallback).pathname) {
      console.warn("অগ্রহণযোগ্য canonical_url; নিজস্ব URL ব্যবহার:", article.id);
      return fallback;
    }
    parsed.search = "";
    parsed.hash = "";
    return parsed.href;
  } catch {
    console.warn("অবৈধ canonical_url; নিজস্ব URL ব্যবহার:", article.id);
    return fallback;
  }
}

function normalizeSourceTitle(value) {
  return String(value ?? "").replace(/\\p{Cf}/gu, "").normalize("NFC").replace(/\\s+/g, " ").trim();
}
function graphemeLength(value) {
  return [...seg.segment(String(value ?? ""))].length;
}
function loadApprovedMetadata() {
  if (!existsSync(SEO_METADATA_FILE)) throw new Error("অনুমোদিত SEO metadata ফাইল পাওয়া যায়নি: " + SEO_METADATA_FILE);
  const payload = JSON.parse(readFileSync(SEO_METADATA_FILE, "utf8"));
  if (!Array.isArray(payload.records)) throw new Error("SEO metadata ফাইলে records তালিকা নেই।");
  const map = new Map();
  for (const item of payload.records) {
    if (!item.id || !item.source_title || !item.seo_title || !item.seo_description) {
      throw new Error("অসম্পূর্ণ approved SEO metadata record: " + (item.id || "(ID নেই)"));
    }
    if (map.has(item.id)) throw new Error("একই Article ID একাধিকবার আছে: " + item.id);
    const titleLength = graphemeLength(item.seo_title);
    const descriptionLength = graphemeLength(item.seo_description);
    if (titleLength < 20 || titleLength > 70) throw new Error("SEO title length সীমার বাইরে: " + item.id + " (" + titleLength + ")");
    if (descriptionLength < 80 || descriptionLength > 180) throw new Error("SEO description length সীমার বাইরে: " + item.id + " (" + descriptionLength + ")");
    map.set(item.id, item);
  }
  if (payload.approval_status !== "APPROVED" || map.size !== payload.record_count) {
    throw new Error("SEO metadata approval/count validation ব্যর্থ।");
  }
  return map;
}
function applyApprovedMetadata(articles, metadata) {
  const byId = new Map(articles.map(article => [String(article.id), article]));
  let applied = 0;
  let normalizedTitleMatches = 0;
  const missingIds = [];
  const titleMismatches = [];
  for (const [id, draft] of metadata) {
    const article = byId.get(id);
    if (!article) { missingIds.push(id); continue; }
    if (normalizeSourceTitle(article.title) !== normalizeSourceTitle(draft.source_title)) {
      titleMismatches.push({ id, source_title: draft.source_title, live_title: article.title });
      continue;
    }
    if (String(article.title ?? "") !== String(draft.source_title ?? "")) normalizedTitleMatches++;
    article.seo_title = draft.seo_title;
    article.seo_description = draft.seo_description;
    applied++;
  }
  if (missingIds.length || titleMismatches.length || applied !== metadata.size) {
    throw new Error("Approved SEO metadata reconciliation ব্যর্থ: applied=" + applied +
      ", missing IDs=" + missingIds.length + ", title mismatches=" + titleMismatches.length);
  }
  return { configured: metadata.size, applied, missingIds: missingIds.length, titleMismatches: titleMismatches.length, normalizedTitleMatches };
}

function pageHtml(article) {
  const title = String(article.seo_title || article.title || "সাহিত্য বাতায়ন").replace(/\s+/g, " ").trim();
  const originalTitle = String(article.title || title).replace(/\s+/g, " ").trim();
  const author = String(article.author_name || "সাহিত্য বাতায়ন").replace(/\s+/g, " ").trim();
  const content = String(article.content || "").trim();
  const plain = content.replace(/\s+/g, " ").trim();
  const seoDescription = plainText(article.seo_description);
  const excerptText = plainText(article.excerpt);
  const bodyText = plainText(plain);
  // Contact details/social links in legacy excerpts are not useful search snippets.
  const descriptionSource = seoDescription.length >= 50 ? seoDescription
    : excerptText.length >= 50 ? excerptText : bodyText;
  const description = cut(descriptionSource || originalTitle, 160).replace(/\s+/g, " ").trim();
  if (description.length < 50) console.warn("SEO description সংক্ষিপ্ত; সম্পাদকীয় পর্যালোচনা প্রয়োজন:", article.id);
  const image = safeImage(article.cover_image_url);
  const file = safeFile(article);
  const self = SITE + "a/" + encodeURIComponent(file) + ".html";
  const canonical = canonicalFor(article, self);
  const target = SITE + "index.html#article-" + encodeURIComponent(article.slug || article.id);
  const published = validDate(article.published_at || article.created_at);
  const modified = validDate(article.updated_at) || published;
  const paragraphs = content.split(/\n{2,}/).map((p) => p.trim()).filter(Boolean)
    .map((p) => "<p>" + esc(p).replace(/\n/g, "<br>") + "</p>").join("\n");
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    inLanguage: "bn",
    headline: originalTitle,
    description,
    image: [image],
    author: { "@type": "Person", name: author },
    publisher: { "@type": "Organization", name: "সাহিত্য বাতায়ন", email: "sahityabatayan@gmail.com" },
    mainEntityOfPage: { "@type": "WebPage", "@id": canonical },
    url: canonical,
    isAccessibleForFree: true,
    isAccessibleForFree: true,
    ...(published ? { datePublished: published } : {}),
    ...(modified ? { dateModified: modified } : {}),
    ...(article.category ? { articleSection: String(article.category) } : {})
  };
  const json = JSON.stringify(jsonLd).replace(/</g, "\\u003c").replace(/>/g, "\\u003e").replace(/&/g, "\\u0026");
  return `<!doctype html>
<html lang="bn"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<script async src="https://www.googletagmanager.com/gtag/js?id=G-MQCKGVL5H3"></script>
<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag("js",new Date());gtag("config","G-MQCKGVL5H3");</script>
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<meta name="robots" content="index,follow,max-image-preview:large">
<link rel="canonical" href="${esc(canonical)}">
<meta property="og:type" content="article"><meta property="og:site_name" content="সাহিত্য বাতায়ন"><meta property="og:locale" content="bn_BD">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${esc(canonical)}"><meta property="og:image" content="${esc(image)}"><meta property="og:image:secure_url" content="${esc(image)}">
<meta property="og:image:alt" content="${esc(originalTitle)}">
${published ? `<meta property="article:published_time" content="${published}">\n` : ""}${article.category ? `<meta property="article:section" content="${esc(article.category)}">\n` : ""}
${modified ? `<meta property="article:modified_time" content="${modified}">\n` : ""}
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(title)}"><meta name="twitter:description" content="${esc(description)}"><meta name="twitter:image" content="${esc(image)}">
<script type="application/ld+json">${json}</script>
<style>body{max-width:850px;margin:32px auto;padding:0 18px;font-family:system-ui,'Noto Sans Bengali',sans-serif;line-height:1.9;color:#20242b}header,footer{border-bottom:1px solid #ddd;padding:12px 0;color:#555}h1{line-height:1.5}article{font-size:18px;white-space:normal}article p{margin:0 0 1.2em}img{max-width:100%;height:auto}a{color:#164c83}</style>
</head><body>
<header><a href="${esc(SITE)}">সাহিত্য বাতায়ন</a> · সাহিত্যের আলোয়, সমাজের পথে...</header>
<main><article>
<p>${esc(article.category || "সাহিত্য")}</p><h1>${esc(originalTitle)}</h1>
<p><strong>লেখক:</strong> ${esc(author)}${published ? " · <time datetime=\"" + published + "\">" + esc(new Date(published).toLocaleDateString("bn-BD")) + "</time>" : ""}</p>
<img src="${esc(image)}" alt="${esc(originalTitle)}">
${paragraphs}
</article></main>
<footer><p><a href="${esc(target)}">মূল ওয়েবসাইটে লেখাটি দেখুন</a></p><p>সাহিত্য বাতায়ন · sahityabatayan@gmail.com</p></footer>
</body></html>
`;
}
function buildSitemap(articles) {
  const entries = STATIC_URLS.map((path) => "  <url><loc>" + xmlEsc(SITE + path) + "</loc></url>");
  for (const article of articles) {
    const file = safeFile(article);
    const self = SITE + "a/" + encodeURIComponent(file) + ".html";
    const loc = canonicalFor(article, self);
    const lastmod = validDate(article.updated_at) || validDate(article.published_at);
    entries.push("  <url><loc>" + xmlEsc(loc) + "</loc>" + (lastmod ? "<lastmod>" + lastmod + "</lastmod>" : "") + "</url>");
  }
  return '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + entries.join("\n") + "\n</urlset>\n";
}

const metadata = loadApprovedMetadata();
const fetchedArticles = process.env.ARTICLES_FIXTURE
  ? JSON.parse(readFileSync(process.env.ARTICLES_FIXTURE, "utf8"))
  : await fetchAll();
if (!Array.isArray(fetchedArticles)) throw new Error("Article fixture/database response তালিকা নয়।");
const reconciliation = applyApprovedMetadata(fetchedArticles, metadata);
const articles = fetchedArticles;

if (!articles.length) throw new Error("কোনো প্রকাশিত লেখা পাওয়া যায়নি; নিরাপত্তার জন্য বিদ্যমান পাতা ও sitemap অপরিবর্তিত রাখা হয়েছে।");
const used = new Set();
const generated = [];
for (const article of articles) {
  if (!article.id || !article.title || !String(article.content || "").trim()) {
    console.warn("অসম্পূর্ণ প্রকাশিত রেকর্ড বাদ:", article.id || "(ID নেই)");
    continue;
  }
  const file = safeFile(article) + ".html";
  if (used.has(file)) throw new Error("একই ফাইল-নাম একাধিক লেখায় ব্যবহৃত: " + file + "; কোনো পুরোনো ফাইল মোছা হয়নি।");
  used.add(file);
  generated.push([file, pageHtml(article)]);
}
if (!generated.length) throw new Error("কোনো বৈধ প্রকাশিত লেখা পাওয়া যায়নি; sitemap অপরিবর্তিত রাখা হয়েছে।");

mkdirSync(OUT, { recursive: true });
for (const [file, html] of generated) writeFileSync(join(OUT, file), html, "utf8");
// ইচ্ছাকৃতভাবে পুরোনো HTML ফাইল মোছা হয় না—পুরোনো শেয়ার URL সচল থাকে.
writeFileSync("sitemap.xml", buildSitemap(articles.filter(a => a.id && a.title && String(a.content || "").trim())), "utf8");
const report = {
  generatedAt: new Date().toISOString(),
  generatedPages: generated.length,
  sitemapUrls: STATIC_URLS.length + articles.filter(a => a.id && a.title && String(a.content || "").trim()).length,
  approvedMetadata: reconciliation,
  liveRows: articles.length
};
if (SEO_REPORT_PATH) writeFileSync(SEO_REPORT_PATH, JSON.stringify(report, null, 2) + "\\n", "utf8");
console.log("SEO পাতা তৈরি/হালনাগাদ:", generated.length, "| approved metadata applied:", reconciliation.applied,
  "| normalized title matches:", reconciliation.normalizedTitleMatches, "| পুরোনো URL ফাইল মোছা হয়নি | sitemap.xml হালনাগাদ");
