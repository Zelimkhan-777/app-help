insert into public.categories (slug, title) values
  ('home-help', 'Бытовая помощь'),
  ('transport', 'Транспорт'),
  ('tech', 'Техника'),
  ('delivery', 'Доставка'),
  ('things', 'Вещи'),
  ('animals', 'Животные'),
  ('education', 'Обучение'),
  ('other', 'Другое')
on conflict (slug) do update set title = excluded.title;
