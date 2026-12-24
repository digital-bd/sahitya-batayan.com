# সাহিত্য বাতায়ন — Feature Parity Review
তারিখ: ২৩ ডিসেম্বর ২০২৬
পরিধি: কেবল `redesign/homepage-mockup` শাখার চারটি Preview Mockup বনাম `main` শাখার বিদ্যমান পাবলিক পেজের কোড-পাঠভিত্তিক তুলনা।
সীমা: এটি source inspection; বাস্তব ব্রাউজার, Supabase, admin panel বা live data দিয়ে end-to-end পরীক্ষা নয়। কোনো production file, database, hosting, DNS বা Search Console পরিবর্তন করা হয়নি।

## ১. সারসংক্ষেপ

চারটি নতুন মকআপে মূল কনটেন্টের কাঠামো এবং shared header/footer-এর ভিত্তি আছে। Article, Category ও Author Profile পেজে কিছু স্থানীয় UI interaction যোগ হয়েছে। তবে বর্তমান মকআপগুলো এখনো live site-এর feature-complete বিকল্প নয়। বিশেষ করে লেখার engagement/comment workflow, global search, writer workflow, e-paper, notices, ad placements, ticker এবং SEO/share-preview আচরণ পূর্ণভাবে প্রতিফলিত হয়নি।

**সিদ্ধান্ত:** নতুন ডিজাইনকে production-এ নেওয়ার আগে নিচের Must-have parity gap পূরণ এবং browser QA দরকার। এই রিপোর্টে কোনো gap-কে live implementation হিসেবে দাবি করা হয়নি।

## ২. পেজভিত্তিক তুলনা

| পেজ/অংশ | লাইভ সাইটে যাচাইকৃত সুবিধা | বর্তমান মকআপ | অবস্থা / করণীয় |
|---|---|---|---|
| Homepage | Hero/featured, recent, editor picks, poems, stories, category sections, all publications | Hero, recent, picks, poems, stories, category blocks, publication list | আংশিক; dynamic content ও সব section-এর data behaviour এখনো নেই |
| Homepage navigation | Drawer, dynamic category groups, quick links, search, theme | Shared menu/search/theme controls | আংশিক; menu ও theme preview-only, search শুধু বর্তমান mockup-এর কনটেন্টে |
| Homepage ticker | Site.js-এ scrolling/ticker renderer আছে | আলাদা ticker module/strip parity নিশ্চিত নয় | অনুপস্থিত/যাচাই বাকি |
| Homepage ads | Top, mid, side, portrait, bottom ও book placement; active date filtering | Book/publication content block আছে; পূর্ণ ad slots নেই | Must-have gap |
| Article content | Title, author, date, read-time, cover, formatted body, print header/footer | মূল article layout ও sample content আছে | আংশিক |
| Article engagement | পাঁচ reaction: Love, Like, Care, Wow, Sad; view count | তিনটি local demo reaction | অসম্পূর্ণ; পাঁচটি reaction ও view-count presentation দরকার |
| Article comments | Name/email/body submission, moderation status, approved public display, nested replies | Local demo comment form; no backend | UI আংশিক; threaded reply/status/approval display অনুপস্থিত |
| Article sharing | Facebook, WhatsApp, Telegram, email, copy link | Copy-link demo | অসম্পূর্ণ; সব share target এবং canonical share URL design দরকার |
| Article print & text | Print/PDF, print masthead/footer, persistent font-size controls | Print, local font size | আংশিক; print styling ও size reset/persistence মিলিয়ে নিতে হবে |
| Related articles | Same-category and related group fallback, up to six | Related article list | দৃশ্যমান কাঠামো আছে; dynamic logic নেই |
| Article SEO | Dynamic description, canonical route strategy, NewsArticle JSON-LD, share-page metadata | Mockup noindex; sample content | Preview-এ noindex ঠিক আছে; production integration আলাদা পর্যায়ে |
| Category page | Live data-driven listing and navigation from categories | Sample card grid and local category filter | আংশিক; category counts, sorting, pagination, empty/loading states নেই |
| Author profile | Author name, bio, stats, authored content concept | Profile summary, sample stats, cards, local filter | আংশিক; বাস্তব লেখক তথ্য/লেখার data contract যাচাই ও সংযোগ বাকি |
| Writer corner | Signup, email verification, login/logout, draft/submission, status tracking, editorial note | Homepage CTA links to existing writer page | মকআপে পূর্ণ writer journey নেই; separate writer page-এ বর্তমান workflow আছে |
| Free Approval | ৫টি editor-reviewed/published eligible writing-এর পর Admin grant; daily limit ১টি; database enforced | কেবল লেখক কর্নারের CTA | Must-have parity gap; নীতিমালা ও status UI স্পষ্টভাবে দেখাতে হবে, নিয়ম বদলানো যাবে না |
| E-paper | HTML/PDF reader, PDF view/download, previous/next, fullscreen, archive, year/month/search filters | Homepage e-paper teaser/link only | Must-have gap; আলাদা E-paper page layout দরকার |
| Notices | Active date window, priority order, image, body, file attachment | Homepage notice CTA/link only | Must-have gap; notice list/detail visual state দরকার |
| Ads / book ads | Active date, placement, sponsored label, external link | Book/publication section | আংশিক; sponsor disclosure ও placement parity দরকার |
| Global footer | About, contact, privacy, writer login, e-paper, notices, categories, social links | Shared footer base | আংশিক; সব route ও social destinations যাচাই করতে হবে |

