# SEO Metadata Editorial QA Checklist

## Record integrity
- [ ] Published source count = 250 (reconfirm against latest export)
- [ ] Every Article ID appears exactly once
- [ ] No missing or extra Article ID
- [ ] Original title, category and author remain unchanged
- [ ] Existing metadata retained for comparison

## Editorial quality
- [ ] Title and description match the full article, not just the headline
- [ ] Correct literary genre/category
- [ ] No invented facts, claims, people, places or themes
- [ ] No author contact details, phone, email, address or irrelevant bio
- [ ] No keyword stuffing, duplicate phrasing or clickbait
- [ ] Natural, readable Bengali
- [ ] Existing good metadata is not changed without reason

## Technical quality
- [ ] Title/description character counts recorded
- [ ] Empty title/description flagged
- [ ] Short/long outliers flagged
- [ ] Duplicate title/description checked
- [ ] Manual review items listed with reasons
- [ ] UTF-8 JSON parses successfully

## Release boundary
- [ ] Drafts remain on the SEO workspace branch
- [ ] No Supabase mutation
- [ ] No production branch update or merge
- [ ] No deployment
- [ ] No Search Console/DNS/hosting/Worker changes
- [ ] Separate approval obtained before implementation
