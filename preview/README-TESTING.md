# সাহিত্য বাতায়ন — Redesign Preview QA

এই শাখার `preview/` ডিরেক্টরিতে নয়টি স্বতন্ত্র নকশার পৃষ্ঠা আছে:
- `homepage-mockup.html` — প্রচ্ছদ
- `article-mockup.html` — একক লেখা
- `category-mockup.html` — বিভাগ ও উপবিভাগ
- `author-profile-mockup.html` — লেখক পরিচিতি
- `search-results-mockup.html` — অনুসন্ধান ফলাফল
- `writer-corner-mockup.html` — লেখক কর্নার ও Free Approval
- `epaper-mockup.html` — ই-পেপার
- `notices-mockup.html` — নোটিশ
- `admin-mockup.html` — ১১টি প্রশাসনিক workspace
- Shared assets: `shared-preview.css`, `shared-controls.css`, `shared-preview.js`, `category-data.js` এবং সংশ্লিষ্ট page-specific CSS/JS।

## গুরুত্বপূর্ণ সীমা
এগুলো এখনো মূল সাইটের `index.html`, `site.js`, `style.css`, `writer.html` বা Supabase-এর সঙ্গে সংযুক্ত নয়। নমুনা লেখা/লেখক-তথ্য বাস্তব ডেটা নয়। চারটি HTML-এ `noindex,nofollow` রাখা হয়েছে। কোনো production ফাইল পরিবর্তন করা হয়নি।

## ম্যানুয়াল পরীক্ষার আগে
1. GitHub branch `redesign/homepage-mockup` checkout করে `preview/` ফোল্ডার ডাউনলোড করুন।
2. `homepage-mockup.html` সরাসরি ব্রাউজারে খুলুন।
3. বাকি তিনটি HTML-ও আলাদাভাবে খুলুন।
4. 360px, 390px, 768px এবং desktop width-এ overflow, typography, card layout পরীক্ষা করুন।
5. নমুনা ডেটা/লিংককে live content হিসেবে ব্যবহার করবেন না।

## Integration readiness
মূল সাইটে category listing ও article view ইতিমধ্যে `index.html` + `site.js`-এ আছে। Writer portal `profiles` ও `articles` ব্যবহার করে; তবে public author profile route/slug এবং নিরাপদ public profile field selection এখনো প্রমাণিত নয়। এই কারণে এই পর্যায়ে integration বা database query যোগ করা হয়নি।

## Known items before production integration
- মূল সাইটের canonical/OG URL বর্তমানে GitHub Pages URL; ব্যবহারকারীর নির্ধারিত custom domain-এর সঙ্গে সামঞ্জস্য যাচাই করে আলাদা অনুমোদন নিতে হবে।
- Article/profile-এর বাস্তব public data mapping এবং author URL strategy নির্ধারণ করতে হবে।
- Preview layout-কে বিদ্যমান interaction, comments, reactions, SEO, ads, navigation, accessibility এবং mobile behavior অক্ষত রেখে ধাপে ধাপে integrate করতে হবে।
- Browser visual testing এই branch review-এ করা হয়নি।

## Phase 1 — Shared Foundation (implemented on preview branch)
- Official Sahitya Batayan logo is present at `preview/assets/sahityabatayan-logo.webp` and is used by the preview mastheads and Admin preview. Keep this exact approved asset; do not replace it with a text placeholder.
- Added shared header controls and `shared-preview.js` for mobile navigation, page-local preview search, and theme switching. These interactions are mockup-only and do not call Supabase.
- All four mockups now load the local `shared-preview.css`; the Category and Author Profile pages no longer depend on raw.githubusercontent.com for their shared stylesheet.
- The original page-specific content order and sample layout are retained. No production files or database objects were changed.
- Logo file has intentionally not been added yet. The “সা” fallback is expected until the official image is uploaded.

## Phase 1 verification notes
- Source-level checks: logo fallback path, local CSS/JS references, and no production-path edits.
- Browser visual QA at 360/390/768/1024/1366px is still pending and must be completed before Phase 1 is marked fully QA-passed.

## Phase 2 — Mockup interaction coverage
- Article mockup: local-only sample reactions, copy-link control, print trigger, text-size controls, and a comment preview form. No comments or reactions are sent to Supabase.
- Category and Author Profile mockups: category chips now filter the sample cards in-page.
- These controls demonstrate intended interactions only. They do not represent production persistence, moderation, analytics, or backend behavior.
- Existing live features identified for later parity work include article views and reactions, share/print, approved comments and replies, related articles, searchable published content, writer submission and Free Approval, e-paper PDF/HTML viewing and download, and notices.
- Homepage navigation and utility links now point to the matching preview pages or existing writer, e-paper, and notice pages. Category and content-list links use the category mockup as a safe preview destination.
- Remaining QA: open all four pages in a real browser and test at 360, 390, 768, 1024, and 1366px; verify menu open/close, search, theme, category filters, article controls, and internal links. Browser visual QA has not yet been performed in this environment.
- No production integration is authorized by this phase.

