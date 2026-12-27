# SEO Workspace Status

Last checked: 2026-12-27

## Completion
- Published articles in source database (read-only): 250.
- Active SEO metadata records: 249; 1 record excluded from active SEO drafts and retained in the exclusion log.
- Unique active Article IDs: 249; duplicate IDs: 0.
- Missing required SEO or identity fields in active records: 0.
- Duplicate SEO Titles: 0.
- SEO Titles over 70 characters: 0.
- SEO Descriptions under 80 characters: 0.
- SEO Descriptions over 180 characters: 0.
- Descriptions containing email addresses or URLs: 0.
- Editorial status: DRAFT 0; KEEP_EXISTING 8; APPROVED 238; MANUAL_REVIEW_REQUIRED 3; EXCLUDED_EDITORIAL_POLICY 1.
- Manual review batch 1 (5 records): all 5 SEO drafts approved.
- Manual review batch 2 (5 records): 4 SEO drafts approved; 1 excluded from active SEO drafts on editorial-policy grounds.
- Manual review batch 3 (10 records): all 10 SEO drafts approved after editor/notice-creator confirmation of the original central notice.
- Remaining manual review queue: 3 active records — `সৈয়দ আলী আহসান: প্রকৃতি ও স্বদেশ ভাবনা` (exact quotations, cited works/editions, page numbers and secondary attribution need verification); `স্বপ্নে দেখা সেই মেয়ে` (the 4,830-character published text concerns Alom Sheikh, Arpita and her elderly grandmother, while the title promises a different story); `কাটখাল উচ্চ বিদ্যালয়ে দ্বিতীয়বার সভাপতি নির্বাচিত অ্যাডভোকেট জসিম উদ্দিন রুবেল` (second-term election claim needs signed committee/election evidence). Next editorial QA batch: none; all 15 source batches and residual draft records have been reviewed.

- Manual review batch 4 (5 records): all 5 SEO drafts checked against complete source texts and approved.
- Manual review batch 5 (5 records): all 5 SEO drafts checked against complete source texts and approved; wording for `নারী তুমি` explicitly frames the gendered viewpoint as the poet's perspective.
- Manual review batch 6 (5 records): all 5 SEO drafts checked against complete source texts and approved.
- Manual review batch 7 (5 records): four new SEO drafts checked against complete source texts and approved; the previously editor-approved `নারী হলো কাল সাপিনী` entry remains approved with a critical, non-endorsing description.
- Manual review batch 8 (5 records): four SEO drafts approved after full-text checks; `সৈয়দ আলী আহসান: প্রকৃতি ও স্বদেশ ভাবনা` remains pending independent verification of direct quotations, publication details and page references.
- Manual review batch 9 (30 records): all 30 SEO metadata drafts checked against complete source texts and approved.
- Manual review batch 10 (30 records): all 30 SEO metadata drafts checked against available complete source texts and approved. A Tagore quotation wording variant in one source article is flagged for separate editorial correction.
- Manual review batch 11 (30 records): all 25 previously draft records checked against complete source texts and approved; five earlier approvals retained. The full story `একরাত্রি` was checked through its ending.
- Manual review batch 12 (30 records): all 23 remaining SEO drafts checked against complete source texts and approved; seven earlier approvals retained.

- Manual review batch 13 (30 records): 29 records checked against complete source texts and approved; `স্বপ্নে দেখা সেই মেয়ে` remains on hold because its title and full story text do not align.
- Manual review batch 14 (30 records): all 30 records checked against complete source texts and approved; `ভুল বসন্ত` metadata revised to reflect its full narrative.
- Manual review batch 15 (30 records): 29 records checked against complete source texts and approved; the school committee election news remains pending primary confirmation.
- Residual draft sweep (8 records): seven approved after full-source checks; one retained as KEEP_EXISTING because its current metadata is already suitable.

## Deliverables
- `MASTER-SEO-DRAFTS.json` — consolidated active metadata drafts for 249 articles.
- `reports/FINAL-QA-REPORT.json` — consolidated validation results, review flags and limitations.
- `drafts/batch-001.json` through `drafts/batch-015.json` — source batch files retained; excluded record is archived separately.
- `excluded/EXCLUDED-EDITORIAL-REVIEW.json` — exclusion record and rationale for ‘কোথা আছো নওজোয়ান’.

## Editorial notes
- `দুই আঙ্গুল দূরত্ব`: display author name updated to `মুহিতুল ইসলাম মুন্না` by editor confirmation in the SEO workspace; the database author field remains unchanged.
- `নিশিপদ্ম`: publication history verified as a 1963 appearance in `মনোরমা`; 2024 refers to a standalone edition, not first publication. Source article body remains unchanged pending separate editing approval.
- `করতলব খান মসজিদ`: historical metadata uses 1701–1704 and Murshid Quli Khan alias Kartalab Khan; source article's ‘first independent Nawab’ wording requires correction.
- `রাত পোহাবার প্রশ্নটা আজও রয়ে গেছে`: verified birth date 10 June 1918 and death date 19 October 1974; correct the source article's alternative 10 July statement.
- `বাংলাদেশ তরুণ কলাম লেখক ফোরামের তিতুমীর কলেজ শাখা` news: the editor/news preparer confirmed that they personally created the original central notice; the notice-source uncertainty was resolved by this first-party confirmation, and SEO metadata was approved.
- `ঘরের লক্ষী মেয়ে`: description is neutral and identifies the gender-role framing as traditional values, not as universal advice.
- `অনুতাপের অশ্রু`: full story shows child domestic labour, abuse, neglect and death; SEO description reflects the complete narrative.
- `ক্ষমতার মুখোশ`: full story checked; description identifies it as fiction to avoid implying real-world allegations.
- `কোথা আছো নওজোয়ান`: excluded from active SEO drafts due to violent exhortation and derogatory treatment of religious belief. The published database article remains unchanged.
- `শেষ বিকেলের রোদ`: editor-confirmed category is `গল্প`; live database category remains `কবিতা`. Draft preserves source category for traceability and does not modify the database.
- `প্রবাসী` is preserved as the published author name wherever supplied.
- One batch-014 Article ID typo was corrected. One source title contains an invisible Unicode formatting character; visible title text is retained without that character.
- Existing metadata marked `KEEP_EXISTING` has not been replaced without editorial reason.

## Safety boundary
- No Supabase rows were updated.
- No production branch, website, Search Console, DNS, hosting or Cloudflare Worker was changed.
- SEO approvals are workspace approvals only; they do not authorize automatic publication or production metadata writes.
- Production implementation and article-body corrections require separate explicit approval.

## Related work
- Workspace branch: `seo/workspace-2026-12`
- SEO implementation branch: `seo/quality-pipeline-2026-12`
- Existing SEO validation PR: #1 (Draft, unmerged; separate implementation work).
