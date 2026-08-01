/*
# Storage bucket policies for user-files

1. Storage
- Public bucket 'user-files' for user file uploads.
2. Security
- Authenticated users can read all objects (public bucket).
- Authenticated users can upload/update/delete only objects under their own uid prefix.
*/

INSERT INTO storage.buckets (id, name, public)
VALUES ('user-files', 'user-files', true)
ON CONFLICT (id) DO NOTHING;

DROP POLICY IF EXISTS "read_user_files" ON storage.objects;
CREATE POLICY "read_user_files" ON storage.objects FOR SELECT
  TO authenticated USING (bucket_id = 'user-files');

DROP POLICY IF EXISTS "insert_user_files" ON storage.objects;
CREATE POLICY "insert_user_files" ON storage.objects FOR INSERT
  TO authenticated WITH CHECK (bucket_id = 'user-files' AND (storage.foldername(name))[1] = auth.uid()::text);

DROP POLICY IF EXISTS "update_user_files" ON storage.objects;
CREATE POLICY "update_user_files" ON storage.objects FOR UPDATE
  TO authenticated USING (bucket_id = 'user-files' AND (storage.foldername(name))[1] = auth.uid()::text)
  WITH CHECK (bucket_id = 'user-files' AND (storage.foldername(name))[1] = auth.uid()::text);

DROP POLICY IF EXISTS "delete_user_files" ON storage.objects;
CREATE POLICY "delete_user_files" ON storage.objects FOR DELETE
  TO authenticated USING (bucket_id = 'user-files' AND (storage.foldername(name))[1] = auth.uid()::text);
