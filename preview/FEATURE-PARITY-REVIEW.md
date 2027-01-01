# সাহিত্য বাতায়ন — Feature Parity Review

সর্বশেষ হালনাগাদ: ১ জানুয়ারি ২০২৭  
পরিধি: `redesign/homepage-mockup` শাখার Preview UI, পূর্ববর্তী Phase 4–6 বাস্তবায়ন-নোট এবং উপলভ্য source-level verification।  
উদ্দেশ্য: মকআপকে মূল সাইটে নেওয়ার আগে কোন UI প্রস্তুত, কোনটির backend integration বাকি, আর কোনটির QA বাকি—তা আলাদা করে চিহ্নিত করা।  
নিরাপত্তা-সীমা: এই নথি হালনাগাদ ছাড়া কোনো production file, `main` branch, Supabase/Database, Storage, Cloudflare Worker, DNS, Hosting বা Search Console পরিবর্তন করা হয়নি। মকআপের নকশা/লেআউট/ফিচারও পরিবর্তন করা হয়নি।

## ১. বর্তমান সারসংক্ষেপ

Phase 4–6-এ Article, Category, Author Profile, Search, Writer Corner, Free Approval, E-paper, Notices এবং Admin-এর জন্য উল্লেখযোগ্য Preview UI তৈরি হয়েছে। তাই প্রাথমিক Feature Parity তালিকার “অনুপস্থিত/অসম্পূর্ণ” চিহ্নগুলোকে বর্তমান অবস্থা হিসেবে ব্যবহার করা যাবে না। নিচের মূল্যায়নটি পরবর্তী Phase-গুলোর implementation note ও source-level checks মিলিয়ে হালনাগাদ করা হয়েছে।

**গুরুত্বপূর্ণ পার্থক্য:** Preview UI-তে কোনো control বা screen থাকা মানেই সেটি live data, authentication, database enforcement বা production service-এর সঙ্গে কাজ করছে—এমন নয়।

## ২. তিন-অবস্থার Feature Parity তালিকা

### A. Preview UI Implemented — মকআপে UI/ডেমো আছে

| ফিচার | বর্তমান যাচাইকৃত UI | সীমা/নোট |
|---|---|---|
| Homepage sections | Hero/featured, recent, editor picks, poetry, story, category, publication blocks | কনটেন্ট নমুনা; live dynamic data নয় |
| Header/navigation | Shared menu, search entry, theme controls ও preview page navigation | Preview behaviour; production route integration আলাদা |
| Homepage ticker | Latest-updates ticker, pause/resume, reduced-motion support | Sample/local content |
| Homepage ad placements | top, side/in-content, portrait, bottom ও book placement placeholder | বিজ্ঞাপন inventory, date filtering, tracking বা live advertiser নেই |
| Article reading | Breadcrumb, cover treatment, reading flow, topic/related links, author link | Sample article; পূর্ণ live article body/data নয় |
| Article engagement | পাঁচ reaction: Love, Like, Care, Wow, Sad; sample-labelled view count | Local demo; live reaction/view count নয় |
| Article comments | Comment form, approved sample comment, author reply, reply form, pending-moderation feedback | Local-only; বাস্তব moderation নয় |
| Article sharing | Facebook, WhatsApp, Telegram, Email, Copy link | Browser handoff/production canonical URL এখনো QA বাকি |
| Article reader tools | Font-size controls/reset, print layout, print masthead/footer | Browser print dialog বাস্তবে QA হয়নি |
| Category | ৯টি প্রধান বিভাগ/১০৭টি উপবিভাগের taxonomy, Bengali search, clear/reset, count, empty state, sample cards, sorting | Pagination/loading ও live data আলাদা যাচাই/সংযোগ বাকি |
| Author Profile | Sample identity, bio, stats, article list, category filter, navigation | বাস্তব লেখক/লেখার তথ্য নয় |
| Search Results | Query-driven results page, sample title/body/topic/category/author matching, count ও empty state | সম্পূর্ণ global live search নয় |
| Writer Corner | Login/registration views, dashboard, submission form, history/status, editorial note, profile preview | সবই local demo |
| Free Approval | ৫/৫ progress, Admin grant/suspend preview, daily one-submission demo guard | SessionStorage demo; backend rule নয় |
| E-paper | Reader shell, previous/next, online/PDF/fullscreen demo controls, archive search/filter | Sample issue; real PDF/Storage নয় |
| Notices | Priority/filter, search, detail expansion, contact ও attachment-style UI | Sample notice; real attachment নয় |
| Admin | ১১টি tab/panel; article queue/edit/status/archive/delete demo; notices, ads, e-paper, books/classics, comments, writers, Free Approval, editors workspaces | Local sessionStorage demo; live Admin action নয় |
| Admin image fields | Local file selection ও browser preview; URL alternative | File upload/persistent Storage asset নয় |
| Admin taxonomy | Article/book selectors-এ canonical ৯/১০৭ taxonomy | Source-level integration; browser reload QA বাকি |

