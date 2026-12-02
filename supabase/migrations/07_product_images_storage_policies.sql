-- Migration: 07_product_images_storage_policies.sql
-- Description: Ensure product-images bucket exists (public) and configure RLS policies
--              on storage.objects for staff (administrator / sales) so uploads & upserts
--              succeed without falling back to Base64.

-- 1. Ensure the public 'product-images' bucket exists
INSERT INTO storage.buckets (id, name, public)
VALUES ('product-images', 'product-images', true)
ON CONFLICT (id) DO UPDATE SET public = true;

-- 2. Create RLS policies on storage.objects for 'product-images' (idempotent, no DROP)
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies
    WHERE schemaname = 'storage'
      AND tablename = 'objects'
      AND policyname = 'Staff can select product images'
  ) THEN
    CREATE POLICY "Staff can select product images"
      ON storage.objects
      FOR SELECT
      TO authenticated
      USING (
        bucket_id = 'product-images'
        AND (
          COALESCE(((select auth.jwt()) -> 'app_metadata' -> 'roles')::jsonb, '[]'::jsonb) ? 'administrator'
          OR COALESCE(((select auth.jwt()) -> 'app_metadata' -> 'roles')::jsonb, '[]'::jsonb) ? 'sales'
        )
      );
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_policies
    WHERE schemaname = 'storage'
      AND tablename = 'objects'
      AND policyname = 'Staff can upload product images'
  ) THEN
    CREATE POLICY "Staff can upload product images"
      ON storage.objects
      FOR INSERT
      TO authenticated
      WITH CHECK (
        bucket_id = 'product-images'
        AND (
          COALESCE(((select auth.jwt()) -> 'app_metadata' -> 'roles')::jsonb, '[]'::jsonb) ? 'administrator'
          OR COALESCE(((select auth.jwt()) -> 'app_metadata' -> 'roles')::jsonb, '[]'::jsonb) ? 'sales'
        )
      );
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_policies
    WHERE schemaname = 'storage'
      AND tablename = 'objects'
      AND policyname = 'Staff can update product images'
  ) THEN
    CREATE POLICY "Staff can update product images"
      ON storage.objects
      FOR UPDATE
      TO authenticated
      USING (
        bucket_id = 'product-images'
        AND (
          COALESCE(((select auth.jwt()) -> 'app_metadata' -> 'roles')::jsonb, '[]'::jsonb) ? 'administrator'
          OR COALESCE(((select auth.jwt()) -> 'app_metadata' -> 'roles')::jsonb, '[]'::jsonb) ? 'sales'
        )
      )
      WITH CHECK (
        bucket_id = 'product-images'
        AND (
          COALESCE(((select auth.jwt()) -> 'app_metadata' -> 'roles')::jsonb, '[]'::jsonb) ? 'administrator'
          OR COALESCE(((select auth.jwt()) -> 'app_metadata' -> 'roles')::jsonb, '[]'::jsonb) ? 'sales'
        )
      );
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_policies
    WHERE schemaname = 'storage'
      AND tablename = 'objects'
      AND policyname = 'Staff can delete product images'
  ) THEN
    CREATE POLICY "Staff can delete product images"
      ON storage.objects
      FOR DELETE
      TO authenticated
      USING (
        bucket_id = 'product-images'
        AND (
          COALESCE(((select auth.jwt()) -> 'app_metadata' -> 'roles')::jsonb, '[]'::jsonb) ? 'administrator'
          OR COALESCE(((select auth.jwt()) -> 'app_metadata' -> 'roles')::jsonb, '[]'::jsonb) ? 'sales'
        )
      );
  END IF;
END $$;
