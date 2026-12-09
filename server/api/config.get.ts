/** GET /api/config?profile=main|sofiabelluci */
export default defineEventHandler(async (event) => {
  const requestedProfile = getQuery(event).profile
  const profileId = typeof requestedProfile === 'string' ? requestedProfile : 'main'

  const defaults = {
    main: {
      name: 'Wanessa',
      bio: 'língua bifurcada · o resto tu descobre 👅',
      avatar_url: '',
      highlight_label: 'PrivSex',
      quiz_enabled: false,
      links: [
        { label: 'PrivSex', icon: '🔥', url: 'https://privsex.com/wanessa', enabled: true },
        { label: 'Telegram VIP', icon: '⭐', url: '/assinaturavip', enabled: true },
        { label: 'WhatsApp', icon: '💬', url: 'https://wa.me/5547992750967', enabled: false },
      ],
    },
    sofiabelluci: {
      name: 'Sofia Belluci',
      bio: '',
      avatar_url: '',
      highlight_label: 'PrivSex',
      quiz_enabled: false,
      links: [
        { label: 'PrivSex', icon: '🔥', url: 'https://privsex.com/sofiabelluci', enabled: true },
        { label: 'Telegram: canal de conteúdo', icon: '✈️', url: 'https://t.me/sofiabevip_bot?start=Pagina', enabled: true },
        { label: 'Instagram', icon: '📸', url: 'https://www.instagram.com/sofi.abelluci/', enabled: true },
        { label: 'X', icon: '𝕏', url: 'https://x.com/sofiabellucix', enabled: true },
      ],
    },
  }

  if (!Object.prototype.hasOwnProperty.call(defaults, profileId)) {
    throw createError({ statusCode: 400, statusMessage: 'Perfil inválido.' })
  }

  const fallback = defaults[profileId as keyof typeof defaults]
  const supabase = useAnonSupabase()
  const { data, error } = await supabase
    .from('link_page_config')
    .select('name, bio, avatar_url, links, highlight_label, quiz_enabled, updated_at')
    .eq('id', profileId)
    .maybeSingle()

  if (error || !data) {
    if (error) console.error(`[api/config] Falha ao carregar perfil ${profileId}:`, error.message)
    return fallback
  }

  const bio = (data.bio || '').trim()
  if (!bio || /creator|conteúdo\s*&?\s*links|content\s*&?\s*links/i.test(bio)) {
    data.bio = fallback.bio
  }

  if (!data.highlight_label || !String(data.highlight_label).trim()) {
    data.highlight_label = fallback.highlight_label
  }

  data.quiz_enabled = data.quiz_enabled === true
  return data
})
