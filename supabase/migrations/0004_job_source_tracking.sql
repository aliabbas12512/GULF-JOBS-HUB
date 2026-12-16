-- Source tracking for the lawful daily jobs pipeline (docs/daily-jobs-pipeline.md).
-- NOT applied automatically: run in the Supabase SQL editor (or supabase db push)
-- when ready. Existing rows keep NULL source fields; the app does not read
-- these columns yet, so applying this is safe before any code uses them.

alter table jobs
  add column if not exists source_name text,
  add column if not exists source_url text,
  add column if not exists external_id text,
  add column if not exists dedupe_key text,
  add column if not exists reviewed_at timestamptz;

-- One live listing per dedupe_key (employer|title|city). Expired/draft rows
-- don't block re-posting the same role later.
create unique index if not exists jobs_dedupe_key_published_idx
  on jobs (dedupe_key)
  where dedupe_key is not null and status = 'published';

create index if not exists jobs_application_deadline_idx
  on jobs (application_deadline)
  where status = 'published';
