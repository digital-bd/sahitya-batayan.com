# SEO Workspace Status

Last checked: 2026-12-27

## Completion
- Published articles in source database (read-only): 250.
- Active SEO metadata records: 249; 1 record excluded from the active SEO workspace and retained in the exclusion log.
- Unique active Article IDs: 249; duplicate IDs: 0.
- Missing required SEO or identity fields in active records: 0.
- Duplicate SEO Titles: 0.
- SEO Titles over 70 characters: 0.
- SEO Descriptions under 80 characters: 0.
- SEO Descriptions over 180 characters: 0.
- Descriptions containing email addresses or URLs: 0.
- Editorial status: DRAFT 223; KEEP_EXISTING 7; APPROVED 19; EXCLUDED_EDITORIAL_POLICY 1.
- Manual review queue: 0; all 10 records in the third review batch have been resolved.
- Earlier review batches: 9 SEO metadata records approved; the tenth item (‘কোথা আছো নওজোয়ান’) excluded from the active SEO workspace on editorial-policy grounds.
- Metadata length range will be recalculated in the final QA report.

## Deliverables
- `MASTER-SEO-DRAFTS.json` — consolidated active metadata drafts for 249 articles.
- `reports/FINAL-QA-REPORT.json` — consolidated validation results, review flags and limitations.
- `drafts/batch-001.json` through `drafts/batch-015.json` — source batch files retained; excluded record is archived separately.
- `excluded/EXCLUDED-EDITORIAL-REVIEW.json` — exclusion record and rationale for ‘কোথা আছো নওজোয়ান’.

## Editorial notes
- `দুই আঙ্গুল দূরত্ব`: display author name updated to `মুহিতুল ইসলাম মুন্না` by editor confirmation in the SEO workspace; the database author field remains unchanged.
- `নিশিপদ্ম`: publication history corrected in the editorial note: first appeared in `মনোরমা` (1963); 2024 is a standalone edition, not the novel's first publication. The source article body has not been edited.
- `করতলব খান মসজিদ`: historical metadata uses 1701–1704 and Murshid Quli Khan alias Kartalab Khan; the source article's ‘first independent Nawab’ wording requires correction.
- `রাত পোহাবার প্রশ্নটা আজও রয়ে গেছে`: verified birth date 10 June 1918 and death date 19 October 1974; correct the source article's alternative 10 July statement.
- `বাংলাদেশ তরুণ কলাম লেখক ফোরামের তিতুমীর কলেজ শাখা` news: office-holder names and 2026–27 term corroborated by a contemporaneous news report; original organization notice remains preferred primary evidence.
- `ঘরের লক্ষী মেয়ে`: description is neutral and identifies the gender-role framing as traditional values, not as universal advice.
- `অনুতাপের অশ্রু`: full story shows child domestic labour, abuse, neglect and death; SEO description now reflects the complete narrative.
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
