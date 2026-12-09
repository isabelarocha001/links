update public.link_page_config
set links = links || jsonb_build_array(
  jsonb_build_object(
    'label', 'Telegram: canal de conteúdo',
    'icon', '✈️',
    'url', 'https://t.me/sofiabevip_bot?start=Pagina',
    'enabled', true
  )
),
updated_at = now()
where id = 'sofiabelluci'
  and not exists (
    select 1
    from jsonb_array_elements(links) as existing_link
    where existing_link->>'label' = 'Telegram: canal de conteúdo'
  );