### B. Backend Integration Pending — UI আছে বা specification আছে, কিন্তু live service সংযোগ বাকি

| ফিচার | কী সংযোগ/বাস্তবায়ন বাকি |
|---|---|
| Homepage content | Supabase/live source থেকে sections, latest/editor picks/category content আনা |
| Navigation/search | Production route mapping এবং সব প্রকাশিত লেখা নিয়ে global search/index |
| Ticker | Live latest updates data source |
| Advertisements | Live ad records, active-date filtering, placement rendering, sponsored disclosure ও প্রয়োজনীয় tracking |
| Article | Live article data, canonical URL, dynamic metadata/JSON-LD ও share-preview handoff |
| Reactions/views | Database-backed reaction ও view-count behaviour |
| Comments | Real submission, pending/approved/rejected moderation, threaded replies ও privacy rules |
| Related articles | Live category/related fallback logic |
| Category | Live category listing, counts, pagination/loading এবং production routes |
| Author Profile | Real author identity, biography, statistics, authored articles ও stable route/data contract |
| Writer Corner | Existing registration/email verification/login/session, submission, draft/status ও editorial-note workflow-এর সঙ্গে UI সংযোগ |
| Free Approval | Admin approval, eligibility count ও দৈনিক সীমার database/RPC enforcement |
| E-paper | Real issue records, HTML/PDF reader/download, file proxy/Storage, archive filters |
| Notices | Live notice records, active-date/priority logic, image ও attachment storage |
| Admin | Real authentication, role/permission checks, RLS-protected CRUD, moderation and audit-safe actions |
| Admin uploads | Supabase Storage upload, validation, persistence and secure file paths |
| Footer/social | Verified official social destinations এবং production route validation |

### C. Browser QA Pending — বাস্তব ব্রাউজারে যাচাই বাকি

| পরীক্ষার ক্ষেত্র | প্রয়োজনীয় যাচাই |
|---|---|
| Responsive layout | 360, 390, 768, 1024 ও 1366 CSS-pixel viewport-এ overflow, spacing ও layout |
| Navigation | Drawer open/close, internal links, search submit, theme toggle |
| Article | Reactions, share handoff, font controls, print dialog/output, comments/replies demo |
| Category/Search | Search, sorting, clear/reset, empty state, pagination থাকলে সেটি |
| Writer/Admin | Forms, validation, tab switching, deep links, sessionStorage state, image preview |
| E-paper/Notices | Archive filters, previous/next, fullscreen, PDF action state, notice search/detail |
| Accessibility | Keyboard traversal, visible focus, semantic structure ও screen-reader review |
| Release safety | Broken links/assets, noindex/nofollow, production route map ও preview/live separation |

**পরীক্ষার সততা:** Source-level checks সফল হওয়া browser QA পাস হওয়ার সমান নয়। বাস্তব browser rendering, touch, print dialog ও screen-reader পরীক্ষা না হওয়া পর্যন্ত Browser QA status Pending থাকবে।

## ৩. অপরিবর্তনীয় production workflow ও নীতিমালা

