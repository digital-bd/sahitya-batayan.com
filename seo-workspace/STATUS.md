# SEO Workspace Status

Last checked: 2026-12-27

| Work item | Status | Notes |
|---|---|---|
| Published article count | Complete | Read-only Supabase count: 250 |
| SEO field gap audit | Complete | 235 missing titles; 238 missing descriptions (2026-12-26 audit) |
| Workspace branch | Complete | `seo/workspace-2026-12` |
| Prompt and data schema | Complete | See `CLAUDE-PROMPT.md` and `templates/` |
| Draft batches | In progress | 14 batch files; 190 Article IDs covered (190/250) |
| Remaining SEO drafts | Pending | 60 records not yet drafted |
| Metadata QA report | Partial | See `reports/batch-review-001.md`; full 250-record QA not done |
| Editorial approval | Pending | No draft is approved for publication |
| Production implementation | Not authorized | Must remain separate; fresh permission required |

## Batch files

- `drafts/batch-001.json` — first 5 records
- `drafts/batch-002.json` — next 5 records
- `drafts/batch-003.json` — next 5 records
- `drafts/batch-004.json` — next 5 records
- `drafts/batch-005.json` — next 5 records
- `drafts/batch-006.json` — next 5 records
- `drafts/batch-007.json` — next 5 records
- `drafts/batch-008.json` — records 36–40
- `drafts/batch-009.json` — records 41–70 (30 records)
- `drafts/batch-010.json` — records 71–100 (30 records)
- `drafts/batch-011.json` — records 101–130 (30 records)
- `drafts/batch-012.json` — records 131–160 (30 records)
- `drafts/batch-013.json` — records 161–190 (30 records)
- `drafts/batch-014.json` — records 191–220 (30 records)

## QA cautions

- Batch 014 uses published status and original category/author fields as the source of truth. Duplicate generic titles (e.g. `শরৎ`, `শরৎকাল`) are disambiguated by author in the SEO title.
- `ভুল বসন্ত` is stored in the কবিতা category although its retrieved content opens as prose fiction; preserve the published category pending any separate taxonomy decision.
- `প্রথম প্রেম` is stored under খেলাধুলা and discusses Lionel Messi; SEO metadata reflects the sports content and does not silently reclassify it.
- `কৃত্রিম বুদ্ধিমত্তা...` includes dated claims and references to external reports; factual claims and cited report versions should be reviewed separately if the article itself is updated.
- `অধিকারের পাওনা` references real-world political events and named people; the description summarizes the published poem without adding casualty figures or unsupported details.

## QA cautions

- Batch 013 was drafted from the published article list and available opening text. The author field `শিক্ষিত মানুষ` is a generic contributor label (শিক্ষার্থী, ইডেন মহিলা কলেজ); preserve it as supplied, do not invent a personal name.
- `ভাত`, `হতভাগা জান্নাত`, `খোলা দরজার ওপাশে`, `মৃতছায়া`, and `স্বপ্নে দেখা সেই মেয়ে` are stories; SEO descriptions summarize only the retrieved story openings/known themes and should be checked against full published text if later edited.
- `ডেঙ্গু মশার সভা` describes mosquito-borne disease prevention; description is limited to eliminating standing water and does not repeat unsafe claims about insecticide.
- `কৈশোরের অসমাপ্ত খাতা` concerns child marriage and girls' education; metadata reflects the article's advocacy theme.

## QA cautions

- Batch 012 flags `ক্ষমা করিস ফ্রেয়া`, `অনুতাপের অশ্রু`, `করতলব খান মসজিদ; ইতিহাস ও স্থাপনার এক অনন্য নিদর্শন`, `হৃদয়েশ- আমার অনিশ্চিত সর্বনাম`, `রাত পোহাবার প্রশ্নটা আজও রয়ে গেছে`, `বাংলাদেশ তরুণ কলাম লেখক ফোরামের তিতুমীর কলেজ শাখার সভাপতি আনোয়ার হোসেন, সাধারণ সম্পাদক বাঁধন বৈষ্ণব`, and `ক্ষমতার মুখোশ` for manual review due to sensitive subject matter, truncated text, taxonomy, or factual verification.
- Batch 012 metadata for `অনুতাপের অশ্রু`, `ক্ষমতার মুখোশ`, and `হলুদ খামের দিনগুলি` uses only the retrieved opening portion; confirm against full text before publication.

