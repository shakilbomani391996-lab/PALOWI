-- ============================================================================
-- PALOWI CORE — ROLLBACK REFERENCE (STAGING / PRE-LAUNCH ONLY)
-- File: supabase/rollback/rollback_staging_only.sql
--
-- Stored intentionally OUTSIDE supabase/migrations/ so migration runners
-- cannot execute this file automatically.
--
-- WARNING: Destroys all 9 PALOWI tables and their rows.
--          Does NOT touch auth.users rows.
--          DO NOT EXECUTE ON PRODUCTION OR AFTER LIVE DATA EXISTS.
-- ============================================================================

BEGIN;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;

DROP TABLE IF EXISTS public.enquiries CASCADE;
DROP TABLE IF EXISTS public.orders CASCADE;
DROP TABLE IF EXISTS public.products CASCADE;
DROP TABLE IF EXISTS public.content CASCADE;
DROP TABLE IF EXISTS public.media_assets CASCADE;
DROP TABLE IF EXISTS public.projects CASCADE;
DROP TABLE IF EXISTS public.user_roles CASCADE;
DROP TABLE IF EXISTS public.dimensions CASCADE;
DROP TABLE IF EXISTS public.profiles CASCADE;

DROP FUNCTION IF EXISTS public.handle_new_user();
DROP FUNCTION IF EXISTS public.protect_profile_admin_fields();
DROP FUNCTION IF EXISTS public.handle_updated_at();
DROP FUNCTION IF EXISTS public.can_contribute_dimension(uuid);
DROP FUNCTION IF EXISTS public.can_edit_dimension(uuid);
DROP FUNCTION IF EXISTS public.manages_dimension_slug(text);
DROP FUNCTION IF EXISTS public.manages_dimension(uuid);
DROP FUNCTION IF EXISTS public.is_admin();
DROP FUNCTION IF EXISTS public.is_super_admin();

DROP SEQUENCE IF EXISTS public.order_number_seq;

COMMIT;
