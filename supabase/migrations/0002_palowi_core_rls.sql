-- ============================================================================
-- PALOWI CORE — MIGRATION 0002
-- File: supabase/migrations/0002_palowi_core_rls.sql
-- Purpose: RBAC helper functions, tight baseline grants, and RLS policies
--          for all 9 tables.
-- Environment: STAGING ONLY (pending backup confirmation & execution approval)
-- Status: SAVED FOR REVIEW — DO NOT EXECUTE WITHOUT AUTHORIZATION
-- ============================================================================

BEGIN;

-- ----------------------------------------------------------------------------
-- RBAC Helper Functions (SECURITY DEFINER prevents recursive RLS evaluation)
-- ----------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.is_super_admin()
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
  SELECT auth.uid() IS NOT NULL AND EXISTS (
    SELECT 1 FROM public.user_roles
    WHERE user_id = auth.uid() AND role = 'super_admin'
  );
$$;

CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
  SELECT auth.uid() IS NOT NULL AND EXISTS (
    SELECT 1 FROM public.user_roles
    WHERE user_id = auth.uid() AND role IN ('super_admin', 'administrator')
  );
$$;

CREATE OR REPLACE FUNCTION public.manages_dimension(p_dimension_id uuid)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
  SELECT auth.uid() IS NOT NULL AND (
    public.is_admin()
    OR (
      p_dimension_id IS NOT NULL AND EXISTS (
        SELECT 1 FROM public.user_roles
        WHERE user_id = auth.uid()
          AND role = 'dimension_manager'
          AND dimension_id = p_dimension_id
      )
    )
  );
$$;

CREATE OR REPLACE FUNCTION public.manages_dimension_slug(p_slug text)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
  SELECT auth.uid() IS NOT NULL AND (
    public.is_admin()
    OR EXISTS (
      SELECT 1
      FROM public.user_roles ur
      JOIN public.dimensions d ON d.id = ur.dimension_id
      WHERE ur.user_id = auth.uid()
        AND ur.role = 'dimension_manager'
        AND d.slug = p_slug
    )
  );
$$;

CREATE OR REPLACE FUNCTION public.can_edit_dimension(p_dimension_id uuid)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
  SELECT auth.uid() IS NOT NULL AND (
    public.manages_dimension(p_dimension_id)
    OR EXISTS (
      SELECT 1 FROM public.user_roles
      WHERE user_id = auth.uid()
        AND role = 'editor'
        AND (dimension_id IS NULL OR dimension_id = p_dimension_id)
    )
  );
$$;

CREATE OR REPLACE FUNCTION public.can_contribute_dimension(p_dimension_id uuid)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
  SELECT auth.uid() IS NOT NULL AND (
    public.can_edit_dimension(p_dimension_id)
    OR EXISTS (
      SELECT 1 FROM public.user_roles
      WHERE user_id = auth.uid()
        AND role = 'contributor'
        AND (dimension_id IS NULL OR dimension_id = p_dimension_id)
    )
  );
$$;

-- Restrict helper execution to signed-in users and server role
REVOKE ALL ON FUNCTION public.is_super_admin() FROM PUBLIC;
REVOKE ALL ON FUNCTION public.is_admin() FROM PUBLIC;
REVOKE ALL ON FUNCTION public.manages_dimension(uuid) FROM PUBLIC;
REVOKE ALL ON FUNCTION public.manages_dimension_slug(text) FROM PUBLIC;
REVOKE ALL ON FUNCTION public.can_edit_dimension(uuid) FROM PUBLIC;
REVOKE ALL ON FUNCTION public.can_contribute_dimension(uuid) FROM PUBLIC;

GRANT EXECUTE ON FUNCTION public.is_super_admin() TO authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.is_admin() TO authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.manages_dimension(uuid) TO authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.manages_dimension_slug(text) TO authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.can_edit_dimension(uuid) TO authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.can_contribute_dimension(uuid) TO authenticated, service_role;

