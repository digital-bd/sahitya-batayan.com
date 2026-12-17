// দ্রষ্টব্য: এখানে ইচ্ছে করেই <meta http-equiv="refresh"> নেই — ফেসবুকের বট ওটাকে রিডাইরেক্ট ধরে মূল সাইটে চলে যায়। রিডাইরেক্ট শুধু জাভাস্ক্রিপ্টে (বট জাভাস্ক্রিপ্ট চালায় না)।
// প্রতিটি প্রকাশিত লেখার জন্য আলাদা শেয়ার-পাতা বানায় (a/<slug>.html)।
// ফেসবুক/টেলিগ্রাম/হোয়াটসঅ্যাপের বট এই পাতার শিরোনাম, বর্ণনা ও ছবি পড়ে; মানুষ খুললে সরাসরি লেখায় চলে যায়।
// Node 18+ লাগে (GitHub Actions-এ নিজে থেকেই চলে)।
import { mkdirSync, readdirSync, rmSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const SUPABASE_URL = (process.env.SUPABASE_URL || "https://wiaovopnunhdzcjfchkv.supabase.co").replace(/\/$/, "");
const KEY = process.env.SUPABASE_KEY || "sb_publishable_A4bEGZp8sZyRBTC1MmY61A_wFWf6Eld"; // সাইটে যে প্রকাশ্য চাবি আছে, সেটাই
const SITE = (process.env.SITE_URL || "https://digital-bd.github.io/sahitya-batayan.com/").replace(/\/?$/, "/");
const OUT = process.env.OUT_DIR || "a";
const FALLBACK_IMG = SITE + "og-banner.jpg";
const PAGE = 500;

const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const seg = new Intl.Segmenter("bn", { granularity: "grapheme" });
function cut(s, n) {            // বাংলা যুক্তাক্ষর না ভেঙে n অক্ষর পর্যন্ত কাটে
  let out = "", i = 0;
  for (const { segment } of seg.segment(s)) { if (i++ >= n) return out.trimEnd() + "…"; out += segment; }
  return out;
}
const safeFile = (a) => (a.slug && /^[A-Za-z0-9_-]+$/.test(a.slug) ? a.slug : String(a.id));   // ফাইলের নাম
const siteKey = (a) => encodeURIComponent(a.slug || a.id);                                      // সাইটের #article-... চাবি (index.html-এর link() এর মতো)

async function fetchAll() {
  const rows = [];
  for (let off = 0; ; off += PAGE) {
    const url = `${SUPABASE_URL}/rest/v1/articles?select=id,slug,title,category,author_name,content,cover_image_url,published_at&status=eq.published&order=published_at.desc,id.asc&limit=${PAGE}&offset=${off}`;
    const r = await fetch(url, { headers: { apikey: KEY, Authorization: `Bearer ${KEY}` } });
    if (!r.ok) throw new Error(`ডাটাবেস থেকে আনা যায়নি: HTTP ${r.status} ${await r.text()}`);
    const part = await r.json();
    rows.push(...part);
    if (part.length < PAGE) break;
  }
  return rows;
}

function pageHtml(a) {
  const title = String(a.title || "সাহিত্য বাতায়ন").replace(/\s+/g, " ").trim();
  const author = String(a.author_name || "").replace(/\s+/g, " ").trim();
  const snippet = cut(String(a.content || "").replace(/\s+/g, " ").trim(), 150);
  const desc = [author && `লেখক: ${author}`, snippet].filter(Boolean).join(" — ");
  const img = /^https:\/\//i.test(a.cover_image_url || "") ? a.cover_image_url : FALLBACK_IMG;
  const self = `${SITE}a/${encodeURIComponent(safeFile(a))}.html`;
  const target = `${SITE}index.html#article-${siteKey(a)}`;
  const when = a.published_at ? new Date(a.published_at).toISOString() : "";
  return `<!DOCTYPE html>
<html lang="bn"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${esc(title)} | সাহিত্য বাতায়ন</title>
<meta name="description" content="${esc(desc)}">
<meta name="robots" content="noindex,follow">
<link rel="canonical" href="${esc(self)}">
<meta property="og:type" content="article"><meta property="og:site_name" content="সাহিত্য বাতায়ন"><meta property="og:locale" content="bn_BD">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${esc(self)}">
<meta property="og:image" content="${esc(img)}"><meta property="og:image:secure_url" content="${esc(img)}"><meta property="og:image:alt" content="${esc(title)}">
${author ? `<meta property="article:author" content="${esc(author)}">\n` : ""}${a.category ? `<meta property="article:section" content="${esc(a.category)}">\n` : ""}${when ? `<meta property="article:published_time" content="${when}">\n` : ""}<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(title)}"><meta name="twitter:description" content="${esc(desc)}"><meta name="twitter:image" content="${esc(img)}">
<script>location.replace(${JSON.stringify(target)});</script>
</head><body style="font-family:sans-serif;text-align:center;padding:48px 16px">
<h1 style="font-size:22px">${esc(title)}</h1>${author ? `<p>${esc(author)}</p>` : ""}
<p><a href="${esc(target)}">লেখাটি পড়তে এখানে ক্লিক করুন</a></p>
</body></html>
`;
}

const articles = await fetchAll();
if (!articles.length) { console.error("কোনো প্রকাশিত লেখা পাওয়া যায়নি — পুরনো পাতা মোছা হলো না।"); process.exit(1); }

const used = new Map(), files = [];
for (const a of articles) {
  const f = safeFile(a) + ".html";
  if (used.has(f)) { console.warn(`একই ফাইল-নাম (${f}) — পরেরটি বাদ`); continue; }
  used.set(f, a.id); files.push([f, pageHtml(a)]);
}
mkdirSync(OUT, { recursive: true });
if (existsSync(OUT)) for (const f of readdirSync(OUT)) if (f.endsWith(".html")) rmSync(join(OUT, f));   // মুছে-ফেলা/অপ্রকাশিত লেখার পুরনো পাতা সরানো
for (const [f, html] of files) writeFileSync(join(OUT, f), html);
console.log(`শেয়ার-পাতা তৈরি: ${files.length}টি → ${OUT}/`);
