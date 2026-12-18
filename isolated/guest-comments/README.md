# Guest Comments — আলাদা ব্যবস্থা

এই ফোল্ডারটি কেবল অতিথি মন্তব্য ব্যবস্থার খসড়া। এটি বর্তমান সাইটের সঙ্গে যুক্ত নয় এবং কোনো Worker deploy করা হয়নি।

## অপরিবর্তিত থাকবে
- বর্তমান `main` branch
- `index.html`, `site.js`, `style.css`, `admin.html`
- বর্তমান ই-পেপার/নোটিশ Cloudflare Worker
- বর্তমান share-preview workflow/script
- বর্তমান Supabase policies ও ডেটা

## ফাইল
- `worker.mjs`: আলাদা Guest Comments API Worker।
- `schema.sql`: প্রাইভেট ই-মেইল টেবিল ও নিরাপদ RPC-এর SQL draft।

## Worker-এর আবশ্যক কনফিগারেশন
Cloudflare-এ সম্পূর্ণ নতুন Worker তৈরি করতে হবে। পুরোনো Worker-এ কোনো route বা code যোগ করবেন না।

Secrets (Cloudflare Worker Secrets হিসেবে):
- `TURNSTILE_SECRET`
- `SUPABASE_URL`
- `SUPABASE_SERVICE_ROLE_KEY`

সাধারণ variable:
- `ALLOWED_ORIGIN` — সাইটের সুনির্দিষ্ট origin, যেমন `https://digital-bd.github.io`।

Binding:
- `COMMENT_LIMITER` — Cloudflare Rate Limiting binding। এটি না থাকলে বা binding ব্যর্থ হলে Worker ইচ্ছাকৃতভাবে 503 দেবে (fail closed)।

Request ও CAPTCHA যাচাই:
- JSON request body সর্বোচ্চ ১২,০০০ byte; Content-Length এবং streaming body—দুইভাবেই সীমা যাচাই হয়।
- `Content-Type`-এ শুধু `application/json` media type গ্রহণ করা হয়; অন্য media type প্রত্যাখ্যাত।
- Turnstile token server-side যাচাই হয়; HTTP failure, hostname mismatch বা `guest_comment` action mismatch হলে মন্তব্য গ্রহণ করা হয় না.
- SQL RPC একই লেখার অনুমোদিত parent যাচাই করে এবং সাইটের দৃশ্যমান reply-depth সীমা অতিক্রম করা উত্তর প্রত্যাখ্যান করে।

## গুরুত্বপূর্ণ নিরাপত্তা
1. Service-role key কখনো HTML/JavaScript, GitHub repository, browser storage বা chat-এ রাখা যাবে না। শুধু Cloudflare Worker Secret হিসেবে দিতে হবে।
2. Turnstile secret শুধু Worker Secret-এ থাকবে। Browser-এ শুধু Site Key ব্যবহার করা যাবে।
3. SQL draft চালানোর আগে Supabase-এ বর্তমান schema, enum এবং function privilege যাচাই করতে হবে।
4. SQL চালালেই অতিথি মন্তব্যের UI চালু হবে না। Frontend integration আলাদা ধাপ এবং আলাদা অনুমোদন ছাড়া হবে না।
5. Email কেবল `comment_private_details` টেবিলে থাকবে; public comments query-তে email field যোগ করা যাবে না।
6. এই draft বর্তমান logged-in comment flow, reply UI বা moderation UI পরিবর্তন করে না।
7. CAPTCHA, rate limit, SQL ও Worker আলাদাভাবে পরীক্ষা না করে production-এ চালু করা যাবে না।

## প্রস্তাবিত পরীক্ষার ধাপ
1. আলাদা Worker preview-তে valid/invalid origin, method ও payload পরীক্ষা।
2. Turnstile success/failure/expired token পরীক্ষা।
3. Rate limit trigger পরীক্ষা।
4. SQL migration staging/test project-এ চালিয়ে article validation, pending status, একই লেখার parent validation, সর্বোচ্চ দৃশ্যমান reply-depth, invalid parent rejection ও email privacy পরীক্ষা।
5. Frontend integration-এর আগে সব পরীক্ষা ও code review সম্পন্ন করা।