## Article Mockup P0 parity update
- Added all five reaction choices (Love, Like, Care, Wow, Sad) with one active selection at a time. Counts are illustrative and reset on reload.
- Added Facebook, WhatsApp, Telegram, email and copy-link share targets using the current preview URL.
- Added sample view count with an explicit sample-data label; it is not a live analytics count.
- Added print masthead/footer and print-specific layout rules.
- Added font-size increase/decrease/reset controls.
- Added approved sample comments, an author-reply example, reply forms, and pending-moderation feedback for new comments/replies. Email is never displayed in the sample thread.
- All Article interactions remain browser-local demonstration only. No form submission, reaction, count, or comment is sent to Supabase or any production endpoint.
- Browser visual QA and live-route/share-preview verification remain outstanding.

## Homepage P0 parity update
- Added an accessible latest-updates ticker with pause/resume control and reduced-motion handling.
- Added labelled, non-clickable sample placeholders for top banner, in-content/sidebar, middle banner and bottom banner ad placements.
- Added a dedicated book-ad promotion area with an email contact link; no advertiser or book is fabricated.
- Replaced the homepage quick e-paper placeholder with the actual preview e-paper route and linked footer About, Contact, Privacy and category links to available page paths.
- Social footer links point to official service homepages only; replace with Sahitya Batayan's verified social profile URLs when supplied.
- All ad placements are illustrative only. No ad inventory, impression tracking, paid placement or live advertiser content is connected.
- Browser visual QA remains outstanding.

## Writer Corner + Free Approval UI
- Added `writer-corner-mockup.html` and `writer-corner-mockup.css` as an isolated preview-only author portal.
- Includes login and registration views, sample dashboard, writing statistics, article submission form, article status list, editorial note, and profile preview.
- Free Approval panel shows the five eligible editor-approved/published writings threshold, Admin grant requirement, active/suspended concept in policy copy, and one-writing-per-day limit.
- Local demo toggle shows the Free Approval active/inactive presentation only; it is not an Admin control and does not change any real profile or article status.
- All forms are local-only; no auth, email, file upload, Supabase, database or production endpoint is connected. Sample counters and articles are illustrative.
- Homepage writer entry links now point to the Writer Corner preview page.
- Browser visual QA, keyboard flow and responsive checks remain outstanding.

## E-paper and Notices preview pages
- Added `epaper-mockup.html`: sample latest-issue reader, issue navigation, online-reader/PDF action states, fullscreen preview, and year/month/title archive filtering.
- Added `notices-mockup.html`: sample notice cards, important/general filters, text search, expandable detail blocks, publication metadata, and editorial contact.
- Added `publication-pages.css` for shared page styling and responsive layouts.
- Homepage E-paper and Notices links now open the matching preview pages.
- Both pages use `noindex,nofollow`, shared preview controls and a visible Preview Mode warning. The sample data, download controls and reader are not connected to Supabase or real files.
- Preserve existing production `epaper.html`, `notices.html`, PDF.js/file proxy behavior, issue records, active-date rules, notice priority, attachments and storage paths during any later integration.
- Manual browser visual, accessibility and mobile testing remains outstanding.


## Search, Category ও Author Profile P0 update — ২৩ ডিসেম্বর ২০২৬
- Added `search-results-mockup.html` as a dedicated, query-string-driven preview results page. Header search on preview pages now navigates to this page instead of hiding/filtering only the current page's DOM.
- Search results preview covers sample title, body/topic, category and author text, result count, no-results state, and article/author links. The dataset is illustrative and is not a complete global index of live published articles.
- Expanded `category-mockup.html` into a reusable sample template for Poetry, Story, Essay, Feature, Language & Grammar, Culture & Heritage, and Books & Publishing. Category selection is reflected in the query string; sample cards link to the article preview and author profile. Added working new/old/title sorting and empty state.
- Added a stable sample author identifier (`?author=sample-writer`) to `author-profile-mockup.html`, sample bio/stat fields, article list, category filters, and links from article/category/search/homepage cards to the author profile.
- Unified the primary navigation across Homepage, Article, Category, Author Profile, E-paper, Notices and Writer Corner preview pages. Removed stale `../epaper.html` and homepage hash destinations from these shared navigation areas.
- All changes are preview-only. No Supabase, production search, real author identity, or live article route has been implemented. Every page remains `noindex,nofollow`.
- Source-level verification performed after edits: navigation destination checks, noindex checks, link-presence checks and JavaScript syntax checks. Real browser visual QA, keyboard testing and responsive testing remain outstanding.


