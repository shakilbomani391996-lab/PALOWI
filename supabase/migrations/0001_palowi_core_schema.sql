-- ============================================================================
-- PALOWI CORE — MIGRATION 0001
-- File: supabase/migrations/0001_palowi_core_schema.sql
-- Database: Supabase PostgreSQL (15+)
-- Environment: STAGING ONLY (pending backup confirmation & execution approval)
-- Status: SAVED FOR REVIEW — DO NOT EXECUTE WITHOUT AUTHORIZATION
-- ============================================================================

BEGIN;

-- Required extension for gen_random_uuid() (pre-installed on Supabase, safe guard)
CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- ----------------------------------------------------------------------------
-- Shared Utility: Automatic updated_at Timestamp Trigger
-- ----------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS trigger
LANGUAGE plpgsql
SET search_path = public, pg_temp
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

-- Shared Sequence for human-readable order numbers (e.g., PLW-2026-00001)
CREATE SEQUENCE IF NOT EXISTS public.order_number_seq
  START WITH 1
  INCREMENT BY 1
  NO MAXVALUE
  CACHE 1;

-- ----------------------------------------------------------------------------
-- TABLE 1: profiles (1:1 extension of Supabase auth.users)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.profiles (
  id             uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  display_name   text NOT NULL DEFAULT '' CHECK (char_length(display_name) <= 120),
  avatar_url     text CHECK (avatar_url IS NULL OR avatar_url ~ '^https://'),
  preferred_lang text NOT NULL DEFAULT 'en' CHECK (preferred_lang IN ('en', 'sw')),
  phone          text CHECK (phone IS NULL OR char_length(phone) <= 32),
  bio            text CHECK (bio IS NULL OR char_length(bio) <= 1000),
  is_active      boolean NOT NULL DEFAULT true,
  metadata       jsonb NOT NULL DEFAULT '{}'::jsonb CHECK (jsonb_typeof(metadata) = 'object'),
  created_at     timestamptz NOT NULL DEFAULT now(),
  updated_at     timestamptz NOT NULL DEFAULT now()
);

