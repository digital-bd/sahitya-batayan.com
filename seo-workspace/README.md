# সাহিত্য বাতায়ন — SEO Metadata Workspace

এই ফোল্ডারটি ২৫০টি প্রকাশিত লেখার SEO Title ও Meta Description প্রস্তুত, যাচাই এবং অনুমোদনের কাজের জন্য।

## নিরাপদ কাজের ধারা

1. Supabase থেকে `status='published'` রেকর্ডের CSV/JSON export নিন।
2. ইনপুটে অন্তত `id, title, category, author_name, content, seo_title, seo_description, excerpt, canonical_url` রাখুন।
3. লেখার পূর্ণ কনটেন্ট থেকে নতুন SEO Title ও Description খসড়া করুন।
4. `templates/metadata-draft-template.json`-এর কাঠামো অনুসরণ করুন।
5. প্রতিটি খসড়ার সঙ্গে Article ID অক্ষত রাখুন; ID বা canonical URL বানাবেন না।
6. QA checklist সম্পন্ন করে কেবল খসড়া ফাইল এই workspace-এ যোগ করুন।
7. সম্পাদকীয় অনুমোদনের পরই আলাদা বাস্তবায়ন পরিকল্পনা তৈরি হবে।

## গুরুত্বপূর্ণ নিরাপত্তা

- Supabase Service Role / secret key কখনো Claude, GitHub ফাইল, prompt বা chat-এ দেবেন না।
- ইনপুট export-এ ব্যক্তিগত ইমেইল, ফোন, ঠিকানা বা অপ্রয়োজনীয় author bio রাখবেন না।
- কোনো SQL UPDATE/INSERT/DELETE, website deploy, GitHub Pages production update, Search Console, DNS বা Cloudflare Worker পরিবর্তন এই workspace-এর কাজ নয়।
- এই branch-এর ফাইল খসড়া/ডকুমেন্টেশন; এগুলো নিজে থেকে লাইভ সাইটে প্রকাশিত হয় না।
- `writer.html`-এর SEO fields অপরিবর্তিত থাকবে।

## বর্তমান পরিসর

- যাচাইকৃত প্রকাশিত রেকর্ড: ২৫০
- SEO Title অনুপস্থিত: ২৩৫
- SEO Description অনুপস্থিত: ২৩৮
- Draft completion: শুরু হয়নি
- Editorial approval: অপেক্ষমাণ

এই পরিসংখ্যানগুলো ২০২৬-১২-২৬ তারিখের read-only audit থেকে নেওয়া; নতুন export এলে পুনরায় মিলিয়ে নিতে হবে।