## Phase 3 — Homepage design and content hierarchy — ২৪ ডিসেম্বর ২০২৬
- Refined the lead editorial story with a clear article-preview action and improved the hierarchy of featured, latest, editor-selected, poetry, story, book and e-paper sections.
- Made editorial selection, poetry, story and book cards navigable to the relevant article/category preview routes; added a homepage mission panel using the platform's established “সুপ্ত প্রতিভা বিকশিত হোক” purpose.
- Kept the exact five preview ad placement keys: `top`, `side`, `portrait`, `book`, `bottom`. Rendering remains driven only by the local `window.SB_PREVIEW_ADS` demo array; no Supabase or production ad inventory is read.
- Replaced homepage footer links that pointed outside the preview folder with a local About anchor or editorial email contact. No unavailable privacy/about production page is presented as part of this mockup.
- Improved mobile stacking, card link focus states, dark-mode surfaces and ad-slot behavior. Kept homepage content inside the semantic main landmark.
- Source-level QA: all nine preview HTML pages contain `noindex,nofollow`; no duplicate IDs were found; homepage has no `#` or parent-directory links; homepage ad keys match the five approved placements. The category data file was not modified.
- Browser rendering, actual touch/keyboard navigation and viewport-by-viewport visual QA have **not** been performed. The sample article, author, publication and ad data remain illustrative; this phase does not connect live services.


## Phase 4 — Article ও Category অভিজ্ঞতা — ২৪ ডিসেম্বর ২০২৬
- **Article reading:** breadcrumb navigation-কে লিংকসহ সাজানো হয়েছে; প্রচ্ছদচিত্রের নমুনা ও caption, অনুচ্ছেদভিত্তিক পাঠ বিন্যাস এবং স্পষ্ট sample editorial note যোগ হয়েছে। প্রকৃত লেখার সম্পূর্ণ পাঠ বসানোর জায়গা আলাদা করে চিহ্নিত।
- **Author & related reading:** লেখকের সব লেখা লিংক sample author identifier-সহ দেওয়া হয়েছে; পাশের আরও-পড়ুন তালিকার প্রতিটি নমুনা শিরোনাম article preview-তে যায়।
- **Topic navigation:** লেখার বিষয়/ট্যাগ এখন category preview-তে নিয়ে যায়; খালি `href="#"` share destinations সরিয়ে script-ready বাস্তব share service base URLs রাখা হয়েছে। Share script বর্তমান preview URL/title যোগ করে।
- **Reader tools:** বিদ্যমান local-only reactions, font-size controls, copy-link, print action বজায় রেখে print stylesheet যোগ হয়েছে; print-এ header, share/reaction controls, comments ও sidebar বাদ দিয়ে মূল লেখা দেখানোর নিয়ম।
- **Comments:** নাম/ইমেইল/মন্তব্য ফর্ম, approval notice, reply demo এবং email privacy notice অক্ষুণ্ণ। সব জমা কেবল browser-local pending state; কোনো সার্ভারে যায় না।
- **Category discovery:** ৯ বিভাগ ও ১০৭ উপবিভাগের বিদ্যমান taxonomy অপরিবর্তিত রেখে বাংলা search, clear/reset control, match count, no-result message এবং নির্বাচিত বিভাগের sample article cards যোগ হয়েছে। বিভাগ-নামের search-এ ওই বিভাগের সব উপবিভাগ দৃশ্যমান হয়।
- **Responsive/accessibility:** category search ও article controls-এর focus-visible state, mobile stacking এবং dark-mode surfaces রাখা হয়েছে।
- **Source checks:** Article ও Category-তে noindex,nofollow আছে; Article-এ duplicate ID বা `href="#"` নেই; category JS এবং shared/homepage/admin JS-এর syntax parse সফল; category taxonomy JSON যাচাই করে ৯/১০৭ নিশ্চিত করা হয়েছে।
- **Not done / limits:** browser-based visual QA, actual print dialog, mobile touch, keyboard traversal এবং external share handoff বাস্তবে চালানো হয়নি। Sample title, author, article text, counts and category cards are not live data. No Supabase/API/auth/production route has been connected.


