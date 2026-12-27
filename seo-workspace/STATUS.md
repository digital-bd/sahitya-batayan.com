# সাহিত্য বাতায়ন — SEO Metadata Workspace Status

Last reconciled: 2026-12-27

## Current completion

- Published source records: 250.
- Active SEO metadata records: 249.
- Editorial-policy exclusion: 1, retained separately in `excluded/EXCLUDED-EDITORIAL-REVIEW.json`.
- Active Article IDs: 249 unique; missing or duplicate IDs: 0.
- Editorial status: **APPROVED 241; KEEP_EXISTING 8; MANUAL_REVIEW_REQUIRED 0; DRAFT 0.**
- All 15 source batches and the consolidated master contain the same 249 active Article IDs.
- All active records have SEO titles and descriptions.
- SEO title length: 36–67 characters; none over 70.
- SEO description length: 95–175 characters; none below 80 or above 180.
- Duplicate SEO titles: 0.
- Duplicate SEO descriptions and contact details/URLs: none detected in the final QA report.

## Final editorial decisions

- The three records previously held for manual review now have approved, cautious SEO metadata:
  1. `সৈয়দ আলী আহসান: প্রকৃতি ও স্বদেশ ভাবনা`: metadata avoids unverified quotations and bibliographic claims. The source essay's quotations, editions and page references still need a separate fact-check.
  2. `স্বপ্নে দেখা সেই মেয়ে`: metadata now describes the published story's actual characters and subject. The same story and title were confirmed in another publication.
  3. `কাটখাল উচ্চ বিদ্যালয়ে দ্বিতীয়বার সভাপতি নির্বাচিত অ্যাডভোকেট জসিম উদ্দিন রুবেল`: metadata no longer repeats the unverified “দ্বিতীয়বার নির্বাচিত” claim. The live article title/body still contains that claim and needs a separate source-edit.
- `দুই আঙ্গুল দূরত্ব`: workspace display-author name is `মুহিতুল ইসলাম মুন্না`, as editor-confirmed; the database author field remains unchanged.
- `নিশিপদ্ম`: publication history is recorded as a 1963 appearance in `মনোরমা`; 2024 is the standalone edition, not first publication. The source article body remains unchanged.
- `শেষ বিকেলের রোদ`: editor-confirmed genre is `গল্প`; the live database category remains `কবিতা`. The workspace preserves the source category for traceability and does not alter the database.
- `কোথা আছো নওজোয়ান`: excluded from active SEO drafts under the editorial-policy rationale in the exclusion log. The published article and database row remain untouched.

## Separate source-editorial follow-ups

These are not pending SEO metadata approvals and must not be silently changed as part of this workspace:

- Correct the source article's publication-history/biographical details for `নিশিপদ্ম` only after separate editorial approval.
- Review the historical wording in `করতলব খান মসজিদ`.
- Verify the date statement in `রাত পোহাবার প্রশ্নটা আজও রয়ে গেছে`.
- Verify the Tagore quotation variant in the source article quoting `প্রাণ`.
- Verify the quotations attributed to `মৃত্যুক্ষুধা`.
- Separately fact-check the medical-accuracy and Lionel Messi timeline claims flagged in the relevant source articles.
- Correct the unsupported second-term election claim in the live `কাটখাল উচ্চ বিদ্যালয়...` article after obtaining an authoritative source and editorial approval.
- The editor-confirmed category difference for `শেষ বিকেলের রোদ` remains a database taxonomy issue, not an SEO metadata change.

## Files and branch

- Consolidated source of truth: `seo-workspace/MASTER-SEO-DRAFTS.json`.
- Batch files: `seo-workspace/drafts/batch-001.json` through `batch-015.json`.
- QA report: `seo-workspace/reports/FINAL-QA-REPORT.json`.
- Workspace branch: `seo/workspace-2026-12`.
- SEO implementation branch: `seo/quality-pipeline-2026-12`; its draft PR remains separate from metadata approval.

## Safety boundary

- This workspace contains editorial drafts only; it does not publish metadata by itself.
- No Supabase rows were updated.
- No production `main` branch, live website, Search Console, DNS, hosting, Cloudflare Worker or deployment was changed.
- `writer.html` SEO fields remain out of scope and must remain unchanged.
- Production implementation, article-body edits, database writes, merges and deployments require separate explicit approval.
