# সাহিত্য বাতায়ন — Redesign Preview QA

এই শাখার `preview/` ডিরেক্টরিতে চারটি স্বতন্ত্র নকশার নমুনা আছে:
- `homepage-mockup.html`
- `article-mockup.html`
- `category-mockup.html`
- `author-profile-mockup.html`
- `shared-preview.css`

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