1. Writer submission-এর বিদ্যমান registration, email verification, login, draft/status tracking ও editorial note workflow অক্ষুণ্ণ থাকবে।
2. Free Approval: পাঁচটি যোগ্য সম্পাদক-অনুমোদিত/প্রকাশিত লেখা পূর্ণ হলে Admin অনুমোদন দিতে পারেন; সক্রিয় হলে দৈনিক সর্বোচ্চ একটি লেখা স্বপ্রকাশের নিয়ম থাকবে। Database enforcement-ই চূড়ান্ত।
3. Comments: নাম, ইমেইল ও মন্তব্য জমা; অনুমোদনের আগে public display নয়; reply/thread ও moderator status বজায় থাকবে। Public thread-এ email প্রকাশ নয়।
4. Engagement: Love, Like, Care, Wow, Sad এবং view count থাকবে। Preview sample count-কে live count বলা যাবে না।
5. E-paper: HTML/PDF reader ও download, archive filters, previous/next, fullscreen এবং বিদ্যমান file-proxy/storage behaviour অক্ষুণ্ণ থাকবে।
6. Notices: active date window, priority, image ও attachment behaviour বজায় থাকবে।
7. Security: role permissions, RLS, moderation এবং Chief Admin-only delete নীতিতে অনুমোদন ছাড়া পরিবর্তন নয়।
8. বিজ্ঞাপনের placement key অপরিবর্তিত: `top`, `side`, `portrait`, `bottom`, `book`।
9. বিদ্যমান article URL, SEO fields, share URL strategy, Cloudflare Worker behaviour ও internal links ভাঙা যাবে না। `writer.html`-এর SEO fields অপরিবর্তিত থাকবে।

## ৪. আজকের চূড়ান্তকরণ: একে একে কাজের ক্রম

প্রতিটি ধাপ আলাদাভাবে যাচাই করে তারপর পরের ধাপে যাওয়া হবে। কোনো ধাপে design/layout পরিবর্তন স্বয়ংক্রিয়ভাবে করা হবে না।

1. **Phase A — Preview UI inventory:** নয়টি preview page, সব প্রধান control, route/link এবং parity status-এর source-level পুনরায় মিল।
2. **Phase B — Category/Search/Author:** sorting, pagination, loading state, search scope ও author data contract-এর প্রকৃত অবস্থা আলাদা করে যাচাই।
3. **Phase C — Article/Homepage:** engagement, comments, share, print, ticker, ad placements ও quick links যাচাই।
4. **Phase D — Writer/Free Approval:** existing live workflow-এর সঙ্গে field-by-field ও rule-by-rule parity যাচাই।
5. **Phase E — E-paper/Notices/Admin:** live features, file/storage behaviour, permissions ও Admin workflows-এর parity যাচাই।
6. **Phase F — Browser QA:** বাস্তব browser access পাওয়া গেলে নির্ধারিত viewport ও interaction test; না পাওয়া গেলে স্পষ্টভাবে Blocked/Pending হিসেবে নথিভুক্ত।
7. **Phase G — Production migration readiness:** route map, data mapping, SEO/share, security, rollback plan ও deployment checklist। এটি আলাদা অনুমোদন ছাড়া শুরু হবে না।

প্রতিটি কাজের ফল হবে: **Verified / Pending / Blocked / Not Applicable**। যেটি বর্তমান পরিবেশে সম্ভব নয়, সেটি বাদ দেওয়া হবে না; কারণ ও প্রয়োজনীয় access/tool উল্লেখ করে Pending বা Blocked রাখা হবে।

## ৫. Scope ও সীমাবদ্ধতা

- এই review কেবল mockup branch-এর preview ও উপলভ্য source-level evidence নিয়ে।
- Preview forms/actions-এর local/sessionStorage state-কে live backend capability হিসেবে গণ্য করা হয়নি।
- Real Supabase schema/RPC/RLS, production user states, actual uploads, real email verification এবং live browser behaviour এই নথি থেকে PASS ঘোষণা করা যাবে না।
- Browser-control সুবিধা না থাকলে viewport screenshot, touch, print dialog বা screen-reader test সম্পন্ন হয়েছে বলে দাবি করা যাবে না।
- Production, `main`, Supabase, Storage, Cloudflare Worker, DNS, Hosting ও Search Console পরিবর্তন এই review-এর অংশ নয়।

## ৬. Release gate — মূল সাইটে নেওয়ার আগে

