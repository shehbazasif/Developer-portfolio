<script setup lang="ts">
const open = usePalette()
function onKey(e: KeyboardEvent) {
  const t = e.target as HTMLElement
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); open.value = !open.value; return }
  if (e.key === '/' && !t.closest('input, textarea, select, [contenteditable]')) { e.preventDefault(); open.value = true }
}
onMounted(() => {
  addEventListener('keydown', onKey)
  // Reveal sections as they scroll in.
  const io = new IntersectionObserver((es) => es.forEach((x) => { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target) } }), { rootMargin: '0px 0px -10% 0px' })
  document.querySelectorAll('.reveal').forEach((el) => io.observe(el))
})
onBeforeUnmount(() => removeEventListener('keydown', onKey))
</script>

<template>
  <div class="min-h-dvh overflow-x-clip">
    <a href="#main" class="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-50 focus:rounded focus:bg-mint focus:px-3 focus:py-2 focus:text-bg">Skip to content</a>
    <NavBar />
    <main id="main"><NuxtPage /></main>
    <SiteFooter />
    <CommandPalette />
  </div>
</template>
