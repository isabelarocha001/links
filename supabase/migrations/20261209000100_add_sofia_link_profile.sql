insert into public.link_page_config (
  id,
  name,
  bio,
  avatar_url,
  links,
  highlight_label,
  quiz_enabled
)
values (
  'sofiabelluci',
  'Sofia Belluci',
  '',
  '',
  '[
    {"label":"PrivSex","icon":"🔥","url":"https://privsex.com/sofiabelluci","enabled":true},
    {"label":"Instagram","icon":"📸","url":"https://www.instagram.com/sofi.abelluci/","enabled":true},
    {"label":"X","icon":"𝕏","url":"https://x.com/sofiabellucix","enabled":true}
  ]'::jsonb,
  'PrivSex',
  false
)
on conflict (id) do nothing;