-- ----------------------------------------------------------------------------
-- TABLE 2: dimensions (8 core PALOWI pillars; extensible for future additions)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.dimensions (
  id                 uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  index_code         text NOT NULL UNIQUE CHECK (char_length(index_code) BETWEEN 1 AND 10),
  slug               text NOT NULL UNIQUE CHECK (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$'),
  title              text NOT NULL CHECK (char_length(title) <= 120),
  short_name_en      text NOT NULL CHECK (char_length(short_name_en) <= 60),
  short_name_sw      text NOT NULL CHECK (char_length(short_name_sw) <= 60),
  domain_en          text NOT NULL,
  domain_sw          text NOT NULL,
  phase_status       text NOT NULL DEFAULT 'in_development'
                       CHECK (phase_status IN ('active', 'in_development', 'charter', 'archived')),
  tagline_en         text NOT NULL,
  tagline_sw         text NOT NULL,
  summary_en         text NOT NULL,
  summary_sw         text NOT NULL,
  editorial_body_en  jsonb NOT NULL DEFAULT '[]'::jsonb CHECK (jsonb_typeof(editorial_body_en) = 'array'),
  editorial_body_sw  jsonb NOT NULL DEFAULT '[]'::jsonb CHECK (jsonb_typeof(editorial_body_sw) = 'array'),
  disciplines_en     jsonb NOT NULL DEFAULT '[]'::jsonb CHECK (jsonb_typeof(disciplines_en) = 'array'),
  disciplines_sw     jsonb NOT NULL DEFAULT '[]'::jsonb CHECK (jsonb_typeof(disciplines_sw) = 'array'),
  related_links      jsonb NOT NULL DEFAULT '[]'::jsonb CHECK (jsonb_typeof(related_links) = 'array'),
  hero_media_id      uuid, -- FK attached below after media_assets exists
  hero_fallback_url  text CHECK (hero_fallback_url IS NULL OR hero_fallback_url ~ '^https://|^/'),
  image_alt_en       text,
  image_alt_sw       text,
  figure_caption_en  text,
  figure_caption_sw  text,
  sort_order         integer NOT NULL DEFAULT 0 CHECK (sort_order >= 0),
  is_published       boolean NOT NULL DEFAULT false,
  metadata           jsonb NOT NULL DEFAULT '{}'::jsonb CHECK (jsonb_typeof(metadata) = 'object'),
  created_at         timestamptz NOT NULL DEFAULT now(),
  updated_at         timestamptz NOT NULL DEFAULT now(),
  deleted_at         timestamptz
);

-- ----------------------------------------------------------------------------
-- TABLE 3: user_roles (7 roles; supports global & per-dimension assignments)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.user_roles (
  id           uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id      uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  role         text NOT NULL CHECK (
                 role IN (
                   'super_admin',
                   'administrator',
                   'dimension_manager',
                   'editor',
                   'contributor',
                   'customer',
                   'member'
                 )
               ),
  dimension_id uuid REFERENCES public.dimensions(id) ON DELETE CASCADE,
  granted_by   uuid REFERENCES public.profiles(id) ON DELETE SET NULL,
  granted_at   timestamptz NOT NULL DEFAULT now(),
  created_at   timestamptz NOT NULL DEFAULT now(),
  updated_at   timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT chk_user_roles_scope CHECK (
    (role IN ('super_admin', 'administrator', 'customer', 'member') AND dimension_id IS NULL)
    OR (role = 'dimension_manager' AND dimension_id IS NOT NULL)
    OR (role IN ('editor', 'contributor'))
  )
);

-- ----------------------------------------------------------------------------
-- TABLE 4: projects (Albums, EPs, drops, campaigns, films, initiatives)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.projects (
  id              uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  dimension_id    uuid NOT NULL REFERENCES public.dimensions(id) ON DELETE RESTRICT,
  owner_id        uuid REFERENCES public.profiles(id) ON DELETE SET NULL,
  slug            text NOT NULL UNIQUE CHECK (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$'),
  title_en        text NOT NULL CHECK (char_length(title_en) <= 180),
  title_sw        text CHECK (title_sw IS NULL OR char_length(title_sw) <= 180),
  project_type    text NOT NULL DEFAULT 'initiative'
                    CHECK (project_type IN ('album', 'ep', 'collection', 'campaign', 'film', 'research', 'initiative', 'event', 'other')),
  status          text NOT NULL DEFAULT 'draft'
                    CHECK (status IN ('draft', 'in_review', 'in_development', 'active', 'released', 'archived')),
  summary_en      text NOT NULL DEFAULT '',
  summary_sw      text,
  body_en         jsonb NOT NULL DEFAULT '[]'::jsonb CHECK (jsonb_typeof(body_en) = 'array'),
  body_sw         jsonb NOT NULL DEFAULT '[]'::jsonb CHECK (jsonb_typeof(body_sw) = 'array'),
  cover_media_id  uuid, -- FK attached below after media_assets exists
  external_url    text CHECK (external_url IS NULL OR external_url ~ '^https://'),
  is_public       boolean NOT NULL DEFAULT false,
  is_featured     boolean NOT NULL DEFAULT false,
  release_date    date,
  sort_order      integer NOT NULL DEFAULT 0 CHECK (sort_order >= 0),
  metadata        jsonb NOT NULL DEFAULT '{}'::jsonb CHECK (jsonb_typeof(metadata) = 'object'),
  created_at      timestamptz NOT NULL DEFAULT now(),
  updated_at      timestamptz NOT NULL DEFAULT now(),
  deleted_at      timestamptz
);

-- ----------------------------------------------------------------------------
-- TABLE 5: media_assets (Registry for Supabase Storage files)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.media_assets (
  id            uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  dimension_id  uuid REFERENCES public.dimensions(id) ON DELETE SET NULL,
  project_id    uuid REFERENCES public.projects(id) ON DELETE SET NULL,
  uploaded_by   uuid REFERENCES public.profiles(id) ON DELETE SET NULL,
  bucket        text NOT NULL DEFAULT 'public-media'
                  CHECK (bucket IN ('public-media', 'private-submissions')),
  storage_path  text NOT NULL UNIQUE CHECK (char_length(storage_path) BETWEEN 1 AND 500),
  public_url    text CHECK (public_url IS NULL OR public_url ~ '^https://|^/'),
  mime_type     text NOT NULL CHECK (char_length(mime_type) <= 120),
  byte_size     bigint CHECK (byte_size IS NULL OR byte_size >= 0),
  width         integer CHECK (width IS NULL OR width > 0),
  height        integer CHECK (height IS NULL OR height > 0),
  alt_text_en   text NOT NULL DEFAULT '',
  alt_text_sw   text,
  caption_en    text,
  caption_sw    text,
  is_public     boolean NOT NULL DEFAULT false,
  metadata      jsonb NOT NULL DEFAULT '{}'::jsonb CHECK (jsonb_typeof(metadata) = 'object'),
  created_at    timestamptz NOT NULL DEFAULT now(),
  updated_at    timestamptz NOT NULL DEFAULT now(),
  deleted_at    timestamptz,
  CONSTRAINT chk_media_private_bucket_not_public CHECK (
    bucket = 'public-media' OR is_public = false
  )
);

-- ----------------------------------------------------------------------------
-- TABLE 6: content (Articles, essays, knowledge pillars, brand/artist entries)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.content (
  id              uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  dimension_id    uuid NOT NULL REFERENCES public.dimensions(id) ON DELETE RESTRICT,
  project_id      uuid REFERENCES public.projects(id) ON DELETE SET NULL,
  author_id       uuid REFERENCES public.profiles(id) ON DELETE SET NULL,
  cover_media_id  uuid REFERENCES public.media_assets(id) ON DELETE SET NULL,
  slug            text NOT NULL UNIQUE CHECK (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$'),
  content_type    text NOT NULL DEFAULT 'article'
                    CHECK (content_type IN ('article', 'essay', 'knowledge_pillar', 'brand_entry', 'artist_profile', 'announcement', 'page_section')),
  title_en        text NOT NULL CHECK (char_length(title_en) <= 220),
  title_sw        text CHECK (title_sw IS NULL OR char_length(title_sw) <= 220),
  excerpt_en      text NOT NULL DEFAULT '',
  excerpt_sw      text,
  body_en         jsonb NOT NULL DEFAULT '[]'::jsonb CHECK (jsonb_typeof(body_en) = 'array'),
  body_sw         jsonb NOT NULL DEFAULT '[]'::jsonb CHECK (jsonb_typeof(body_sw) = 'array'),
  tags            text[] NOT NULL DEFAULT '{}'::text[],
  status          text NOT NULL DEFAULT 'draft'
                    CHECK (status IN ('draft', 'in_review', 'published', 'archived')),
  is_featured     boolean NOT NULL DEFAULT false,
  published_at    timestamptz,
  metadata        jsonb NOT NULL DEFAULT '{}'::jsonb CHECK (jsonb_typeof(metadata) = 'object'),
  created_at      timestamptz NOT NULL DEFAULT now(),
  updated_at      timestamptz NOT NULL DEFAULT now(),
  deleted_at      timestamptz
);

-- ----------------------------------------------------------------------------
-- TABLE 7: products (Catalogue SKUs; authoritative TSh pricing)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.products (
  id                    uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  sku_code              text NOT NULL UNIQUE CHECK (char_length(sku_code) BETWEEN 2 AND 48),
  dimension_id          uuid NOT NULL REFERENCES public.dimensions(id) ON DELETE RESTRICT,
  project_id            uuid REFERENCES public.projects(id) ON DELETE SET NULL,
  cover_media_id        uuid REFERENCES public.media_assets(id) ON DELETE SET NULL,
  slug                  text NOT NULL UNIQUE CHECK (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$'),
  collection_slug       text NOT NULL DEFAULT 'script-collection',
  collection_name       text NOT NULL DEFAULT 'Script Collection',
  category              text NOT NULL CHECK (char_length(category) <= 80),
  name_en               text NOT NULL CHECK (char_length(name_en) <= 180),
  name_sw               text CHECK (name_sw IS NULL OR char_length(name_sw) <= 180),
  short_description_en  text NOT NULL DEFAULT '',
  short_description_sw  text,
  description_en        text NOT NULL DEFAULT '',
  description_sw        text,
  edition_note_en       text,
  edition_note_sw       text,
  price_tzs             integer NOT NULL CHECK (price_tzs >= 0),
  compare_at_tzs        integer CHECK (compare_at_tzs IS NULL OR compare_at_tzs >= price_tzs),
  currency              text NOT NULL DEFAULT 'TZS' CHECK (currency ~ '^[A-Z]{3}$'),
  sizes                 jsonb NOT NULL DEFAULT '[]'::jsonb CHECK (jsonb_typeof(sizes) = 'array'),
  colors                jsonb NOT NULL DEFAULT '[]'::jsonb CHECK (jsonb_typeof(colors) = 'array'),
  specs_en              jsonb NOT NULL DEFAULT '[]'::jsonb CHECK (jsonb_typeof(specs_en) = 'array'),
  specs_sw              jsonb NOT NULL DEFAULT '[]'::jsonb CHECK (jsonb_typeof(specs_sw) = 'array'),
  gallery               jsonb NOT NULL DEFAULT '[]'::jsonb CHECK (jsonb_typeof(gallery) = 'array'),
  stock_qty             integer CHECK (stock_qty IS NULL OR stock_qty >= 0),
  is_in_stock           boolean NOT NULL DEFAULT true,
  is_featured           boolean NOT NULL DEFAULT false,
  is_active             boolean NOT NULL DEFAULT true,
  status                text NOT NULL DEFAULT 'draft'
                          CHECK (status IN ('draft', 'published', 'archived')),
  sort_order            integer NOT NULL DEFAULT 0 CHECK (sort_order >= 0),
  metadata              jsonb NOT NULL DEFAULT '{}'::jsonb CHECK (jsonb_typeof(metadata) = 'object'),
  created_at            timestamptz NOT NULL DEFAULT now(),
  updated_at            timestamptz NOT NULL DEFAULT now(),
  deleted_at            timestamptz
);

-- ----------------------------------------------------------------------------
-- TABLE 8: orders (Server-calculated totals; ZERO sensitive payment secrets)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.orders (
  id                uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  order_number      text NOT NULL UNIQUE
                      DEFAULT ('PLW-' || to_char(now() AT TIME ZONE 'UTC', 'YYYY') || '-' || lpad(nextval('public.order_number_seq')::text, 5, '0')),
  customer_id       uuid REFERENCES public.profiles(id) ON DELETE SET NULL,
  customer_name     text NOT NULL CHECK (char_length(customer_name) BETWEEN 1 AND 150),
  customer_phone    text NOT NULL CHECK (char_length(customer_phone) BETWEEN 5 AND 32),
  customer_email    text CHECK (customer_email IS NULL OR customer_email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  delivery_zone     text NOT NULL CHECK (delivery_zone IN ('dar', 'outside-dar')),
  delivery_address  text CHECK (delivery_address IS NULL OR char_length(delivery_address) <= 500),
  items             jsonb NOT NULL CHECK (jsonb_typeof(items) = 'array' AND jsonb_array_length(items) > 0),
  subtotal_tzs      integer NOT NULL CHECK (subtotal_tzs >= 0),
  delivery_fee_tzs  integer NOT NULL CHECK (delivery_fee_tzs >= 0),
  total_tzs         integer NOT NULL CHECK (total_tzs = subtotal_tzs + delivery_fee_tzs),
  currency          text NOT NULL DEFAULT 'TZS' CHECK (currency ~ '^[A-Z]{3}$'),
  order_channel     text NOT NULL DEFAULT 'whatsapp' CHECK (order_channel IN ('whatsapp', 'web', 'manual')),
  order_status      text NOT NULL DEFAULT 'pending'
                      CHECK (order_status IN ('pending', 'confirmed', 'processing', 'dispatched', 'delivered', 'cancelled')),
  -- Non-sensitive tracking fields only (no card numbers, CVVs, PINs, or API secrets)
  payment_status    text NOT NULL DEFAULT 'unpaid'
                      CHECK (payment_status IN ('unpaid', 'pending', 'paid', 'failed', 'refunded')),
  payment_method    text CHECK (payment_method IS NULL OR payment_method IN ('whatsapp_manual', 'mobile_money', 'bank_transfer', 'card')),
  payment_reference text CHECK (payment_reference IS NULL OR char_length(payment_reference) <= 120),
  notes             text CHECK (notes IS NULL OR char_length(notes) <= 1000),
  created_at        timestamptz NOT NULL DEFAULT now(),
  updated_at        timestamptz NOT NULL DEFAULT now()
);

-- ----------------------------------------------------------------------------
-- TABLE 9: enquiries (Private inbox: contact, ecosystem briefs, community)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.enquiries (
  id                   uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  dimension_id         uuid REFERENCES public.dimensions(id) ON DELETE SET NULL,
  assigned_to          uuid REFERENCES public.profiles(id) ON DELETE SET NULL,
  attachment_media_id  uuid REFERENCES public.media_assets(id) ON DELETE SET NULL,
  enquiry_type         text NOT NULL DEFAULT 'general'
                         CHECK (enquiry_type IN ('general', 'ecosystem_brief', 'press', 'collaboration', 'foundation', 'community_checkin')),
  full_name            text NOT NULL CHECK (char_length(full_name) BETWEEN 1 AND 150),
  email                text CHECK (email IS NULL OR email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  phone                text CHECK (phone IS NULL OR char_length(phone) <= 32),
  organisation         text CHECK (organisation IS NULL OR char_length(organisation) <= 150),
  subject              text CHECK (subject IS NULL OR char_length(subject) <= 200),
  message              text NOT NULL CHECK (char_length(message) BETWEEN 1 AND 5000),
  source_page          text CHECK (source_page IS NULL OR char_length(source_page) <= 120),
  status               text NOT NULL DEFAULT 'new'
                         CHECK (status IN ('new', 'in_review', 'responded', 'archived')),
  metadata             jsonb NOT NULL DEFAULT '{}'::jsonb CHECK (jsonb_typeof(metadata) = 'object'),
  created_at           timestamptz NOT NULL DEFAULT now(),
  updated_at           timestamptz NOT NULL DEFAULT now()
);

-- ----------------------------------------------------------------------------
-- Deferred Circular Foreign Keys (idempotent check via pg_constraint)
-- ----------------------------------------------------------------------------
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'fk_dimensions_hero_media') THEN
    ALTER TABLE public.dimensions
      ADD CONSTRAINT fk_dimensions_hero_media
      FOREIGN KEY (hero_media_id) REFERENCES public.media_assets(id) ON DELETE SET NULL;
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'fk_projects_cover_media') THEN
    ALTER TABLE public.projects
      ADD CONSTRAINT fk_projects_cover_media
      FOREIGN KEY (cover_media_id) REFERENCES public.media_assets(id) ON DELETE SET NULL;
  END IF;
END;
$$;

-- ----------------------------------------------------------------------------
-- Partial Unique Indexes (prevents duplicate global or scoped role rows)
-- ----------------------------------------------------------------------------
CREATE UNIQUE INDEX IF NOT EXISTS uq_user_roles_global
  ON public.user_roles (user_id, role)
  WHERE dimension_id IS NULL;

CREATE UNIQUE INDEX IF NOT EXISTS uq_user_roles_scoped
  ON public.user_roles (user_id, role, dimension_id)
  WHERE dimension_id IS NOT NULL;

-- ----------------------------------------------------------------------------
-- updated_at Triggers on All 9 Mutable Tables
-- ----------------------------------------------------------------------------
DROP TRIGGER IF EXISTS trg_profiles_updated_at ON public.profiles;
CREATE TRIGGER trg_profiles_updated_at
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

DROP TRIGGER IF EXISTS trg_dimensions_updated_at ON public.dimensions;
CREATE TRIGGER trg_dimensions_updated_at
  BEFORE UPDATE ON public.dimensions
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

DROP TRIGGER IF EXISTS trg_user_roles_updated_at ON public.user_roles;
CREATE TRIGGER trg_user_roles_updated_at
  BEFORE UPDATE ON public.user_roles
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

DROP TRIGGER IF EXISTS trg_projects_updated_at ON public.projects;
CREATE TRIGGER trg_projects_updated_at
  BEFORE UPDATE ON public.projects
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

DROP TRIGGER IF EXISTS trg_media_assets_updated_at ON public.media_assets;
CREATE TRIGGER trg_media_assets_updated_at
  BEFORE UPDATE ON public.media_assets
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

DROP TRIGGER IF EXISTS trg_content_updated_at ON public.content;
CREATE TRIGGER trg_content_updated_at
  BEFORE UPDATE ON public.content
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

DROP TRIGGER IF EXISTS trg_products_updated_at ON public.products;
CREATE TRIGGER trg_products_updated_at
  BEFORE UPDATE ON public.products
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

DROP TRIGGER IF EXISTS trg_orders_updated_at ON public.orders;
CREATE TRIGGER trg_orders_updated_at
  BEFORE UPDATE ON public.orders
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

DROP TRIGGER IF EXISTS trg_enquiries_updated_at ON public.enquiries;
CREATE TRIGGER trg_enquiries_updated_at
  BEFORE UPDATE ON public.enquiries
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- ----------------------------------------------------------------------------
-- Performance Indexes
-- ----------------------------------------------------------------------------
CREATE INDEX IF NOT EXISTS idx_user_roles_user_id      ON public.user_roles (user_id);
CREATE INDEX IF NOT EXISTS idx_user_roles_dimension_id ON public.user_roles (dimension_id) WHERE dimension_id IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_user_roles_role         ON public.user_roles (role);

CREATE INDEX IF NOT EXISTS idx_dimensions_sort_pub     ON public.dimensions (sort_order) WHERE is_published = true AND deleted_at IS NULL;

CREATE INDEX IF NOT EXISTS idx_projects_dimension      ON public.projects (dimension_id, sort_order) WHERE deleted_at IS NULL;
CREATE INDEX IF NOT EXISTS idx_projects_public_status  ON public.projects (status, is_featured) WHERE is_public = true AND deleted_at IS NULL;
CREATE INDEX IF NOT EXISTS idx_projects_owner          ON public.projects (owner_id) WHERE owner_id IS NOT NULL;

CREATE INDEX IF NOT EXISTS idx_media_dimension         ON public.media_assets (dimension_id) WHERE deleted_at IS NULL;
CREATE INDEX IF NOT EXISTS idx_media_project           ON public.media_assets (project_id) WHERE project_id IS NOT NULL AND deleted_at IS NULL;
CREATE INDEX IF NOT EXISTS idx_media_public            ON public.media_assets (bucket) WHERE is_public = true AND deleted_at IS NULL;

CREATE INDEX IF NOT EXISTS idx_content_dimension_pub   ON public.content (dimension_id, published_at DESC) WHERE status = 'published' AND deleted_at IS NULL;
CREATE INDEX IF NOT EXISTS idx_content_project         ON public.content (project_id) WHERE project_id IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_content_author          ON public.content (author_id) WHERE author_id IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_content_type_status     ON public.content (content_type, status) WHERE deleted_at IS NULL;
CREATE INDEX IF NOT EXISTS idx_content_tags_gin        ON public.content USING gin (tags);

CREATE INDEX IF NOT EXISTS idx_products_dimension      ON public.products (dimension_id, sort_order) WHERE deleted_at IS NULL;
CREATE INDEX IF NOT EXISTS idx_products_pub_featured   ON public.products (collection_slug, is_featured) WHERE is_active = true AND status = 'published' AND deleted_at IS NULL;
CREATE INDEX IF NOT EXISTS idx_products_category       ON public.products (category) WHERE is_active = true AND status = 'published' AND deleted_at IS NULL;

CREATE INDEX IF NOT EXISTS idx_orders_customer_id      ON public.orders (customer_id, created_at DESC) WHERE customer_id IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_orders_status_created   ON public.orders (order_status, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_orders_payment_status   ON public.orders (payment_status);

CREATE INDEX IF NOT EXISTS idx_enquiries_status        ON public.enquiries (status, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_enquiries_dimension     ON public.enquiries (dimension_id) WHERE dimension_id IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_enquiries_assigned      ON public.enquiries (assigned_to) WHERE assigned_to IS NOT NULL;

-- ----------------------------------------------------------------------------
-- Protect admin-only columns on public.profiles from client self-modification
-- ----------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.protect_profile_admin_fields()
RETURNS trigger
LANGUAGE plpgsql
SET search_path = public, pg_temp
AS $$
BEGIN
  -- Allow trusted server maintenance (SQL Editor / service_role) and admins
  IF current_user NOT IN ('postgres', 'supabase_admin')
     AND COALESCE(current_setting('role', true), '') <> 'service_role'
     AND NOT EXISTS (
       SELECT 1 FROM public.user_roles
       WHERE user_id = auth.uid()
         AND role IN ('super_admin', 'administrator')
     ) THEN
    IF NEW.id IS DISTINCT FROM OLD.id
       OR NEW.is_active IS DISTINCT FROM OLD.is_active
       OR NEW.created_at IS DISTINCT FROM OLD.created_at THEN
      RAISE EXCEPTION 'Not authorized to modify protected profile fields';
    END IF;
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_profiles_protect_fields ON public.profiles;
CREATE TRIGGER trg_profiles_protect_fields
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION public.protect_profile_admin_fields();

-- ----------------------------------------------------------------------------
-- Auto-provision profile + default 'customer' role on auth.users signup
-- SECURITY: Ignores any role field passed in client raw_user_meta_data
-- ----------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
DECLARE
  v_lang text;
  v_name text;
BEGIN
  v_lang := CASE
    WHEN lower(COALESCE(NEW.raw_user_meta_data->>'preferred_lang', 'en')) = 'sw' THEN 'sw'
    ELSE 'en'
  END;

  v_name := left(
    COALESCE(
      NULLIF(trim(NEW.raw_user_meta_data->>'display_name'), ''),
      NULLIF(trim(NEW.raw_user_meta_data->>'full_name'), ''),
      ''
    ),
    120
  );

  INSERT INTO public.profiles (id, display_name, preferred_lang)
  VALUES (NEW.id, v_name, v_lang)
  ON CONFLICT (id) DO NOTHING;

  INSERT INTO public.user_roles (user_id, role, dimension_id)
  VALUES (NEW.id, 'customer', NULL)
  ON CONFLICT (user_id, role) WHERE dimension_id IS NULL DO NOTHING;

  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

COMMIT;
