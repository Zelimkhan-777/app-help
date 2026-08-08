create policy "Authors add images to own posts"
  on public.post_images
  for insert
  to authenticated
  with check (
    exists (
      select 1 from public.posts
      where posts.id = post_images.post_id
        and posts.author_id = auth.uid()
    )
  );
