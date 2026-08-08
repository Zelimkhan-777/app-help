drop policy if exists "Active posts readable" on public.posts;
drop function if exists public.nearby_active_posts(double precision, double precision, integer);
create policy "Authors read own posts" on public.posts for select using (auth.uid() = author_id);

create or replace function public.nearby_active_posts(lat double precision, lng double precision, radius_m integer default 5000)
returns table (id uuid, author_id uuid, title text, description text, type public.post_type, category_id uuid, reward_type public.reward_type, reward_amount integer, status public.post_status, expires_at timestamptz, created_at timestamptz, public_location_label text, public_latitude double precision, public_longitude double precision, distance_m double precision)
language sql stable security definer set search_path = public as $$
  select p.id, p.author_id, p.title, p.description, p.type, p.category_id, p.reward_type, p.reward_amount, p.status, p.expires_at, p.created_at, p.public_location_label,
    st_y(p.public_location::geometry), st_x(p.public_location::geometry), st_distance(p.public_location, st_setsrid(st_makepoint(lng, lat), 4326)::geography)
  from public.posts p where p.status = 'active' and p.expires_at > now() and p.public_location is not null and st_dwithin(p.public_location, st_setsrid(st_makepoint(lng, lat), 4326)::geography, radius_m)
  order by st_distance(p.public_location, st_setsrid(st_makepoint(lng, lat), 4326)::geography);
$$;
revoke all on function public.nearby_active_posts(double precision, double precision, integer) from public;
grant execute on function public.nearby_active_posts(double precision, double precision, integer) to anon, authenticated;
