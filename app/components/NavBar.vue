<script setup lang="ts">
import { profile } from '~/data/site'
const open = usePalette()
const nav = [
  { label: 'projects', to: '/#projects' },
  { label: 'ai', to: '/#ai' },
  { label: 'stack', to: '/#stack' },
  { label: 'experience', to: '/#experience' },
  { label: 'contact', to: '/#contact' },
]
const theme = ref<'dark' | 'light'>('dark')
onMounted(() => { theme.value = (document.documentElement.dataset.theme as 'dark' | 'light') || 'dark' })
function toggleTheme() {
  theme.value = theme.value === 'dark' ? 'light' : 'dark'
  document.documentElement.dataset.theme = theme.value
  try { localStorage.setItem('theme', theme.value) } catch {}
}
</script>

<template>
  <header class="sticky top-0 z-40 border-b border-line bg-bg/80 backdrop-blur-xl">
    <div class="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-5 sm:px-8">
      <NuxtLink to="/" class="flex items-center gap-2.5" aria-label="Shehbaz Asif, home">
        <svg viewBox="0 0 8 8" class="size-6 text-accent" shape-rendering="crispEdges" fill="currentColor" aria-hidden="true"><path d="M1 1h2v2H1zM3 3h2v2H3zM1 5h2v2H1zM5 5h2v2H5zM5 1h2v2H5z" opacity=".35" /><path d="M1 1h2v2H1zM3 3h2v2H3zM1 5h2v2H1zM5 5h2v2H5z" /></svg>
        <span class="font-pixel text-[17px] font-bold uppercase tracking-tight">{{ profile.first }}<span class="text-accent">.dev</span></span>
      </NuxtLink>
      <nav aria-label="Primary" class="hidden lg:block">
        <ul class="flex items-center gap-1 font-mono text-[13px] uppercase tracking-[0.08em] text-dim">
          <li v-for="n in nav" :key="n.to">
            <NuxtLink :to="n.to" class="px-3 py-2 transition-colors hover:text-fg"><span class="text-accent">/</span> {{ n.label }}</NuxtLink>
          </li>
        </ul>
      </nav>
      <div class="flex items-center gap-2">
        <button type="button" class="grid size-11 place-items-center bg-panel-2 text-dim ring-1 ring-inset ring-line transition hover:text-accent" :aria-label="theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'" @click="toggleTheme">
          <PixelIcon :name="theme === 'dark' ? 'sun' : 'moon'" class="size-[18px]" />
        </button>
        <button type="button" class="flex h-11 items-center gap-2 bg-panel-2 px-3.5 font-mono text-[13px] uppercase text-dim ring-1 ring-inset ring-line transition hover:text-fg" aria-label="Open command menu" @click="open = true">
          <svg viewBox="0 0 9 9" class="size-4" shape-rendering="crispEdges" fill="currentColor" aria-hidden="true"><path d="M2 0h3v1H2zM1 1h1v1H1zM5 1h1v1H5zM0 2h1v3H0zM6 2h1v3H6zM1 5h1v1H1zM5 5h1v1H5zM2 6h3v1H2zM6 6h1v1H6zM7 7h1v1H7zM8 8h1v1H8z" /></svg>
          <span class="hidden sm:inline">Search</span><kbd class="hidden sm:inline">⌘K</kbd>
        </button>
        <a :href="`mailto:${profile.email}`" class="btn btn-accent !h-11 !px-4 hidden md:inline-flex">Hire me</a>
      </div>
    </div>
  </header>
</template>
