create extension if not exists postgis;
alter table public.posts add column private_location geography(Point, 4326), add column public_location geography(Point, 4326), add column public_location_label text;
create index posts_public_location_idx on public.posts using gist (public_location);
create or replace function public.nearby_active_posts(lat double precision, lng double precision, radius_m integer default 5000) returns setof public.posts language sql stable security invoker as $$ select * from public.posts where status = 'active' and expires_at > now() and public_location is not null and st_dwithin(public_location, st_setsrid(st_makepoint(lng, lat), 4326)::geography, radius_m) order by st_distance(public_location, st_setsrid(st_makepoint(lng, lat), 4326)::geography) $$;