Mockup-এর design freeze অক্ষুণ্ণ রেখে নিচের সব বিষয় যাচাই করতে হবে:
- [ ] Feature parity status প্রতিটি পৃষ্ঠায় Verified/Pending/Blocked হিসেবে চিহ্নিত।
- [ ] Live backend integration plan ও data mapping প্রস্তুত।
- [ ] Writer, comments, Free Approval, Admin permissions ও Chief Admin-only delete policy যাচাইকৃত।
- [ ] E-paper, notices, ad placements ও uploads-এর storage/path behaviour যাচাইকৃত।
- [ ] SEO, canonical, Open Graph, JSON-LD, sitemap, robots ও share preview যাচাইকৃত।
- [ ] Responsive/browser/accessibility QA সম্পন্ন অথবা স্পষ্ট blocker নথিভুক্ত।
- [ ] Rollback ও production deployment plan প্রস্তুত।
- [ ] Production-এ নেওয়ার আগে পৃথক ও স্পষ্ট অনুমোদন পাওয়া।

---

## Historical implementation log

নিচের নোটগুলো পূর্ববর্তী Phase-গুলোর কাজের ইতিহাস। এগুলো বর্তমান status table-এর বিকল্প নয়; কোনো পুরোনো “অসম্পূর্ণ” মন্তব্য বর্তমান অবস্থা বোঝাতে ব্যবহার করা যাবে না।

## Article Mockup P0 implementation update — ২৩ ডিসেম্বর ২০২৬
Article preview source now includes all five reaction choices, one-at-a-time local selection, five share targets, copy-link, sample-labelled view count, print masthead/footer, font-size reset, approved sample comment and author-reply display, reply submission UI, and pending-moderation feedback. These are mockup-only and do not persist or call Supabase. Status: **preview UI implemented; browser QA and live integration not done**.

## Homepage P0 implementation update — ২৩ ডিসেম্বর ২০২৬
Homepage preview now includes a latest-updates ticker with pause/resume and reduced-motion support; labelled placeholders for top, in-content/sidebar, middle and bottom ad placements; a separate book-ad promotion block; and working internal/contact links for quick navigation and footer destinations. All ads are placeholders, no ad service/analytics connected. Social links currently point to platform homepages, not the publication's verified profiles. Browser visual QA remains outstanding.

## Writer Corner / Free Approval UI implementation update — ২৩ ডিসেম্বর ২০২৬
Added a dedicated Writer Corner preview page with login/registration, sample author dashboard, submission form, article history/statuses, editorial note, author profile preview, five-writing progress indicator, explicit Admin-grant requirement, and one-submission-per-day Free Approval rule. Homepage writer links now route to this preview. All controls are local demo only; no live authentication, database, email verification, file upload or Admin action. Browser visual QA remains outstanding.

## E-paper and Notices preview implementation update — ২৩ ডিসেম্বর ২০২৬
Added dedicated E-paper and Notices mockup pages and shared stylesheet. E-paper preview includes issue reader shell, previous/next navigation, online/PDF/fullscreen demo actions and searchable/filterable archive. Notices preview includes priority categories, search, expandable detail and editorial contact. Homepage E-paper and Notices entry points route to these previews. All content/actions are sample-only. No production files, database, storage, file proxy or live services changed. Browser visual QA remains outstanding.


## Search, Category ও Author Profile P0 implementation update — ২৩ ডিসেম্বর ২০২৬
- **Search:** dedicated search-results preview added; header search now opens a query-based results page. It demonstrates title/body/topic/category/author matching, result count and empty state. The search index is sample-only and is not a global production index.
- **Category:** reusable category template now supports Poetry, Story, Essay, Feature, Language & Grammar, Culture & Heritage, and Books & Publishing with query-string selection, sample counts, sorting, empty state, and linked article/author destinations.
- **Author Profile:** stable sample profile key `?author=sample-writer`, profile identity/bio/stat fields, authored article list, category filters and article links added. Article, homepage, category and search samples link to the profile.
- **Navigation:** primary navigation destinations unified across the seven preview page families; stale production-relative E-paper and homepage hash links removed from those navs.
- **Scope:** preview-only. Production does not currently gain a new author route, global search API, or database integration from this work. No live site, Supabase, storage, Cloudflare Worker or Search Console changes were made.
- **Verification status:** source-level structural/link/noindex checks and JavaScript syntax checks are being run; real-browser visual QA remains outstanding.


