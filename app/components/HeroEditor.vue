<script setup lang="ts">
// A code editor that types out who I am, then a terminal that "runs" it.
import { profile } from '~/data/site'

type Seg = [cls: string, text: string]
const code: Seg[][] = [
  [['tk-cm', '// shehbaz.ts — hover to pause']],
  [['tk-kw', 'import'], ['tk-p', ' { '], ['', 'coffee'], ['tk-p', ' } '], ['tk-kw', 'from'], ['tk-str', " 'doha'"]],
  [],
  [['tk-kw', 'export const'], ['', ' shehbaz '], ['tk-p', '= {']],
  [['tk-key', '  role'], ['tk-p', ': '], ['tk-str', "'Frontend Developer'"], ['tk-p', ',']],
  [['tk-key', '  stack'], ['tk-p', ': ['], ['tk-str', "'Vue'"], ['tk-p', ', '], ['tk-str', "'Nuxt'"], ['tk-p', ', '], ['tk-str', "'TypeScript'"], ['tk-p', ', '], ['tk-str', "'Python'"], ['tk-p', '],']],
  [['tk-key', '  ai'], ['tk-p', ': ['], ['tk-str', "'LLM APIs'"], ['tk-p', ', '], ['tk-str', "'RAG'"], ['tk-p', ', '], ['tk-str', "'Azure OpenAI'"], ['tk-p', '],']],
  [['tk-key', '  designsToo'], ['tk-p', ': '], ['tk-kw', 'true'], ['tk-p', ','], ['tk-cm', ' // Figma → production']],
  [['tk-key', '  liveProducts'], ['tk-p', ': '], ['tk-num', '4'], ['tk-p', ',']],
  [['tk-key', '  based'], ['tk-p', ': '], ['tk-str', "'Doha, Qatar'"], ['tk-p', ',']],
  [['tk-p', '}']],
  [],
  [['tk-fn', 'hire'], ['tk-p', '('], ['', 'shehbaz'], ['tk-p', ')']],
]
const total = code.reduce((n, l) => n + l.reduce((m, s) => m + s[1].length, 0) + 1, 0)

const shown = ref(0)
const paused = ref(false)
const term = ref(0)
const termLines = [
  { c: 'text-fg', t: '$ npm run hire' },
  { c: 'text-dim', t: '> shehbaz@2026 hire' },
  { c: 'text-mint', t: '✓ frontend   Vue · Nuxt · TypeScript' },
  { c: 'text-mint', t: '✓ ai         LLM APIs · RAG · Azure OpenAI' },
  { c: 'text-mint', t: '✓ design     Figma → production UI' },
  { c: 'text-mint', t: '✓ shipped    4 live products' },
  { c: 'text-amber', t: `● status     ${profile.available}` },
  { c: 'text-sky', t: `→ ${profile.email}` },
]

const lines = computed(() => {
  let left = shown.value
  return code.map((l) => {
    const segs: Seg[] = []
    for (const [c, t] of l) {
      if (left <= 0) break
      segs.push([c, t.slice(0, left)])
      left -= t.length
    }
    left -= 1 // newline
    return { segs }
  })
})
const caretLine = computed(() => {
  let left = shown.value
  for (let i = 0; i < code.length; i++) {
    const len = code[i]!.reduce((m, s) => m + s[1].length, 0)
    if (left <= len) return i
    left -= len + 1
  }
  return code.length - 1
})

let timer: ReturnType<typeof setTimeout> | undefined
function tick() {
  if (paused.value) { timer = setTimeout(tick, 120); return }
  if (shown.value < total) {
    shown.value++
    const ch = code.flat().map(s => s[1]).join('\n')[shown.value - 1]
    timer = setTimeout(tick, ch === '\n' ? 90 : 12 + Math.random() * 18)
  } else if (term.value < termLines.length) {
    term.value++
    timer = setTimeout(tick, term.value === 1 ? 500 : 220)
  }
}
onMounted(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) { shown.value = total; term.value = termLines.length; return }
  timer = setTimeout(tick, 600)
})
onBeforeUnmount(() => clearTimeout(timer))
</script>

<template>
  <div class="grid gap-4 lg:grid-cols-[1.35fr_1fr]" @mouseenter="paused = true" @mouseleave="paused = false">
    <!-- editor -->
    <div class="panel overflow-hidden shadow-[0_40px_120px_-40px_rgba(110,245,168,.25)]">
      <div class="flex items-center gap-3 border-b border-line bg-panel-2/60 px-4">
        <span class="flex gap-1.5" aria-hidden="true"><i class="size-3 rounded-full bg-[#FF5F57]" /><i class="size-3 rounded-full bg-[#FEBC2E]" /><i class="size-3 rounded-full bg-[#28C840]" /></span>
        <div class="flex font-mono text-[13px]">
          <span class="border-b-2 border-mint px-4 py-3 text-fg">shehbaz.ts</span>
          <span class="hidden px-4 py-3 text-dim sm:block">stack.json</span>
          <span class="hidden px-4 py-3 text-dim sm:block">README.md</span>
        </div>
      </div>
      <pre class="min-h-[22rem] overflow-x-auto p-5 font-mono text-[13px] leading-[1.85] sm:text-[14.5px]" aria-label="Code describing Shehbaz: frontend developer, Vue, Nuxt, TypeScript, Tailwind, designs too, based in Doha"><code><span v-for="(l, i) in lines.slice(0, caretLine + 1)" :key="i" class="flex"><span class="mr-5 w-5 shrink-0 select-none text-right text-[#3C4252]">{{ i + 1 }}</span><span><span v-for="(s, j) in l.segs" :key="j" :class="s[0]">{{ s[1] }}</span><span v-if="i === caretLine" class="caret" aria-hidden="true" /></span></span></code></pre>
      <div class="flex items-center justify-between border-t border-line px-4 py-2 font-mono text-[12px] text-dim">
        <span><span class="text-mint">●</span> main</span><span>TypeScript · UTF-8 · Ln {{ caretLine + 1 }}</span>
      </div>
    </div>

    <!-- terminal -->
    <div class="panel flex flex-col overflow-hidden bg-[#06070A]">
      <div class="flex items-center justify-between border-b border-line px-4 py-3 font-mono text-[13px] text-dim">
        <span>zsh — ~/shehbaz</span><span class="flex gap-1.5" aria-hidden="true"><i class="size-2 rounded-full bg-line" /><i class="size-2 rounded-full bg-line" /></span>
      </div>
      <div class="flex-1 space-y-2 p-5 font-mono text-[13px] leading-relaxed sm:text-[14px]" role="log" aria-live="polite">
        <p v-for="(l, i) in termLines.slice(0, term)" :key="i" :class="l.c" class="break-words">{{ l.t }}</p>
        <p v-if="term < termLines.length" class="text-dim"><span class="caret" aria-hidden="true" /></p>
        <p v-else class="pt-2 text-fg">$ <span class="caret" aria-hidden="true" /></p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.caret { display: inline-block; width: .55em; height: 1.1em; margin-left: 1px; vertical-align: -0.18em; background: var(--color-mint); animation: blink 1s steps(1) infinite; }
@keyframes blink { 50% { opacity: 0; } }
</style>
