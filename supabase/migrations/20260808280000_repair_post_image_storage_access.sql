grant usage on schema storage to authenticated;
grant select, insert, delete on table storage.objects to authenticated;

drop policy if exists "Users upload own post images" on storage.objects;
drop policy if exists "Users read own post images" on storage.objects;
drop policy if exists "Users delete own post images" on storage.objects;

create policy "Users upload own post images"
  on storage.objects for insert to authenticated
  with check (bucket_id = 'post-images' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "Users read own post images"
  on storage.objects for select to authenticated
  using (bucket_id = 'post-images' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "Users delete own post images"
  on storage.objects for delete to authenticated
  using (bucket_id = 'post-images' and (storage.foldername(name))[1] = auth.uid()::text);