## ৩. Live workflow-এর গুরুত্বপূর্ণ নিয়ম — অপরিবর্তনীয়

1. **Writer submission:** নিবন্ধন, ইমেইল যাচাই, লগইন, লেখা জমা, draft/status tracking এবং editorial note-এর বিদ্যমান workflow বজায় থাকবে।
2. **Free Approval:** পাঁচটি যোগ্য সম্পাদক-অনুমোদিত/প্রকাশিত লেখা পূর্ণ হলে Admin অনুমোদন দিতে পারেন; সক্রিয় হলে দৈনিক সর্বোচ্চ একটি লেখা স্বপ্রকাশের নিয়ম থাকবে। ডেটাবেজের enforcement-ই চূড়ান্ত।
3. **Comments:** পাঠক নাম, ইমেইল ও মন্তব্য জমা দিতে পারবেন; অনুমোদনের আগে public display নয়। Reply/thread এবং moderator status আচরণ অক্ষুণ্ণ রাখতে হবে।
4. **Engagement:** Love, Like, Care, Wow, Sad এবং view count—সবগুলোই থাকবে। Preview demo count কখনো live count হিসেবে দেখানো যাবে না।
5. **E-paper:** HTML ও PDF উভয় রিডার/ডাউনলোড, archive filters, previous/next এবং fullscreen সুবিধা বজায় রাখতে হবে।
6. **Notices:** active date window, priority, image ও attachment behaviour বজায় রাখতে হবে।
7. **Security:** role permissions, RLS, moderation ও Chief Admin-only delete নীতিতে এই redesign পর্যায়ে কোনো পরিবর্তন নয়।

## ৪. SEO ও প্রকাশনা-সম্পর্কিত শর্ত

- Preview pages-এ `noindex,nofollow` থাকবে।
- Production migration-এর আগে canonical URL, dynamic meta description, Open Graph/share preview, NewsArticle JSON-LD, sitemap ও robots behaviour আলাদাভাবে যাচাই করতে হবে।
- Existing article share-page URL strategy এবং Cloudflare Worker preview behaviour ভাঙা যাবে না।
- Category/author/article internal links production route-এ যাওয়ার আগে route map নির্ধারণ করতে হবে।

## ৫. অগ্রাধিকারভিত্তিক পরবর্তী কাজ

### P0 — ডিজাইন ও ফিচার পারিটি
- Article: পাঁচ reaction, view count, nested comments/reply states, complete share tools, print typography.
- Homepage: ticker, ad placements, book ads এবং সব quick-link destination.
- Writer corner: signup/login/submission/status/Free Approval journey-এর design specification.
- E-paper ও Notices-এর পৃথক page mockup/section specification.

### P1 — Listing ও discovery
- Category sort, pagination, counts, empty/loading states.
- Author profile-এর real-data fields, authored article list ও profile navigation.
- Global search result state; শুধু current mockup-এর local search নয়।

### P2 — Release readiness
- 360, 390, 768, 1024, 1366px browser QA.
- Keyboard/accessibility, broken-link, print preview ও noindex checks.
- Preview-vs-live route map এবং production parity checklist.

## ৬. যাচাইয়ের সীমাবদ্ধতা

এই review-তে `main` branch-এর `index.html`, `site.js`, `style.css`, `writer.html`, `epaper.html`, `notices.html` এবং চারটি preview HTML/JS/CSS source পর্যালোচনা করা হয়েছে। Admin-এর সব tab, database schema/RPC, live RLS policy, real user states এবং actual mobile rendering এই পর্যায়ে পুনরায় পরীক্ষা করা হয়নি। তাই সেসব বিষয়ে অনুমান করে সিদ্ধান্ত দেওয়া হয়নি।

## ৭. পরবর্তী বাস্তবায়নের প্রস্তাব

পরবর্তী নিরাপদ ধাপ হবে P0-এর Article mockup parity সম্পন্ন করা, তারপর Homepage ticker/ad placement, এরপর Writer/E-paper/Notices-এর পৃথক UI specification। প্রতিটি ধাপে শুধু preview branch-এ কাজ হবে; production integration আলাদা অনুমোদন ছাড়া হবে না।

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