-- ----------------------------------------------------------------------------
-- Enable RLS on ALL 9 Tables
-- ----------------------------------------------------------------------------
ALTER TABLE public.profiles     ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_roles   ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.dimensions   ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.projects     ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.media_assets ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.content      ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products     ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.orders       ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.enquiries    ENABLE ROW LEVEL SECURITY;

-- ----------------------------------------------------------------------------
-- Least-Privilege Table Grants (public forms write through Edge Functions only)
-- ----------------------------------------------------------------------------
REVOKE ALL ON public.profiles, public.user_roles, public.dimensions,
              public.projects, public.media_assets, public.content,
              public.products, public.orders, public.enquiries
  FROM anon, authenticated;

-- Public visitors: read-only on public catalog/editorial tables (further filtered by RLS)
GRANT SELECT ON public.dimensions, public.projects, public.media_assets,
                public.content, public.products
  TO anon;

-- Authenticated users: minimum DML required for RLS-evaluated actions
GRANT SELECT, UPDATE, DELETE ON public.profiles TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.user_roles TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.dimensions TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.projects TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.media_assets TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.content TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.products TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.orders TO authenticated;
GRANT SELECT, UPDATE, DELETE ON public.enquiries TO authenticated;

-- ----------------------------------------------------------------------------
-- 1. PROFILES Policies
-- ----------------------------------------------------------------------------
CREATE POLICY profiles_select_own_or_admin
  ON public.profiles FOR SELECT TO authenticated
  USING (id = auth.uid() OR public.is_admin());

CREATE POLICY profiles_update_own_or_admin
  ON public.profiles FOR UPDATE TO authenticated
  USING (id = auth.uid() OR public.is_admin())
  WITH CHECK (id = auth.uid() OR public.is_admin());

CREATE POLICY profiles_delete_super_admin
  ON public.profiles FOR DELETE TO authenticated
  USING (public.is_super_admin());

-- ----------------------------------------------------------------------------
-- 2. USER_ROLES Policies (no self-escalation; super_admin protected)
-- ----------------------------------------------------------------------------
CREATE POLICY user_roles_select_own_or_admin
  ON public.user_roles FOR SELECT TO authenticated
  USING (user_id = auth.uid() OR public.is_admin());

CREATE POLICY user_roles_insert_admin
  ON public.user_roles FOR INSERT TO authenticated
  WITH CHECK (
    public.is_super_admin()
    OR (public.is_admin() AND role <> 'super_admin')
  );

CREATE POLICY user_roles_update_admin
  ON public.user_roles FOR UPDATE TO authenticated
  USING (
    public.is_super_admin()
    OR (public.is_admin() AND role <> 'super_admin')
  )
  WITH CHECK (
    public.is_super_admin()
    OR (public.is_admin() AND role <> 'super_admin')
  );

CREATE POLICY user_roles_delete_admin
  ON public.user_roles FOR DELETE TO authenticated
  USING (
    public.is_super_admin()
    OR (public.is_admin() AND role <> 'super_admin')
  );

-- ----------------------------------------------------------------------------
-- 3. DIMENSIONS Policies
-- ----------------------------------------------------------------------------
CREATE POLICY dimensions_select_public
  ON public.dimensions FOR SELECT TO anon, authenticated
  USING (is_published = true AND deleted_at IS NULL);

CREATE POLICY dimensions_select_staff
  ON public.dimensions FOR SELECT TO authenticated
  USING (public.can_contribute_dimension(id));

CREATE POLICY dimensions_insert_admin
  ON public.dimensions FOR INSERT TO authenticated
  WITH CHECK (public.is_admin());

CREATE POLICY dimensions_update_manager_or_admin
  ON public.dimensions FOR UPDATE TO authenticated
  USING (public.manages_dimension(id))
  WITH CHECK (public.manages_dimension(id));

CREATE POLICY dimensions_delete_admin
  ON public.dimensions FOR DELETE TO authenticated
  USING (public.is_admin());