## Phase 5 — Writer Corner ও Free Approval — ২৪ ডিসেম্বর ২০২৬
- Writer dashboard-এর নমুনা পরিসংখ্যান এখন ১০টি মোট জমা ও ৫টি প্রকাশিত লেখা দেখায়; Free Approval-এর ৫/৫ যোগ্যতার অগ্রগতির সঙ্গে সংখ্যাগুলো সামঞ্জস্যপূর্ণ।
- Free Approval চালু করার কোনো লেখক-পক্ষের toggle নেই। যোগ্যতা পূরণের পর লেখক কেবল Admin approval panel-এর preview link দেখতে পান।
- Admin preview panel থেকে অনুমোদন/স্থগিতের local sessionStorage demo state নিয়ন্ত্রণ করা যায়; writer preview একই browser session-এ সেই state পড়ে এবং দৈনিক সর্বোচ্চ একটি স্বপ্রকাশিত লেখার demo guard দেখায়।
- Admin panel-এ `#panel-freeapproval` deep link এখন Free Approval tab খুলে সংশ্লিষ্ট panel-এ scroll করে।
- Author Profile breadcrumb semantic navigation (`nav`) হিসেবে চিহ্নিত; public author profile link writer dashboard-এ রয়েছে।
- Writer Corner submission form-এর field set অপরিবর্তিত: title, category, cover, excerpt, content।
- Source validation: Admin JS syntax parse সফল; Free Approval tab/panel/action selectors, writer-to-admin link, author profile link, noindex এবং semantic breadcrumb যাচাই করা হয়েছে। Browser QA, multi-tab/session behaviour ও real database enforcement পরীক্ষা করা হয়নি। সব state কেবল preview-local; production/Supabase-এ কোনো পরিবর্তন নেই।


## Phase 6 — Admin Panel-এর ১০টি অসম্পূর্ণ অংশ — ২৪ ডিসেম্বর ২০২৬
- Admin preview-এর ১০টি placeholder workspace সরিয়ে মূল Admin-এর ১১টি ট্যাবের সঙ্গে মিল রেখে পূর্ণ local-demo workspace যোগ করা হয়েছে: অনুমোদন অপেক্ষমাণ, নতুন লেখা, সব লেখা, নোটিশ, বিজ্ঞাপন, ই-পেপার, ক্লাসিক কর্নার/বই, মন্তব্য, লেখক ব্যবস্থাপনা, Free Approval, সম্পাদক ব্যবস্থাপনা।
- লেখা: নমুনা queue, publish/revision/reject, create/edit, status filter, archive/delete। SEO Title ও SEO Description Admin form-এ রাখা হয়েছে; Writer submission form-এর field set বদলায়নি।
- নোটিশ/বিজ্ঞাপন: create/edit/toggle/delete demo; date/priority/link/image metadata; বিজ্ঞাপনের পাঁচটি অনুমোদিত placement অপরিবর্তিত—top, side, portrait, bottom, book।
- ই-পেপার: title/issue/subtitle/date/description, HTML/PDF/cover file selection ও publish state-এর metadata demo। ফাইল প্রকৃত Storage-এ upload হয় না; designer/Wikisource live fetch সংযুক্ত নয়।
- ক্লাসিক কর্নার ও বই: Wikisource URL validation, source/verification fields, author death year, first publication year, posthumous flag এবং মূল Admin-এর আনুমানিক ৬০ বছরের copyright guard অনুসারে validation। বইয়ের ক্ষেত্রে পড়ার/EPUB/কেনার অন্তত একটি লিংক প্রয়োজন; free PDF/EPUB publish করলে verification ও copyright guard প্রযোজ্য। আইনি নিশ্চয়তা নয়।
- মন্তব্য: pending/approved/rejected filter, approve/reject/reply demo; কোনো email field বা email display নেই। লেখক ব্যবস্থাপনা read-only search/detail; সম্পাদক ব্যবস্থাপনায় sample-user lookup, permission selection, add/remove; Delete permission কোনো editor-কে দেওয়া হয় না।
- সব পরিবর্তন শুধু sessionStorage-এ; কোনো Supabase, auth, live upload, API বা production action নেই। Admin-only তিনটি ট্যাবের marker অক্ষুণ্ণ।
- Source QA পুনরায়: JS syntax parse PASS; ১১/১১ tab-panel mapping; ০ placeholder; ০ duplicate ID; noindex,nofollow; demo JS-এ Supabase/API/fetch call নেই; ad placements, SEO fields, book copyright metadata যাচাই করা হয়েছে। ওই পর্যায়ের compare snapshot-এ ২২টি preview file পরিবর্তিত ছিল; production admin.html blob SHA অপরিবর্তিত।
- **বাকি QA:** real browser rendering, mobile viewport/touch, keyboard/screen-reader, print এবং end-to-end browser interactions বাস্তবে চালানো হয়নি। তাই code/static checks সফল হলেও Phase 6-কে পূর্ণ Browser QA Passed বলা যাবে না।