## Phase 4 — Article and Category experience update — ২৪ December 2026
- Article preview now has linked breadcrumbs, a labelled sample cover treatment, paragraph reading flow, a clear placeholder note for the actual article body, navigable topic links, related-article links and the canonical sample author-profile URL.
- Article interactions retained: sample reactions, dynamic font size, copy link, social share URL generation, print, comment and reply forms. Added print-only presentation rules that focus the printed page on article content and hide interactive preview controls.
- Comment submission and replies remain local-only and display moderation-pending feedback. Email addresses are not rendered in the public sample thread.
- Category preview now offers Bengali search across the existing 9 groups / 107 subcategories, clear/reset, result counts, empty state, selected category context and illustrative category article cards. A group-title match exposes all subcategories within that group.
- Existing category-data.js was not changed. Alias mappings and taxonomy remain canonical.
- Browser visual QA, physical/mobile device testing, print-dialog verification and external share handoff remain outstanding. No live data, production route, Supabase, Worker or deployment changes.


## Phase 5 — Writer Corner / Free Approval parity refinement — ২৪ ডিসেম্বর ২০২৬
- Writer dashboard sample counters aligned: ১০টি মোট জমা, ৫টি প্রকাশিত; Free Approval progress is ৫/৫. This is illustrative data, not a real author record.
- Author-side activation control removed; only the Admin preview panel exposes grant/suspend demo actions. Writer Corner links to `admin-mockup.html#panel-freeapproval`.
- Admin deep-link handling opens the Free Approval tab and scrolls to its panel. Grant/suspend state is shared only through browser `sessionStorage`, and the writer preview demonstrates the one-per-day limit locally.
- Author profile breadcrumb uses a semantic `nav`; writer profile links to the canonical sample author profile.
- Submission form fields remain unchanged. No additional SEO fields or other inputs were introduced.
- Source-level JS syntax and key selector/link checks passed. Browser, multi-tab and real moderation/database tests remain outstanding. No production, Supabase, Cloudflare, hosting or DNS changes.


## Phase 6 — Admin panel completion (2026-12-24)

- Replaced the 10 placeholder workspaces with functional, local-only demo interfaces; all 11 existing tabs and Admin-only tab markers are retained.
- Added sample queue review actions (publish, request revision, reject), article create/edit/status/archive/delete and search/filter.
- Added notice, ad and e-paper metadata forms with edit/toggle/delete demo controls; ad placements remain exactly `top`, `side`, `portrait`, `bottom`, `book`.
- Added Classics/Wikisource and Book Drop forms, source/verification requirements and a 60-year copyright guard matching the production admin's approximate rule (posthumous first-publication year + 60). The UI explicitly warns this is not legal advice.
- Added comment moderation/reply, writer search/detail (read-only), and editor search/add/remove with selectable permissions; no Delete permission is offered.
- All demo data is sessionStorage-only. No Supabase calls, live uploads, production actions or main-site edits are made. E-paper file upload and live Wikisource retrieval remain explicitly nonfunctional in this mockup.
- Static validation: 11/11 tabs and panels, no remaining placeholder blocks, no duplicate IDs, `noindex,nofollow`, JS syntax validation passed. Real-browser/mobile/keyboard/print QA remains pending.


## Phase 6 follow-up — image selection and full taxonomy

- Article, notice, advertisement and book cover fields now offer local image file selection with browser preview while retaining the URL alternative. E-paper cover selection also displays a local preview.
- Local image selection is demonstration-only: it shows the selected file name and browser preview; it does not upload binary data to Storage or create a persistent asset.
- Admin article and book category selectors load the canonical taxonomy from `category-data.js`: 9 main groups and 107 subcategory items. Labels and stored values are taken directly from the existing canonical data; no category was renamed or removed.
- Requires real-browser verification after reload; do not mark Phase 6 browser QA passed until the user verifies these controls.