-- ----------------------------------------------------------------------------
-- 4. PROJECTS Policies
-- ----------------------------------------------------------------------------
CREATE POLICY projects_select_public
  ON public.projects FOR SELECT TO anon, authenticated
  USING (
    is_public = true
    AND deleted_at IS NULL
    AND status IN ('in_development', 'active', 'released')
  );

CREATE POLICY projects_select_staff_or_owner
  ON public.projects FOR SELECT TO authenticated
  USING (
    owner_id = auth.uid()
    OR public.can_edit_dimension(dimension_id)
  );

CREATE POLICY projects_insert_contributor_or_editor
  ON public.projects FOR INSERT TO authenticated
  WITH CHECK (
    (owner_id = auth.uid() AND status = 'draft' AND is_public = false
      AND public.can_contribute_dimension(dimension_id))
    OR public.can_edit_dimension(dimension_id)
  );

CREATE POLICY projects_update_staff_or_owner
  ON public.projects FOR UPDATE TO authenticated
  USING (
    (owner_id = auth.uid() AND status IN ('draft', 'in_review') AND is_public = false
      AND public.can_contribute_dimension(dimension_id))
    OR public.can_edit_dimension(dimension_id)
  )
  WITH CHECK (
    (owner_id = auth.uid() AND status IN ('draft', 'in_review') AND is_public = false
      AND public.can_contribute_dimension(dimension_id))
    OR public.can_edit_dimension(dimension_id)
  );

CREATE POLICY projects_delete_manager_or_admin
  ON public.projects FOR DELETE TO authenticated
  USING (public.manages_dimension(dimension_id));

-- ----------------------------------------------------------------------------
-- 5. MEDIA_ASSETS Policies (contributors can only stage private/unpublished assets)
-- ----------------------------------------------------------------------------
CREATE POLICY media_select_public
  ON public.media_assets FOR SELECT TO anon, authenticated
  USING (
    is_public = true
    AND bucket = 'public-media'
    AND deleted_at IS NULL
  );

CREATE POLICY media_select_staff_or_owner
  ON public.media_assets FOR SELECT TO authenticated
  USING (
    uploaded_by = auth.uid()
    OR (dimension_id IS NOT NULL AND public.can_edit_dimension(dimension_id))
    OR public.is_admin()
  );

CREATE POLICY media_insert_staff
  ON public.media_assets FOR INSERT TO authenticated
  WITH CHECK (
    public.is_admin()
    OR (
      dimension_id IS NOT NULL
      AND (
        public.can_edit_dimension(dimension_id)
        OR (
          uploaded_by = auth.uid()
          AND is_public = false
          AND public.can_contribute_dimension(dimension_id)
        )
      )
    )
  );

CREATE POLICY media_update_staff_or_owner
  ON public.media_assets FOR UPDATE TO authenticated
  USING (
    public.is_admin()
    OR (dimension_id IS NOT NULL AND public.manages_dimension(dimension_id))
    OR (uploaded_by = auth.uid() AND is_public = false)
  )
  WITH CHECK (
    public.is_admin()
    OR (dimension_id IS NOT NULL AND public.manages_dimension(dimension_id))
    OR (uploaded_by = auth.uid() AND is_public = false)
  );

CREATE POLICY media_delete_manager_or_admin
  ON public.media_assets FOR DELETE TO authenticated
  USING (
    public.is_admin()
    OR (dimension_id IS NOT NULL AND public.manages_dimension(dimension_id))
  );

-- ----------------------------------------------------------------------------
-- 6. CONTENT Policies
-- ----------------------------------------------------------------------------
CREATE POLICY content_select_public
  ON public.content FOR SELECT TO anon, authenticated
  USING (
    status = 'published'
    AND deleted_at IS NULL
    AND (published_at IS NULL OR published_at <= now())
  );

CREATE POLICY content_select_staff_or_author
  ON public.content FOR SELECT TO authenticated
  USING (
    author_id = auth.uid()
    OR public.can_edit_dimension(dimension_id)
  );

