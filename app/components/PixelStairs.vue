<script setup lang="ts">
// Career as a level: one column of blocks per role, oldest on the left,
// building up when it scrolls into view, with a flag on the current step.
const props = defineProps<{ steps: number }>()
const blocks = computed(() => {
  const out: { x: number; y: number; i: number; top: boolean }[] = []
  let i = 0
  for (let c = 0; c < props.steps; c++) {
    for (let h = 0; h <= c; h++) out.push({ x: c * 12, y: 84 - (h + 1) * 12, i: i++, top: c === props.steps - 1 && h === c })
  }
  return out
})
const flagX = computed(() => (props.steps - 1) * 12 + 6)
const flagY = computed(() => 84 - props.steps * 12)
</script>

<template>
  <svg :viewBox="`-2 ${flagY - 34} ${steps * 12 + 34} ${84 - flagY + 40}`" shape-rendering="crispEdges" class="stairs w-full" aria-hidden="true">
    <!-- ground -->
    <g fill="var(--line)"><rect v-for="g in steps + 2" :key="g" :x="(g - 1) * 12" y="86" width="11" height="4" /></g>
    <g v-for="b in blocks" :key="b.i" class="blk" :style="{ animationDelay: `${b.i * 45}ms` }">
      <rect :x="b.x" :y="b.y" width="11" height="11" :fill="b.top ? 'var(--accent)' : 'var(--panel-2)'" stroke="var(--dim)" stroke-width=".6" />
      <rect :x="b.x + 3" :y="b.y + 3" width="5" height="5" fill="none" :stroke="b.top ? 'var(--on-accent)' : 'var(--line)'" stroke-width=".6" />
    </g>
    <!-- flag pole -->
    <g class="flag">
      <rect :x="flagX - 0.5" :y="flagY - 30" width="1" height="30" fill="var(--dim)" />
      <rect :x="flagX - 2" :y="flagY - 33" width="4" height="4" fill="var(--fg)" />
      <path :d="`M${flagX + 0.5} ${flagY - 28}h10l-3 3.5 3 3.5h-10z`" fill="var(--accent)" />
    </g>
  </svg>
</template>

<style scoped>
:global(.in) .blk { animation: drop .45s steps(4) both; }
:global(.in) .flag { animation: rise .6s steps(5) both; animation-delay: 1.2s; }
@keyframes drop { from { transform: translateY(-40px); opacity: 0; } }
@keyframes rise { from { transform: translateY(12px); opacity: 0; } }
</style>
