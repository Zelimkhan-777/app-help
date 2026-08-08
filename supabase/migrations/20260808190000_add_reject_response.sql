create or replace function public.reject_response(response_id uuid) returns void language plpgsql security definer set search_path = public as $$
declare target_post uuid;
begin
  select post_id into target_post from public.responses where id = response_id and status = 'pending';
  if target_post is null then raise exception 'Response is not pending'; end if;
  if not exists (select 1 from public.posts where id = target_post and author_id = auth.uid()) then raise exception 'Not allowed'; end if;
  update public.responses set status = 'rejected', updated_at = now() where id = response_id;
end;
$$;
revoke all on function public.reject_response(uuid) from public;
grant execute on function public.reject_response(uuid) to authenticated;