- Admin image fields: article cover, notice image, advertisement image and book cover now accept direct local image selection as well as the existing URL option; e-paper cover selection has an in-browser preview. Selected image names and local previews are UI-only. No binary file is uploaded to Supabase/Storage or persisted as a real asset.
- Admin category selects load the canonical `category-data.js` taxonomy: 9 primary groups and 107 subcategory entries. The article and book category selectors use the same exact group/item labels and values; no taxonomy edits were made.
- Browser recheck required after hard refresh: verify category option counts, image selection previews, form reset/edit behavior, and all 11 tab interactions. Static/source checks do not replace this browser QA.


## Final handoff status — ২৮ ডিসেম্বর ২০২৬

### Scope and protection
- এই কাজের অনুমোদিত scope কেবল `redesign/homepage-mockup` branch-এর `preview/` directory।
- `main`, Production, SEO PR #3 / `seo/implementation-2026-12`, Supabase/Database, DNS, Hosting এবং Cloudflare Worker এই কাজের বাইরে; এগুলো পরিবর্তন করা হয়নি।
- Mockup-এর প্রতিটি পৃষ্ঠা `noindex,nofollow` থাকবে। কোনো preview data-কে live content বা live admin action হিসেবে দেখানো যাবে না।

### Source-level QA checklist
- [x] নয়টি preview page-এর পৃথক HTML entry point আছে।
- [x] Official logo asset path: `assets/sahityabatayan-logo.webp`।
- [x] Admin workspace: ১১টি tab/panel mapping; sample-only actions।
- [x] Canonical taxonomy: ৯টি প্রধান বিভাগ / ১০৭টি উপবিভাগ; taxonomy source অপরিবর্তিত।
- [x] Article preview: sample reactions, share, print, font-size এবং moderation-pending comment/reply UI।
- [x] Writer Corner / Free Approval, E-paper, Notices, Search, Category এবং Author Profile preview routes।
- [x] Preview-only forms/data; live Supabase/API/Storage operation নয়।
- [x] Preview pages-এ `noindex,nofollow` নির্দেশনা।

### Browser QA — এখনও অসম্পূর্ণ
নিচের পরীক্ষাগুলো বাস্তব browser-এ চালানো ও visually inspect করা ছাড়া PASS ঘোষণা করা যাবে না:
- [ ] 360, 390, 768, 1024 ও 1366 CSS-pixel viewport-এ প্রতিটি page-এর visual layout/overflow।
- [ ] Touch navigation, drawer open/close, search, theme toggle এবং keyboard focus order।
- [ ] Admin-এর ১১টি tab, form validation, create/edit/reset, image preview এবং sessionStorage behavior।
- [ ] Article reactions, share handoff, print dialog/output এবং comment/reply demo।
- [ ] Category/search filters, Writer Corner links, E-paper archive/reader controls এবং Notice filters/details।
- [ ] Screen-reader/keyboard accessibility এবং multi-tab/session behavior।

**সতর্কতা:** এই repository connector-এর মাধ্যমে source inspection ও Git commit করা যায়, কিন্তু এই কাজের পরিবেশে branch preview-কে বাস্তব browser-এ render করে viewport screenshot, touch interaction, print dialog বা screen-reader test চালানোর browser-control সুবিধা নেই। তাই source-level QA-কে PASS বলা যায়; real-browser QA-কে PASS বলা যাবে না। Mockup-কে পূর্ণ QA-passed বা Production-ready হিসেবে চিহ্নিত করা হয়নি। Browser QA সম্পন্ন না হওয়া পর্যন্ত এটি preview/design-complete candidate হিসেবেই থাকবে।


### Branch history note
বর্তমান `main...redesign/homepage-mockup` compare-এ preview-এর বাইরের কিছু root-page পরিবর্তনও দেখা যায়; সেগুলো আগের অনুমোদিত LinkedIn link/icon কাজের branch history। এই mockup-completion কাজের দুইটি commit কেবল `preview/README-TESTING.md` এবং `preview/homepage-mockup.html`-এ হয়েছে। এই কাজের অংশ হিসেবে root page, `main` বা Production-এ কোনো পরিবর্তন করা হয়নি।
