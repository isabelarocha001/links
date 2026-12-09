<script setup lang="ts">
type ProfileLink = { label: string; icon: string; url: string; enabled?: boolean }
type ProfileConfig = { name: string; avatar_url?: string; links: ProfileLink[] }

const fallbackProfile: ProfileConfig = {
  name: 'Sofia Belluci',
  links: [
    { label: 'PrivSex', icon: '🔥', url: 'https://privsex.com/sofiabelluci', enabled: true },
    { label: 'Telegram: canal de conteúdo', icon: '✈️', url: 'https://t.me/sofiabevip_bot?start=Pagina', enabled: true },
    { label: 'Instagram', icon: '📸', url: 'https://www.instagram.com/sofi.abelluci/', enabled: true },
    { label: 'X', icon: '𝕏', url: 'https://x.com/sofiabellucix', enabled: true },
  ] satisfies ProfileLink[],
}

const { data: profileData } = await useFetch<ProfileConfig>('/api/config', {
  query: { profile: 'sofiabelluci' },
})
const profile = computed(() => profileData.value ?? fallbackProfile)
const visibleLinks = computed(() => profile.value.links.filter((link) => link.enabled !== false))
const mainLink = computed(() => visibleLinks.value.find((link) => link.label === 'PrivSex'))
const telegramLink = computed(() => visibleLinks.value.find((link) => link.label.startsWith('Telegram:')))
const socialLinks = computed(() => visibleLinks.value
  .filter((link) => ['Instagram', 'X'].includes(link.label))
  .sort((a, b) => ['X', 'Instagram'].indexOf(a.label) - ['X', 'Instagram'].indexOf(b.label)))

useSeoMeta({
  title: () => `${profile.value.name} | links oficiais`,
  description: () => `Acesse o conteúdo e as redes oficiais de ${profile.value.name}.`,
})
</script>

<template>
  <main class="page sofia-page">
    <div class="bg-glow" aria-hidden="true"></div>
    <div class="bg-grain" aria-hidden="true"></div>

    <div class="container">
      <header class="hero">
        <div v-if="profile.avatar_url" class="photo-stage">
          <div class="photo-frame">
            <img
              :src="profile.avatar_url"
              class="hero-photo is-active"
              :alt="`Foto de ${profile.name}`"
              decoding="async"
              fetchpriority="high"
            />
            <div class="photo-shine" aria-hidden="true"></div>
            <div class="photo-vignette" aria-hidden="true"></div>
          </div>
        </div>
        <div v-else class="sofia-avatar-fallback" aria-hidden="true">S</div>
      </header>

      <section class="platforms-heading" aria-label="Links de Sofia Belluci">
        <h1>Escolha onde acessar meu conteúdo exclusivo</h1>
      </section>

      <section v-if="mainLink" class="main-cards main-cards--single" aria-label="Conteúdo exclusivo">
        <div class="card-col">
          <a
            class="lux-card lux-card--row lux-card--privsex"
            :href="mainLink.url"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span class="card-icon card-icon--thumb privsex-shirt-logo" aria-hidden="true">
              <svg viewBox="0 0 96 52" role="presentation">
                <path d="M35 16 29 7l11 5 8-9 8 9 11-5-6 9" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
                <path d="M31 17h34l-3 7H34z" fill="currentColor" />
                <text x="48" y="43" text-anchor="middle">PrivSex</text>
              </svg>
            </span>
            <h2 class="card-title">{{ mainLink.label }}</h2>
            <span class="card-row-action" aria-hidden="true">↗</span>
          </a>
        </div>
        <div v-if="telegramLink" class="card-col">
          <a
            class="lux-card lux-card--row lux-card--telegram"
            :href="telegramLink.url"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span class="card-icon card-icon--thumb sofia-telegram-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="30" height="30" fill="currentColor">
                <path d="M21.7 3.3 18.5 20c-.2 1.2-.9 1.5-1.8.9l-5-3.7-2.4 2.3c-.3.3-.5.5-1 .5l.4-5.1 9.3-8.4c.4-.4-.1-.6-.6-.2L6 13.5 1 12c-1.1-.3-1.1-1 .2-1.5L20.5 3c.9-.3 1.6.2 1.2.3Z" />
              </svg>
            </span>
            <h2 class="card-title">{{ telegramLink.label }}</h2>
            <span class="card-row-action" aria-hidden="true">↗</span>
          </a>
        </div>
      </section>

      <footer class="bio-block">
        <p class="social-links-label">Me encontre nas redes</p>
        <nav class="social-links" aria-label="Redes sociais de Sofia Belluci">
          <a
            v-for="link in socialLinks"
            :key="link.label"
            class="x-profile-link"
            :href="link.url"
            target="_blank"
            rel="noopener noreferrer"
            :aria-label="link.label === 'X' ? 'Perfil de Sofia no X' : 'Perfil de Sofia no Instagram'"
          >
            <svg v-if="link.label === 'X'" class="x-profile-icon" viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.727-8.451L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
            <svg v-else class="instagram-profile-icon" viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
              <rect x="3" y="3" width="18" height="18" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.5" cy="6.7" r=".8" fill="currentColor" stroke="none" />
            </svg>
          </a>
        </nav>
        <p class="bio-copy">{{ profile.name }}</p>
      </footer>
    </div>
  </main>
</template>

<style scoped>
.sofia-page { color: #fff; }
.sofia-page .container { padding: max(20px, env(safe-area-inset-top)) 0 max(24px, env(safe-area-inset-bottom)); }
.sofia-page .hero { margin-bottom: 12px; }
.sofia-page .photo-frame { height: auto; aspect-ratio: 3 / 4; }
.sofia-page .hero-photo { object-fit: contain; object-position: center; }
.sofia-avatar-fallback { width: 112px; height: 112px; display: grid; place-items: center; margin: 14px auto 22px; border: 1px solid rgba(79, 173, 255, .42); border-radius: 50%; background: radial-gradient(circle at 34% 28%, rgba(79, 173, 255, .2), transparent 57%), linear-gradient(145deg, #14212c, #0d151e); box-shadow: 0 12px 30px rgba(0, 0, 0, .32); color: #bfe3ff; font-size: 2.4rem; font-weight: 700; }
.sofia-page .platforms-heading h1 { max-width: 26ch; margin-inline: auto; }
.sofia-page .main-cards { width: 100%; max-width: 520px; margin-inline: auto; }
.sofia-page .main-cards .lux-card--row { grid-template-columns: 56px minmax(0, 1fr) 28px; }
.sofia-page .privsex-shirt-logo { color: #80d5ff; }
.sofia-page .sofia-telegram-icon { color: #80d5ff; }
.sofia-page .bio-block { border-top-color: rgba(79, 173, 255, .2); }
.sofia-page .x-profile-link { border-color: rgba(79, 173, 255, .3); }
.sofia-page .x-profile-link:hover { border-color: rgba(79, 173, 255, .62); }
.sofia-page .bio-copy { color: rgba(191, 227, 255, .62); }
@media (max-width: 700px) {
  .sofia-page .photo-frame { height: clamp(270px, 43dvh, 380px); aspect-ratio: auto; }
  .sofia-page .hero-photo { object-fit: cover; object-position: center 65%; }
}
@media (max-width: 420px) {
  .sofia-page .container { padding-inline: 12px; }
}
</style>
