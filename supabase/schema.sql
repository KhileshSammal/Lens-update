-- Lens & Latitude — Supabase PostgreSQL Schema & Row Level Security (RLS)
-- Run this SQL script once in your Supabase SQL Editor to provision all tables,
-- constraints, indexes, real-time publications, and security policies.

-- ============================================================================
-- 1. TABLES
-- ============================================================================

CREATE TABLE IF NOT EXISTS public.users (
  uid TEXT PRIMARY KEY CHECK (uid ~ '^[a-zA-Z0-9_-]{1,128}$'),
  display_name TEXT NOT NULL CHECK (char_length(btrim(display_name)) BETWEEN 1 AND 100),
  photo_url TEXT NULL CHECK (photo_url IS NULL OR (char_length(photo_url) <= 500 AND photo_url ~ '^https://.*')),
  role TEXT NOT NULL DEFAULT 'explorer' CHECK (role IN ('explorer', 'admin')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.user_private_info (
  uid TEXT PRIMARY KEY REFERENCES public.users(uid) ON DELETE CASCADE,
  email TEXT NOT NULL CHECK (char_length(email) BETWEEN 5 AND 160 AND email ~ '^[^\s@]+@[^\s@]+\.[^\s@]+$'),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.admins (
  uid TEXT PRIMARY KEY CHECK (uid ~ '^[a-zA-Z0-9_-]{1,128}$'),
  email TEXT NOT NULL CHECK (char_length(email) BETWEEN 5 AND 160),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.saved_routes (
  id TEXT PRIMARY KEY CHECK (id ~ '^[a-zA-Z0-9_-]{1,128}$'),
  route_id TEXT NOT NULL CHECK (route_id ~ '^[a-zA-Z0-9_-]{1,128}$'),
  user_id TEXT NOT NULL REFERENCES public.users(uid) ON DELETE CASCADE,
  item_type TEXT NOT NULL CHECK (item_type IN ('blog', 'destination')),
  title TEXT NOT NULL CHECK (char_length(btrim(title)) BETWEEN 1 AND 200),
  slug TEXT NOT NULL CHECK (char_length(btrim(slug)) BETWEEN 1 AND 160),
  tag TEXT NOT NULL DEFAULT '' CHECK (char_length(tag) <= 80),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (user_id, route_id)
);

CREATE TABLE IF NOT EXISTS public.newsletter_subscribers (
  id TEXT PRIMARY KEY CHECK (id ~ '^[a-zA-Z0-9_-]{1,128}$'),
  email TEXT NOT NULL CHECK (char_length(email) BETWEEN 5 AND 160 AND email ~ '^[^\s@]+@[^\s@]+\.[^\s@]+$'),
  source TEXT NOT NULL CHECK (source IN ('footer', 'modal', 'webmcp')),
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'unsubscribed')),
  subscribed_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.blog_comments (
  id TEXT PRIMARY KEY CHECK (id ~ '^[a-zA-Z0-9_-]{1,128}$'),
  post_id TEXT NOT NULL CHECK (post_id ~ '^[a-zA-Z0-9_-]{2,128}$'),
  author_name TEXT NOT NULL CHECK (char_length(btrim(author_name)) BETWEEN 1 AND 80),
  author_uid TEXT NULL CHECK (author_uid IS NULL OR author_uid ~ '^[a-zA-Z0-9_-]{1,128}$'),
  comment TEXT NOT NULL CHECK (char_length(btrim(comment)) BETWEEN 2 AND 2000),
  status TEXT NOT NULL DEFAULT 'published' CHECK (status IN ('published', 'hidden')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.travel_inquiries (
  id TEXT PRIMARY KEY CHECK (id ~ '^[a-zA-Z0-9_-]{1,128}$'),
  name TEXT NOT NULL CHECK (char_length(btrim(name)) BETWEEN 1 AND 120),
  email TEXT NOT NULL CHECK (char_length(email) BETWEEN 5 AND 160 AND email ~ '^[^\s@]+@[^\s@]+\.[^\s@]+$'),
  destination TEXT NOT NULL CHECK (char_length(btrim(destination)) BETWEEN 1 AND 160),
  travelers TEXT NOT NULL CHECK (char_length(btrim(travelers)) BETWEEN 1 AND 60),
  travel_window TEXT NOT NULL CHECK (char_length(btrim(travel_window)) BETWEEN 1 AND 80),
  inquiry_type TEXT NOT NULL CHECK (char_length(btrim(inquiry_type)) BETWEEN 1 AND 120),
  message TEXT NOT NULL CHECK (char_length(btrim(message)) BETWEEN 3 AND 4000),
  user_id TEXT NULL CHECK (user_id IS NULL OR user_id ~ '^[a-zA-Z0-9_-]{1,128}$'),
  status TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'reviewed', 'archived')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.shop_orders (
  id TEXT PRIMARY KEY CHECK (id ~ '^[a-zA-Z0-9_-]{1,128}$'),
  user_id TEXT NULL CHECK (user_id IS NULL OR user_id ~ '^[a-zA-Z0-9_-]{1,128}$'),
  customer_email TEXT NULL CHECK (customer_email IS NULL OR (char_length(customer_email) BETWEEN 5 AND 160 AND customer_email ~ '^[^\s@]+@[^\s@]+\.[^\s@]+$')),
  item_count INTEGER NOT NULL CHECK (item_count BETWEEN 1 AND 100),
  total_inr NUMERIC NOT NULL CHECK (total_inr BETWEEN 1 AND 10000000),
  item_summary TEXT NOT NULL CHECK (char_length(btrim(item_summary)) BETWEEN 1 AND 1000),
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'completed', 'cancelled')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ============================================================================
-- 2. INDEXES
-- ============================================================================

CREATE INDEX IF NOT EXISTS idx_saved_routes_user_id ON public.saved_routes (user_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_blog_comments_post_status ON public.blog_comments (post_id, status, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_newsletter_subscribed_at ON public.newsletter_subscribers (subscribed_at DESC);
CREATE INDEX IF NOT EXISTS idx_travel_inquiries_user_created ON public.travel_inquiries (user_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_shop_orders_user_created ON public.shop_orders (user_id, created_at DESC);

-- ============================================================================
-- 3. ADMIN CHECK HELPER
-- ============================================================================

CREATE OR REPLACE FUNCTION public.is_verified_admin()
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT auth.role() = 'authenticated' AND (
    lower(coalesce(auth.jwt() ->> 'email', '')) = 'khileshsammal.work@gmail.com'
    OR EXISTS (
      SELECT 1 FROM public.admins a WHERE a.uid = auth.uid()::text
    )
  );
$$;

-- ============================================================================
-- 4. ROW LEVEL SECURITY (RLS)
-- ============================================================================

ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_private_info ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.admins ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.saved_routes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.newsletter_subscribers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.blog_comments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.travel_inquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.shop_orders ENABLE ROW LEVEL SECURITY;

-- Users
DROP POLICY IF EXISTS "users_select_own_or_admin" ON public.users;
CREATE POLICY "users_select_own_or_admin" ON public.users
  FOR SELECT USING (auth.uid()::text = uid OR public.is_verified_admin());

DROP POLICY IF EXISTS "users_insert_own" ON public.users;
CREATE POLICY "users_insert_own" ON public.users
  FOR INSERT WITH CHECK (auth.uid()::text = uid AND role = 'explorer');

DROP POLICY IF EXISTS "users_update_own_or_admin" ON public.users;
CREATE POLICY "users_update_own_or_admin" ON public.users
  FOR UPDATE USING (auth.uid()::text = uid OR public.is_verified_admin())
  WITH CHECK (
    public.is_verified_admin()
    OR (auth.uid()::text = uid AND role = 'explorer')
  );

-- User Private Info (PII isolated)
DROP POLICY IF EXISTS "user_private_select_own_or_admin" ON public.user_private_info;
CREATE POLICY "user_private_select_own_or_admin" ON public.user_private_info
  FOR SELECT USING (auth.uid()::text = uid OR public.is_verified_admin());

DROP POLICY IF EXISTS "user_private_upsert_own" ON public.user_private_info;
CREATE POLICY "user_private_upsert_own" ON public.user_private_info
  FOR INSERT WITH CHECK (auth.uid()::text = uid);

DROP POLICY IF EXISTS "user_private_update_own_or_admin" ON public.user_private_info;
CREATE POLICY "user_private_update_own_or_admin" ON public.user_private_info
  FOR UPDATE USING (auth.uid()::text = uid OR public.is_verified_admin())
  WITH CHECK (auth.uid()::text = uid OR public.is_verified_admin());

-- Admins registry
DROP POLICY IF EXISTS "admins_select_own_or_admin" ON public.admins;
CREATE POLICY "admins_select_own_or_admin" ON public.admins
  FOR SELECT USING (auth.uid()::text = uid OR public.is_verified_admin());

DROP POLICY IF EXISTS "admins_manage_admin_only" ON public.admins;
CREATE POLICY "admins_manage_admin_only" ON public.admins
  FOR ALL USING (public.is_verified_admin())
  WITH CHECK (public.is_verified_admin());

-- Saved Routes
DROP POLICY IF EXISTS "saved_routes_select_own_or_admin" ON public.saved_routes;
CREATE POLICY "saved_routes_select_own_or_admin" ON public.saved_routes
  FOR SELECT USING (auth.uid()::text = user_id OR public.is_verified_admin());

DROP POLICY IF EXISTS "saved_routes_insert_own" ON public.saved_routes;
CREATE POLICY "saved_routes_insert_own" ON public.saved_routes
  FOR INSERT WITH CHECK (auth.uid()::text = user_id);

DROP POLICY IF EXISTS "saved_routes_delete_own_or_admin" ON public.saved_routes;
CREATE POLICY "saved_routes_delete_own_or_admin" ON public.saved_routes
  FOR DELETE USING (auth.uid()::text = user_id OR public.is_verified_admin());

-- Newsletter Subscribers (PII read restricted to admin)
DROP POLICY IF EXISTS "newsletter_insert_public" ON public.newsletter_subscribers;
CREATE POLICY "newsletter_insert_public" ON public.newsletter_subscribers
  FOR INSERT WITH CHECK (status = 'active');

DROP POLICY IF EXISTS "newsletter_select_admin" ON public.newsletter_subscribers;
CREATE POLICY "newsletter_select_admin" ON public.newsletter_subscribers
  FOR SELECT USING (public.is_verified_admin());

DROP POLICY IF EXISTS "newsletter_update_admin" ON public.newsletter_subscribers;
CREATE POLICY "newsletter_update_admin" ON public.newsletter_subscribers
  FOR UPDATE USING (public.is_verified_admin())
  WITH CHECK (public.is_verified_admin());

DROP POLICY IF EXISTS "newsletter_delete_admin" ON public.newsletter_subscribers;
CREATE POLICY "newsletter_delete_admin" ON public.newsletter_subscribers
  FOR DELETE USING (public.is_verified_admin());

-- Blog Comments
DROP POLICY IF EXISTS "comments_select_published_or_admin" ON public.blog_comments;
CREATE POLICY "comments_select_published_or_admin" ON public.blog_comments
  FOR SELECT USING (status = 'published' OR public.is_verified_admin());

DROP POLICY IF EXISTS "comments_insert_public" ON public.blog_comments;
CREATE POLICY "comments_insert_public" ON public.blog_comments
  FOR INSERT WITH CHECK (
    status = 'published'
    AND (
      public.is_verified_admin()
      OR (
        author_name !~* 'khilesh\s*sammal'
        AND (author_uid IS NULL OR author_uid = auth.uid()::text)
      )
    )
  );

DROP POLICY IF EXISTS "comments_update_admin" ON public.blog_comments;
CREATE POLICY "comments_update_admin" ON public.blog_comments
  FOR UPDATE USING (public.is_verified_admin())
  WITH CHECK (public.is_verified_admin());

DROP POLICY IF EXISTS "comments_delete_author_or_admin" ON public.blog_comments;
CREATE POLICY "comments_delete_author_or_admin" ON public.blog_comments
  FOR DELETE USING (public.is_verified_admin() OR (author_uid IS NOT NULL AND author_uid = auth.uid()::text));

-- Travel Inquiries
DROP POLICY IF EXISTS "inquiries_select_own_or_admin" ON public.travel_inquiries;
CREATE POLICY "inquiries_select_own_or_admin" ON public.travel_inquiries
  FOR SELECT USING (public.is_verified_admin() OR (user_id IS NOT NULL AND user_id = auth.uid()::text));

DROP POLICY IF EXISTS "inquiries_insert_public" ON public.travel_inquiries;
CREATE POLICY "inquiries_insert_public" ON public.travel_inquiries
  FOR INSERT WITH CHECK (
    status = 'new'
    AND (user_id IS NULL OR user_id = auth.uid()::text)
  );

DROP POLICY IF EXISTS "inquiries_update_admin" ON public.travel_inquiries;
CREATE POLICY "inquiries_update_admin" ON public.travel_inquiries
  FOR UPDATE USING (public.is_verified_admin())
  WITH CHECK (public.is_verified_admin());

DROP POLICY IF EXISTS "inquiries_delete_admin" ON public.travel_inquiries;
CREATE POLICY "inquiries_delete_admin" ON public.travel_inquiries
  FOR DELETE USING (public.is_verified_admin());

-- Shop Orders
DROP POLICY IF EXISTS "orders_select_own_or_admin" ON public.shop_orders;
CREATE POLICY "orders_select_own_or_admin" ON public.shop_orders
  FOR SELECT USING (public.is_verified_admin() OR (user_id IS NOT NULL AND user_id = auth.uid()::text));

DROP POLICY IF EXISTS "orders_insert_public" ON public.shop_orders;
CREATE POLICY "orders_insert_public" ON public.shop_orders
  FOR INSERT WITH CHECK (
    status = 'pending'
    AND (user_id IS NULL OR user_id = auth.uid()::text)
  );

DROP POLICY IF EXISTS "orders_update_admin" ON public.shop_orders;
CREATE POLICY "orders_update_admin" ON public.shop_orders
  FOR UPDATE USING (public.is_verified_admin())
  WITH CHECK (public.is_verified_admin());

DROP POLICY IF EXISTS "orders_delete_admin" ON public.shop_orders;
CREATE POLICY "orders_delete_admin" ON public.shop_orders
  FOR DELETE USING (public.is_verified_admin());

-- ============================================================================
-- 5. SUPABASE REALTIME PUBLICATION
-- ============================================================================

DO $$
BEGIN
  ALTER PUBLICATION supabase_realtime ADD TABLE
    public.saved_routes,
    public.blog_comments,
    public.newsletter_subscribers,
    public.travel_inquiries,
    public.shop_orders;
EXCEPTION
  WHEN duplicate_object THEN NULL;
END $$;
