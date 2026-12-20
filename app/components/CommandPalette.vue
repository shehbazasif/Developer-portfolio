<script setup lang="ts">
import { profile, projects } from '~/data/site'
const open = usePalette()
const q = ref('')
const sel = ref(0)
const copied = ref(false)
const input = ref<HTMLInputElement | null>(null)

type Cmd = { label: string; hint: string; group: string; run: () => void }
const go = (hash: string) => () => { open.value = false; navigateTo('/' + hash) }
const ext = (url: string) => () => { open.value = false; window.open(url, '_blank', 'noopener') }
const cmds = computed<Cmd[]>(() => [
  { group: 'Navigate', label: 'Projects', hint: '#projects', run: go('#projects') },
  { group: 'Navigate', label: 'AI & LLM work', hint: '#ai', run: go('#ai') },
  { group: 'Navigate', label: 'Tech stack', hint: '#stack', run: go('#stack') },
  { group: 'Navigate', label: 'Experience', hint: '#experience', run: go('#experience') },
  { group: 'Navigate', label: 'Contact', hint: '#contact', run: go('#contact') },
  { group: 'Actions', label: copied.value ? 'Email copied ✓' : 'Copy email address', hint: profile.email, run: async () => { await navigator.clipboard?.writeText(profile.email); copied.value = true; setTimeout(() => (copied.value = false), 1600) } },
  { group: 'Actions', label: 'Send an email', hint: 'mailto', run: () => { location.href = `mailto:${profile.email}` } },
  ...projects.map(p => ({ group: 'Open live site', label: p.name, hint: p.host, run: ext(p.live) })),
  ...profile.links.map(l => ({ group: 'Links', label: l.label, hint: l.href.replace(/^https?:\/\//, ''), run: ext(l.href) })),
])
const list = computed(() => {
  const s = q.value.trim().toLowerCase()
  return s ? cmds.value.filter(c => (c.label + ' ' + c.hint + ' ' + c.group).toLowerCase().includes(s)) : cmds.value
})
watch(q, () => { sel.value = 0 })
watch(open, async (v) => {
  if (v) { q.value = ''; sel.value = 0; await nextTick(); input.value?.focus() }
})
function key(e: KeyboardEvent) {
  if (e.key === 'Escape') open.value = false
  else if (e.key === 'ArrowDown') { e.preventDefault(); sel.value = (sel.value + 1) % Math.max(1, list.value.length) }
  else if (e.key === 'ArrowUp') { e.preventDefault(); sel.value = (sel.value - 1 + list.value.length) % Math.max(1, list.value.length) }
  else if (e.key === 'Enter') { e.preventDefault(); list.value[sel.value]?.run() }
}
</script>

<template>
  <Teleport to="body">
    <Transition enter-from-class="opacity-0" leave-to-class="opacity-0" enter-active-class="transition duration-150" leave-active-class="transition duration-100">
      <div v-if="open" class="fixed inset-0 z-50 flex items-start justify-center bg-black/60 px-3 pt-[12vh] backdrop-blur-sm" @click.self="open = false">
        <div role="dialog" aria-modal="true" aria-label="Command menu" class="w-full max-w-xl overflow-hidden rounded-[20px] bg-panel shadow-2xl ring-1 ring-line" @keydown="key">
          <div class="flex items-center gap-3 border-b border-line px-5">
            <span class="font-mono text-[15px] text-mint" aria-hidden="true">❯</span>
            <input ref="input" v-model="q" type="text" placeholder="Type a command or search…" aria-label="Search commands" role="combobox" aria-controls="cmd-list" :aria-activedescendant="`cmd-${sel}`" class="h-15 w-full bg-transparent text-[17px] text-fg placeholder:text-dim focus:outline-none">
            <kbd>esc</kbd>
          </div>
          <ul id="cmd-list" role="listbox" class="max-h-[55vh] overflow-y-auto p-2">
            <template v-for="(c, i) in list" :key="c.group + c.label">
              <li v-if="i === 0 || list[i - 1]!.group !== c.group" role="presentation" class="px-3 pb-1.5 pt-3 font-mono text-[12px] uppercase tracking-[0.12em] text-dim">{{ c.group }}</li>
              <li
                :id="`cmd-${i}`" role="option" :aria-selected="i === sel"
                class="flex cursor-pointer items-center justify-between gap-4 rounded-xl px-3 py-3 text-[15px]"
                :class="i === sel ? 'bg-panel-2 text-fg ring-1 ring-line' : 'text-fg/80'"
                @mouseenter="sel = i" @click="c.run()"
              >
                <span>{{ c.label }}</span><span class="truncate font-mono text-[13px] text-dim">{{ c.hint }}</span>
              </li>
            </template>
            <li v-if="!list.length" class="px-3 py-6 text-center text-[15px] text-dim">No results for “{{ q }}”</li>
          </ul>
          <div class="flex gap-4 border-t border-line px-5 py-3 font-mono text-[12px] text-dim">
            <span><kbd>↑</kbd> <kbd>↓</kbd> move</span><span><kbd>↵</kbd> run</span><span class="ml-auto"><kbd>⌘K</kbd> toggle</span>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>
