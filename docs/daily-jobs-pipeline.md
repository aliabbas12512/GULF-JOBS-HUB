# Daily jobs pipeline (lawful, review-first)

Goal: fresh Gulf jobs every day without scraping or republishing other
boards' listings, and without group spam.

## What NOT to do

- Do not scrape, copy or republish full job descriptions from LinkedIn,
  Bayt, Nokrigulf, Expatriates.com or any other board. Their terms forbid
  it, the text is copyrighted, and AdSense can reject the site for
  replicated/scraped content.
- Do not mass-post links into Facebook/WhatsApp/Telegram groups you don't
  run. That is spam, gets accounts restricted, and can trigger invalid
  traffic findings in AdSense. Share only in your own Page/groups, or
  where admins have given permission, with a real summary — not just a link.
- Do not invent jobs, salaries, deadlines or employers. Every listing must
  trace to a real source you can link to.

## Allowed sources (in priority order)

1. **Employer submissions** — employers/recruiters send roles to your
   contact email/WhatsApp. Best content: original, exclusive, AdSense-safe.
   Offer this on the Contact page and in your own social posts.
2. **Official employer career pages / ATS feeds** — many Gulf employers run
   Greenhouse/Lever/Workable/SmartRecruiters boards with public JSON/RSS
   feeds intended for syndication. Use the feed, keep the apply link
   pointing at the employer.
3. **Job-board APIs / partner feeds** — only where the provider offers an
   API or affiliate/partner programme and you have an account/key and
   follow its attribution rules (e.g. Adzuna, Jooble, Careerjet publisher
   programmes — check current terms and Gulf coverage before relying on
   any of them).
4. **Government / official portals** that publish vacancies for reuse
   (check each portal's terms; link back to the official posting).
5. **Manual curation** — you (or an editor) read a public posting, then
   write a short original summary in your own words: title, employer,
   city, 2–3 lines on the role, key requirements, deadline if stated, and
   a clear "Source / apply" link to the original. Facts (title, employer,
   location) are fine; copying paragraphs is not.

## Daily checklist (~30–45 min)

1. Collect candidates from the sources above into
   `docs/job-staging-template.csv` (one row per job). Fill `source_name`,
   `source_url`, `source_posted_date` and `application_deadline` for every
   row — no source, no publish.
2. Dedupe: same employer + same title + same city within 30 days = skip.
   Use `dedupe_key` = lowercase `employer|title|city`.
3. Rewrite: description must be your own summary (60–120 words), never
   pasted. Remove phone/WhatsApp numbers unless the employer published
   them for applications and you have a basis to republish.
4. Expire: set `application_deadline`; if unknown, set review date =
   posted date + 30 days and mark the job Expired after that.
5. Import as **Draft** via Admin → Bulk Upload (map staging columns to the
   Excel template columns; put "Source / apply: <source_url>" at the end
   of the description until the source-tracking migration is applied).
6. Admin review: open each draft, check the source link still works, the
   summary is original, salary/deadline are as stated by the source, then
   set Published. Nothing auto-publishes.
7. Share the day's roundup once on your own Facebook Page / Instagram /
   WhatsApp channel: 3–5 roles with city + deadline + link to the jobs
   page. No group blasting.
8. Weekly: expire past-deadline jobs, check AdSense/Search Console for
   policy or coverage warnings, and note which sources produced clicks.

## Future automation (needs the migration + keys)

`supabase/migrations/0004_job_source_tracking.sql` adds `source_name`,
`source_url`, `external_id`, `dedupe_key` and `reviewed_at` to `jobs`
(not yet applied — run it in the Supabase SQL editor when ready). With
that in place, a scheduled job can pull official ATS/RSS/API feeds into
Draft status with dedupe on `dedupe_key`, leaving step 6 (human review)
as the only manual gate. Feed credentials/API keys must be Ali's own
accounts; never scrape a site that offers no feed/API.
