insert into public.profiles (id, display_name)
select
  id,
  coalesce(nullif(trim(raw_user_meta_data ->> 'display_name'), ''), 'Новый пользователь')
from auth.users
on conflict (id) do nothing;
