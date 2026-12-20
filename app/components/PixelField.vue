<script setup lang="ts">
// Pixels pile up from both bottom corners: square blocks on the left,
// round dots on the right. They twinkle, and light up near the pointer.
const cvs = ref<HTMLCanvasElement | null>(null)
let raf = 0, last = 0, visible = true
let io: IntersectionObserver | undefined, mo: MutationObserver | undefined, ro: ResizeObserver | undefined
type Cell = { x: number; y: number; round: boolean; shade: number; on: boolean; glow: number }
let cells: Cell[] = []
let size = 18, W = 0, H = 0, colors: string[] = []
const ptr = { x: -999, y: -999 }

// deterministic noise so the shape is the same on every load
function rnd(i: number) { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x) }

function readColors() {
  const cs = getComputedStyle(document.documentElement)
  colors = ['--accent', '--accent-2', '--accent-3', '--fg'].map(v => cs.getPropertyValue(v).trim())
}

function build() {
  const el = cvs.value!
  const dpr = Math.min(2, devicePixelRatio || 1)
  W = el.clientWidth; H = el.clientHeight
  el.width = W * dpr; el.height = H * dpr
  el.getContext('2d')!.setTransform(dpr, 0, 0, dpr, 0, 0)
  size = W < 640 ? 12 : 18
  cells = []
  const cols = Math.ceil(W / size), rows = Math.ceil(H / size)
  for (let c = 0; c < cols; c++) {
    const u = c / cols
    for (let r = 0; r < rows; r++) {
      const h = 1 - r / rows // 0 at bottom, 1 at top
      const n = rnd(c * 977 + r * 131)
      let edge = -1, round = false
      if (u < 0.36) edge = 0.95 * (1 - u / 0.36) ** 1.15 // left pile
      else if (u > 0.62) { edge = 0.78 * ((u - 0.62) / 0.38) ** 1.1; round = true } // right pile
      if (edge < 0) continue
      const d = edge - h // how far inside the pile
      if (d < -0.12) continue
      const keep = d > 0.08 ? 0.97 : d > 0 ? 0.75 : 0.25 + d * 2
      if (n > keep) continue
      const shade = n < 0.45 ? 0 : n < 0.7 ? 1 : n < 0.9 ? 2 : 3
      cells.push({ x: c * size, y: r * size, round, shade, on: true, glow: 0 })
    }
  }
}

function draw(t: number) {
  raf = requestAnimationFrame(draw)
  if (!visible || t - last < 50) return
  last = t
  const ctx = cvs.value!.getContext('2d')!
  ctx.clearRect(0, 0, W, H)
  const g = size - 2
  // twinkle a few cells each frame
  for (let i = 0; i < 6; i++) {
    const c = cells[(Math.random() * cells.length) | 0]
    if (c) { c.shade = (Math.random() * 4) | 0; c.on = Math.random() > 0.08 }
  }
  for (const c of cells) {
    const dx = c.x + size / 2 - ptr.x, dy = c.y + size / 2 - ptr.y
    const near = dx * dx + dy * dy < 90 * 90
    c.glow = near ? 1 : Math.max(0, c.glow - 0.08)
    if (!c.on && !c.glow) continue
    ctx.globalAlpha = c.on ? 1 : 0.35
    ctx.fillStyle = c.glow > 0.5 ? colors[3]! : colors[c.shade]!
    if (c.round) { ctx.beginPath(); ctx.arc(c.x + size / 2, c.y + size / 2, g / 2, 0, Math.PI * 2); ctx.fill() }
    else ctx.fillRect(c.x + 1, c.y + 1, g, g)
  }
  ctx.globalAlpha = 1
}

function move(e: PointerEvent) {
  const b = cvs.value!.getBoundingClientRect()
  ptr.x = e.clientX - b.left; ptr.y = e.clientY - b.top
}
const leave = () => { ptr.x = ptr.y = -999 }

onMounted(() => {
  readColors(); build()
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reduce) { visible = true; draw(1000); cancelAnimationFrame(raf); return }
  raf = requestAnimationFrame(draw)
  io = new IntersectionObserver(([e]) => { visible = !!e?.isIntersecting })
  io.observe(cvs.value!)
  mo = new MutationObserver(readColors)
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
  ro = new ResizeObserver(build); ro.observe(cvs.value!)
  addEventListener('pointermove', move, { passive: true })
  document.addEventListener('pointerleave', leave)
})
onBeforeUnmount(() => {
  cancelAnimationFrame(raf); io?.disconnect(); mo?.disconnect(); ro?.disconnect()
  removeEventListener('pointermove', move); document.removeEventListener('pointerleave', leave)
})
</script>

<template>
  <canvas ref="cvs" class="pointer-events-none block size-full" aria-hidden="true" />
</template>
