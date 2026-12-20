<script setup lang="ts">
// A browser window whose page scrolls through a full-page screenshot of the live site.
defineProps<{ src: string; host: string; alt: string; accent: string }>()
</script>

<template>
  <div class="relative">
    <div class="pointer-events-none absolute -inset-6 rounded-[40px] opacity-40 blur-3xl" :style="{ background: `radial-gradient(60% 60% at 50% 60%, ${accent}, transparent 70%)` }" aria-hidden="true" />
    <div class="relative overflow-hidden rounded-[18px] bg-panel-2 ring-1 ring-line shadow-[0_30px_80px_-30px_rgba(0,0,0,.9)]">
      <div class="flex h-10 items-center gap-3 border-b border-line px-4">
        <span class="flex gap-1.5" aria-hidden="true"><i class="size-2.5 rounded-full bg-[#FF5F57]" /><i class="size-2.5 rounded-full bg-[#FEBC2E]" /><i class="size-2.5 rounded-full bg-[#28C840]" /></span>
        <span class="mx-auto flex max-w-[70%] items-center gap-1.5 truncate rounded-md bg-bg/70 px-3 py-1 font-mono text-[12px] text-dim ring-1 ring-line">
          <svg viewBox="0 0 12 12" class="size-2.5 shrink-0" aria-hidden="true"><path d="M3.5 5V3.8a2.5 2.5 0 015 0V5M2.5 5h7v5.5h-7z" fill="none" stroke="currentColor" stroke-width="1.2" /></svg>{{ host }}
        </span>
        <span class="w-10" aria-hidden="true" />
      </div>
      <div class="scroller aspect-[16/10] overflow-hidden bg-white">
        <img :src="src" :alt="alt" class="shot block w-full" loading="lazy" decoding="async">
      </div>
    </div>
  </div>
</template>

<style scoped>
.scroller { container-type: size; }
.shot { animation: shot-scroll 30s cubic-bezier(.65,0,.35,1) infinite alternate; }
.scroller:hover .shot { animation-play-state: paused; }
@keyframes shot-scroll {
  0%, 8% { transform: translateY(0); }
  92%, 100% { transform: translateY(calc(-100% + 100cqh)); }
}
</style>
