<script setup lang="ts">
import { profile } from '~/data/site'
const open = usePalette()
const nav = [
  { n: '01', label: 'projects', to: '/#projects' },
  { n: '02', label: 'ai', to: '/#ai' },
  { n: '03', label: 'stack', to: '/#stack' },
  { n: '05', label: 'experience', to: '/#experience' },
  { n: '06', label: 'contact', to: '/#contact' },
]
</script>

<template>
  <header class="sticky top-0 z-40 px-3 pt-3 sm:px-6">
    <div class="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 rounded-full bg-panel/80 pl-5 pr-2 ring-1 ring-line backdrop-blur-xl">
      <NuxtLink to="/" class="flex items-center gap-2 font-mono text-[15px]">
        <span class="text-mint">~/</span><span class="font-medium">{{ profile.handle }}</span><span class="cursor-blink h-4 w-2 bg-mint" aria-hidden="true" />
      </NuxtLink>
      <nav aria-label="Primary" class="hidden md:block">
        <ul class="flex items-center gap-1 font-mono text-[14px] text-dim">
          <li v-for="n in nav" :key="n.to">
            <NuxtLink :to="n.to" class="rounded-full px-3.5 py-2 transition-colors hover:bg-panel-2 hover:text-fg"><span class="text-mint/70">{{ n.n }}.</span>{{ n.label }}</NuxtLink>
          </li>
        </ul>
      </nav>
      <div class="flex items-center gap-2">
        <button type="button" class="flex h-12 items-center gap-2 rounded-full bg-panel-2 px-4 text-[14px] text-dim ring-1 ring-line transition hover:text-fg hover:ring-dim" aria-label="Open command menu" @click="open = true">
          <svg viewBox="0 0 20 20" class="size-4" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="9" cy="9" r="6" /><path d="M13.5 13.5L17 17" stroke-linecap="round" /></svg>
          <span class="hidden sm:inline">Search</span><kbd class="hidden sm:inline">⌘K</kbd>
        </button>
        <a :href="`mailto:${profile.email}`" class="btn btn-mint !h-12 hidden lg:inline-flex">Hire me</a>
      </div>
    </div>
  </header>
</template>

<style scoped>
.cursor-blink { animation: blink 1.1s steps(1) infinite; }
@keyframes blink { 50% { opacity: 0; } }
</style>
