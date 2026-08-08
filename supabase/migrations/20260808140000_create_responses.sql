create type public.response_status as enum ('pending', 'accepted', 'rejected', 'cancelled');
create table public.responses (id uuid primary key default gen_random_uuid(), post_id uuid not null references public.posts(id) on delete cascade, user_id uuid not null references public.profiles(id) on delete cascade, status public.response_status not null default 'pending', created_at timestamptz not null default now(), updated_at timestamptz not null default now());
create index responses_post_status_idx on public.responses(post_id, status);
create unique index responses_one_active_per_user_idx on public.responses(post_id, user_id) where status in ('pending', 'accepted');
alter table public.responses enable row level security;
create policy "Participants read responses" on public.responses for select using (auth.uid() = user_id or exists (select 1 from public.posts where posts.id = post_id and posts.author_id = auth.uid()));
create policy "Users create own pending response" on public.responses for insert with check (auth.uid() = user_id and status = 'pending' and exists (select 1 from public.posts where posts.id = post_id and posts.author_id <> auth.uid() and posts.status = 'active' and posts.expires_at > now()));
create policy "Responders cancel own response" on public.responses for update using (auth.uid() = user_id) with check (auth.uid() = user_id and status = 'cancelled');
create or replace function public.accept_response(response_id uuid) returns void language plpgsql security definer set search_path = public as $$
declare target_post uuid;
declare responder uuid;
declare conversation uuid;
begin
  select post_id, user_id into target_post, responder from public.responses where id = response_id and status = 'pending';
  if target_post is null then raise exception 'Response is not pending'; end if;
  if not exists (select 1 from public.posts where id = target_post and author_id = auth.uid() and status = 'active') then raise exception 'Not allowed'; end if;
  update public.responses set status = 'rejected', updated_at = now() where post_id = target_post and status = 'pending' and id <> response_id;
  update public.responses set status = 'accepted', updated_at = now() where id = response_id;
  update public.posts set status = 'in_progress', updated_at = now() where id = target_post;
  insert into public.conversations (post_id) values (target_post) on conflict (post_id) do update set updated_at = now() returning id into conversation;
  insert into public.conversation_participants (conversation_id, user_id) values (conversation, auth.uid()), (conversation, responder) on conflict do nothing;
end;
$$;
revoke all on function public.accept_response(uuid) from public;
grant execute on function public.accept_response(uuid) to authenticated;