CREATE POLICY content_insert_contributor_or_editor
  ON public.content FOR INSERT TO authenticated
  WITH CHECK (
    (author_id = auth.uid() AND status = 'draft'
      AND public.can_contribute_dimension(dimension_id))
    OR public.can_edit_dimension(dimension_id)
  );

CREATE POLICY content_update_contributor_or_editor
  ON public.content FOR UPDATE TO authenticated
  USING (
    (author_id = auth.uid() AND status IN ('draft', 'in_review')
      AND public.can_contribute_dimension(dimension_id))
    OR public.can_edit_dimension(dimension_id)
  )
  WITH CHECK (
    (author_id = auth.uid() AND status IN ('draft', 'in_review')
      AND public.can_contribute_dimension(dimension_id))
    OR public.can_edit_dimension(dimension_id)
  );

CREATE POLICY content_delete_manager_or_admin
  ON public.content FOR DELETE TO authenticated
  USING (public.manages_dimension(dimension_id));

-- ----------------------------------------------------------------------------
-- 7. PRODUCTS Policies
-- ----------------------------------------------------------------------------
CREATE POLICY products_select_public
  ON public.products FOR SELECT TO anon, authenticated
  USING (
    is_active = true
    AND status = 'published'
    AND deleted_at IS NULL
  );

CREATE POLICY products_select_staff
  ON public.products FOR SELECT TO authenticated
  USING (public.can_edit_dimension(dimension_id));

CREATE POLICY products_insert_editor_or_manager
  ON public.products FOR INSERT TO authenticated
  WITH CHECK (
    public.manages_dimension(dimension_id)
    OR (status = 'draft' AND public.can_edit_dimension(dimension_id))
  );

CREATE POLICY products_update_manager_or_admin
  ON public.products FOR UPDATE TO authenticated
  USING (public.manages_dimension(dimension_id))
  WITH CHECK (public.manages_dimension(dimension_id));

CREATE POLICY products_delete_manager_or_admin
  ON public.products FOR DELETE TO authenticated
  USING (public.manages_dimension(dimension_id));

-- ----------------------------------------------------------------------------
-- 8. ORDERS Policies (strict customer isolation; server-side creation)
-- ----------------------------------------------------------------------------
CREATE POLICY orders_select_own_or_fashion_admin
  ON public.orders FOR SELECT TO authenticated
  USING (
    customer_id = auth.uid()
    OR public.manages_dimension_slug('fashion')
  );

CREATE POLICY orders_insert_admin_only
  ON public.orders FOR INSERT TO authenticated
  WITH CHECK (public.is_admin());

CREATE POLICY orders_update_fashion_admin
  ON public.orders FOR UPDATE TO authenticated
  USING (public.manages_dimension_slug('fashion'))
  WITH CHECK (public.manages_dimension_slug('fashion'));

CREATE POLICY orders_delete_super_admin
  ON public.orders FOR DELETE TO authenticated
  USING (public.is_super_admin());

-- ----------------------------------------------------------------------------
-- 9. ENQUIRIES Policies (private inbox; public forms write via Edge Function)
-- ----------------------------------------------------------------------------
CREATE POLICY enquiries_select_manager_or_admin
  ON public.enquiries FOR SELECT TO authenticated
  USING (
    public.is_admin()
    OR (dimension_id IS NOT NULL AND public.manages_dimension(dimension_id))
  );

CREATE POLICY enquiries_update_manager_or_admin
  ON public.enquiries FOR UPDATE TO authenticated
  USING (
    public.is_admin()
    OR (dimension_id IS NOT NULL AND public.manages_dimension(dimension_id))
  )
  WITH CHECK (
    public.is_admin()
    OR (dimension_id IS NOT NULL AND public.manages_dimension(dimension_id))
  );

CREATE POLICY enquiries_delete_admin
  ON public.enquiries FOR DELETE TO authenticated
  USING (public.is_admin());

COMMIT;
