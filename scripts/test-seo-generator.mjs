import { mkdtempSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { spawnSync } from "node:child_process";

const root = process.cwd();
const metadataPath = resolve("seo/approved-article-metadata.json");
const metadata = JSON.parse(readFileSync(metadataPath, "utf8"));
const escapeHtml = value => String(value).replace(/[&<>"']/g, ch => {
  const entities = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
  return entities[ch];
});
const temp = mkdtempSync(join(tmpdir(), "sahityabatayan-seo-"));
try {
  const articles = metadata.records.map((item, index) => ({
    id: item.id, title: item.source_title, seo_title: "OLD DB TITLE " + index,
    seo_description: "Old database description that must be replaced for approved records " + index,
    slug: null, category: "সাহিত্য", author_name: "পরীক্ষামূলক লেখক",
    excerpt: "পরীক্ষার সারাংশ", content: "পরীক্ষার জন্য প্রকাশিত লেখার মূল বিষয়বস্তু।",
    cover_image_url: null, published_at: "2026-12-01T00:00:00.000Z", updated_at: null
  }));
  for (let i = 0; i < 8; i++) articles.push({
    id: "keep-existing-" + i, title: "KEEP EXISTING " + i,
    seo_title: "Existing SEO title " + i,
    seo_description: "Existing SEO description for record " + i + " must remain exactly as stored.",
    category: "সাহিত্য", author_name: "লেখক", excerpt: "", content: "বিদ্যমান লেখার বিষয়বস্তু।"
  });
  articles.push({
    id: "excluded-editorial-policy", title: "EXCLUDED RECORD",
    seo_title: null, seo_description: null, category: "সাহিত্য", author_name: "লেখক",
    excerpt: "বিকল্প সারাংশের জন্য যথেষ্ট দৈর্ঘ্যের পরীক্ষামূলক বিবরণ।",
    content: "বাদ দেওয়া রেকর্ডের মূল বিষয়বস্তু।"
  });
  const fixture = join(temp, "articles.json");
  const output = join(temp, "a");
  const reportPath = join(temp, "report.json");
  writeFileSync(fixture, JSON.stringify(articles), "utf8");
  const run = spawnSync(process.execPath, [resolve("scripts/build-share-pages.mjs")], {
    cwd: temp, encoding: "utf8",
    env: { ...process.env, ARTICLES_FIXTURE: fixture, SEO_METADATA_FILE: metadataPath,
      SEO_REPORT_PATH: reportPath, OUT_DIR: output, SITE_URL: "https://example.test/" }
  });
  if (run.status !== 0) throw new Error("Generator failed:\n" + run.stdout + "\n" + run.stderr);
  const report = JSON.parse(readFileSync(reportPath, "utf8"));
  if (report.approvedMetadata.applied !== metadata.records.length ||
      report.approvedMetadata.missingIds !== 0 || report.approvedMetadata.titleMismatches !== 0) {
    throw new Error("Approved metadata reconciliation report failed.");
  }
  const files = readdirSync(output).filter(name => name.endsWith(".html"));
  if (files.length !== articles.length) throw new Error("Expected " + articles.length + " pages; found " + files.length);
  for (const item of metadata.records) {
    const html = readFileSync(join(output, item.id + ".html"), "utf8");
    if (!html.includes("<title>" + escapeHtml(item.seo_title) + "</title>") ||
        !html.includes('name="description" content="' + escapeHtml(item.seo_description) + '"')) {
      throw new Error("Approved metadata not rendered for " + item.id);
    }
  }
  for (let i = 0; i < 8; i++) {
    const html = readFileSync(join(output, "keep-existing-" + i + ".html"), "utf8");
    if (!html.includes("<title>Existing SEO title " + i + "</title>") ||
        !html.includes("Existing SEO description for record " + i)) {
      throw new Error("KEEP_EXISTING metadata changed for record " + i);
    }
  }
  const excluded = readFileSync(join(output, "excluded-editorial-policy.html"), "utf8");
  if (!excluded.includes("<title>EXCLUDED RECORD</title>") ||
      !excluded.includes("বাদ দেওয়া রেকর্ডের মূল বিষয়বস্তু")) {
    throw new Error("Excluded record fallback generation failed.");
  }
  const sitemap = readFileSync(join(temp, "sitemap.xml"), "utf8");
  if (!sitemap.includes("<urlset") || !sitemap.includes("</urlset>")) throw new Error("Sitemap XML invalid.");
  console.log("PASS: " + metadata.records.length + " approved metadata records applied; 8 existing records preserved; 1 excluded record uses fallback; " + files.length + " pages and sitemap generated.");
} finally {
  rmSync(temp, { recursive: true, force: true });
}