## QA cautions

- Batch 011 flags `দুই আঙ্গুল দূরত্ব` for author-name spelling/identity reconciliation; the DB spelling `muhitul islam munna` is preserved pending confirmation.
- `নিশিপদ্ম` book review has publication-history and edition details that require independent fact-checking before publication.
- `কোথা আছো নওজোয়ান` is flagged for editorial review due to violent and religiously derogatory lines; the metadata summary avoids repeating those lines.
- `ঘরের লক্ষী মেয়ে` is flagged for review because it presents a one-sided traditional gender-role framing.
- `দেয়ালচিত্রের স্বপ্নরেখা` may allude to a specific historical event, but no event/date is inferred from the available text.

## QA cautions

- Batch 009 includes `ছোট্ট শিফার অদৃশ্য কান্না`, `স্মৃতির আলপথ ধরে রূপসী হেমন্তে`, `আমাদের শৈশব`, `অনমিতা`, and `বাংলা সাহিত্য ও মানব মুক্তির অগ্নিশিখা; কাজী নজরুল ইসলাম` marked for manual review due to truncated text, category/taxonomy uncertainty, or factual quotation checks.
- Batch 010 includes `রুক্ষতার চাদর সরিয়ে আসেনা শুভ্রাংশু,` and `শেষ আশ্রয়` as drafts needing full-text review; `প্রেমের টক্কর` and `আমাগো দ্যাশ` descriptions are based on retrieved opening portions only.
- Duplicate-title cases such as `হেমন্তকাল` were disambiguated by author in the SEO title.

## QA cautions

- `সৈয়দ আলী আহসান: প্রকৃতি ও স্বদেশ ভাবনা।`: long critical essay; only the retrieved portion was used for metadata, and cited quotations/bibliography need full-text fact-checking before publication.
- `আমি তো মানুষ নই`: poem uses a first-person caricature of an exploitative wealthy person; metadata identifies it as satire and does not attribute the speaker's views directly to the author.

## QA cautions

- `নারী হলো কাল সাপিনী`: content contains derogatory generalizations about women; marked `MANUAL_REVIEW_REQUIRED` for editorial policy review. SEO description reports the content neutrally without endorsing its claims.
- `শুক্রবারে সবার ছুটি হয় না`: author `প্রবাসী` is preserved as the confirmed published name; poem discusses workers whose duties continue on weekly holidays.
- `হেমন্তের বুক চিরে শীতের নীরব পদচারণা`: description based on retrieved article portion; final check should confirm later paragraphs do not add a major theme.

## QA cautions

- `সুতো কাটা ঘুড়ি`: old SEO title/description were unrelated; draft replaced with metadata based on the poem's kite metaphor.
- `পোশাকের স্বাধীনতা, সংস্কারের বেড়াজাল`: previous title did not describe the article; revised draft follows the author's account of clothing norms after marriage.
- `প্রতিহিংসার রাজনীতি`: metadata describes the poem's general anti-violence and justice message without naming political parties or events.
- `নিত্যযাত্রী`: story's full supplied text supports the description about the accident, Suman's remorse and support for the young woman.

## QA cautions

- `শেষ বিকেলের রোদ`: editor confirmed correct category is `গল্প`; workspace draft reflects this while preserving original database category as `source_category` for traceability.
- `ইস্ফাহান ভ্রমণ...` and `লাইলী ও সজলের গল্প`: retrieved content excerpts were truncated by query/output limits; their metadata must be checked against full content before approval.
- `শেষ আলিঙ্গন টুকু পাইনি`: existing SEO title is unrelated to the article and needs replacement.
- `নারীর কণ্ঠে বজ্রনির্ঘোষ`: editor confirmed `প্রবাসী` is the author's published name; draft note updated.

## Safety boundary

- No Supabase rows were updated.
- No production branch, website, Search Console, DNS, hosting or Cloudflare Worker was changed.
- Drafts are not approved for publication.

## Notes

- Existing SEO implementation branch: `seo/quality-pipeline-2026-12`
- Existing SEO validation PR: #1 (Draft, unmerged; separate from this workspace).
- This workspace branch is based on the SEO quality-pipeline branch.
