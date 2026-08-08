create or replace function public.list_active_posts()
returns table (id uuid, author_id uuid, author_name text, title text, description text, type public.post_type, category text, reward_type public.reward_type, reward_amount integer, status public.post_status, expires_at timestamptz, created_at timestamptz, location_label text, public_latitude double precision, public_longitude double precision)
language sql stable security definer set search_path = public as $$
  select p.id, p.author_id, pr.display_name, p.title, p.description, p.type, c.title, p.reward_type, p.reward_amount, p.status, p.expires_at, p.created_at,
    coalesce(p.public_location_label, 'В вашем районе'),
    case when p.public_location is null then null else st_y(p.public_location::geometry) end,
    case when p.public_location is null then null else st_x(p.public_location::geometry) end
  from public.posts p
  join public.profiles pr on pr.id = p.author_id
  join public.categories c on c.id = p.category_id
  where p.status = 'active' and p.expires_at > now()
  order by p.created_at desc;
$$;
revoke all on function public.list_active_posts() from public;
grant execute on function public.list_active_posts() to anon, authenticated;
