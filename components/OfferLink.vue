<script setup lang="ts">
const props = defineProps<{
  brand: 'privsex' | 'vip' | 'public' | 'whatsapp'
  titleText: string
  subtitle: string
}>()
const index = { privsex: 0, vip: 1, public: 2, whatsapp: 3 }[props.brand]
</script>

<template>
  <a :class="['offer-link', 'o' + index]" :style="{ '--i': index }">
    <svg class="stamp" viewBox="0 0 150 86" fill="none" stroke="currentColor" aria-hidden="true">
      <template v-for="j in 16" :key="j">
        <path v-if="brand === 'privsex'" :d="'M0 '+(35+j*5)+' Q85 '+(-70+j*8)+' 155 '+(77-j*5)" />
        <ellipse v-else-if="brand === 'whatsapp'" cx="110" cy="38" :rx="6*j-4" :ry="5*j-3" />
        <path v-else :d="'M'+(j-1)*10+' 95l80-110'" :stroke-dasharray="brand === 'public' ? '2 7' : undefined" :stroke-width="brand === 'public' ? 3 : 1" />
      </template>
    </svg>
    <span aria-hidden="true" class="edge-spark"></span>
    <span aria-hidden="true" class="glint"></span>
    <span aria-hidden="true" class="ripple"></span>
    <span class="mark" aria-hidden="true">
      <svg v-if="brand === 'privsex'" viewBox="0 0 24 24" fill="currentColor"><path d="M24 4.003h-4.015c-3.45 0-5.3.197-6.748 1.957a7.996 7.996 0 1 0 2.103 9.211c3.182-.231 5.39-2.134 6.085-5.173 0 0-2.399.585-4.43 0 4.018-.777 6.333-3.037 7.005-5.995zM5.61 11.999A2.391 2.391 0 0 1 9.28 9.97a2.966 2.966 0 0 1 2.998-2.528h.008c-.92 1.778-1.407 3.352-1.998 5.263A2.392 2.392 0 0 1 5.61 12Zm2.386-7.996a7.996 7.996 0 1 0 7.996 7.996 7.996 7.996 0 0 0-7.996-7.996Zm0 10.394A2.399 2.399 0 1 1 10.395 12a2.396 2.396 0 0 1-2.399 2.398Z"/></svg>
      <svg v-else-if="brand === 'whatsapp'" viewBox="0 0 24 24" width="28" height="28" fill="#fff" xmlns="http://www.w3.org/2000/svg"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
      <svg v-else viewBox="0 0 40 40" fill="currentColor"><path d="M4 19 33 7q3-1 2 3l-5 23q-.6 2-3 1l-10-8q-1-1 1-3l10-10-15 10z"/></svg>
    </span>
    <span class="copyx"><strong>{{ titleText }}</strong><small>{{ subtitle }}</small></span>
    <span class="go" aria-hidden="true">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 19 19 5M6 5h13v13"/></svg>
    </span>
  </a>
</template>
