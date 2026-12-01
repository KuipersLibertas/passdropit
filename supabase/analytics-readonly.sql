-- Read-only analytics access for the scheduled Analytics Agent.
--
-- Run once in the Supabase SQL editor for the `passdropit` project
-- (ref jdtydxekoldfdysfyvyn). Replace CHANGE_ME with a long random password
-- made of letters and digits only (no symbols, so it needs no URL-encoding).
--
-- The agent gets a login role that can only read the aggregate views below.
-- It has no access to the underlying tables, so it never sees emails,
-- password hashes, link URLs or IPs. The views are owned by `postgres`, so
-- they read through RLS on the base tables.

CREATE SCHEMA IF NOT EXISTS analytics;

-- One row: headline totals.
CREATE OR REPLACE VIEW analytics.totals AS
SELECT
  (SELECT count(*) FROM public.users)                            AS registered_users,
  (SELECT count(*) FROM public.users WHERE is_pro = 1)           AS pro_users,
  (SELECT count(*) FROM public.file_list_user)                   AS links_total,
  (SELECT coalesce(sum(downloads), 0) FROM public.daily_downloads) AS downloads_total;

-- Downloads per day.
CREATE OR REPLACE VIEW analytics.downloads_daily AS
SELECT download_date AS day,
       sum(downloads)          AS downloads,
       count(DISTINCT link_id) AS links_with_downloads
FROM public.daily_downloads
GROUP BY download_date;

-- Sign-ups per day.
CREATE OR REPLACE VIEW analytics.signups_daily AS
SELECT created_at::date AS day, count(*) AS signups
FROM public.users
GROUP BY created_at::date;

-- Protected links created per day.
CREATE OR REPLACE VIEW analytics.links_created_daily AS
SELECT created_on AS day, count(*) AS links_created
FROM public.file_list_user
GROUP BY created_on;

-- Login role for the agent: read-only, aggregate views only.
CREATE ROLE passdropit_analytics WITH LOGIN PASSWORD 'CHANGE_ME';
ALTER ROLE passdropit_analytics SET default_transaction_read_only = on;
GRANT USAGE ON SCHEMA analytics TO passdropit_analytics;
GRANT SELECT ON ALL TABLES IN SCHEMA analytics TO passdropit_analytics;

-- Keep the API roles out of the new schema.
REVOKE ALL ON SCHEMA analytics FROM anon, authenticated;
