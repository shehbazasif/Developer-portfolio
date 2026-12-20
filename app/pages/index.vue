<script setup lang="ts">
import { profile, projects, stack, principles, experience, aiWork } from '~/data/site'
const open = usePalette()
const pad = (n: number) => String(n + 1).padStart(2, '0')
const stats = [
  { icon: 'monitor' as const, v: '4', l: 'live products' },
  { icon: 'chip' as const, v: '6', l: 'AI & LLM builds' },
  { icon: 'clock' as const, v: '6+', l: 'years shipping' },
  { icon: 'globe' as const, v: '3', l: 'countries' },
]
const tech = ['Vue 3', 'Nuxt', 'TypeScript', 'Python', 'LLM APIs', 'RAG', 'Azure OpenAI', 'PyTorch', 'JavaScript', 'Tailwind CSS', 'Vite', 'Pinia', 'Netlify', 'Playwright', 'Figma', 'Git', 'HTML5', 'CSS3', 'Accessibility']
</script>

<template>
  <div>
    <!-- HERO: centred pixel headline, pixels piling up from both corners -->
    <section class="dot-bg relative min-h-[calc(100svh-4rem)] overflow-hidden">
      <div class="absolute inset-x-0 bottom-0 h-[34%] md:h-[52%]"><PixelField class="absolute inset-0" /></div>
      <div class="relative mx-auto flex w-full max-w-6xl flex-col items-center px-5 pb-[38%] pt-12 text-center sm:px-8 md:pb-[22vh] md:pt-14">
        <span class="chip !gap-3 !text-fg"><span class="size-2 bg-accent blink" aria-hidden="true" />{{ profile.available }}<span class="hidden font-mono tracking-[-0.1em] text-accent sm:inline" aria-hidden="true">||||||||</span></span>
        <p class="mt-7 font-mono text-[clamp(0.95rem,1.6vw,1.25rem)] text-dim"><span class="text-accent">$</span> whoami → {{ profile.name }}, {{ profile.role }}</p>
        <h1 class="t-hero mt-5">
          <span class="block">Frontend</span>
          <span class="block">that ships<span class="text-accent">.</span></span>
        </h1>
        <p class="t-lead mt-7 max-w-2xl text-fg/80 [text-shadow:0_0_12px_var(--bg)]">{{ profile.intro }}</p>
        <div class="mt-9 flex flex-wrap justify-center gap-3">
          <NuxtLink to="/#projects" class="btn btn-accent">View projects <span aria-hidden="true">↓</span></NuxtLink>
          <button type="button" class="btn btn-ghost" @click="open = true">Quick menu <kbd>⌘K</kbd></button>
        </div>
      </div>
    </section>

    <!-- STATS -->
    <section class="border-y border-line bg-bg">
      <div class="frame mx-auto max-w-6xl">
        <i class="plus tl" /><i class="plus tr" /><i class="plus bl" /><i class="plus br" />
        <dl class="grid grid-cols-2 lg:grid-cols-4">
          <div v-for="(st, i) in stats" :key="st.l" class="flex items-start gap-4 px-6 py-7 sm:px-8" :class="[i % 2 ? 'border-l border-line' : '', i > 1 ? 'border-t border-line lg:border-t-0' : '', i === 2 ? 'lg:border-l' : '']">
            <PixelIcon :name="st.icon" class="mt-1 size-6 shrink-0 text-accent" />
            <div>
              <dt class="sr-only">{{ st.l }}</dt>
              <dd class="font-pixel text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-none">{{ st.v }}<span class="blink text-accent" aria-hidden="true">_</span></dd>
              <dd class="mt-2 font-mono text-[13px] uppercase tracking-[0.08em] text-dim">{{ st.l }}</dd>
            </div>
          </div>
        </dl>
      </div>
    </section>

    <!-- LIVE SESSION -->
    <section>
      <div class="frame mx-auto max-w-6xl px-5 py-20 sm:px-8">
        <div class="mb-8 flex flex-wrap items-center justify-between gap-3">
          <p class="eyebrow"><span class="text-accent">//</span> live session</p>
          <p class="chip"><span class="size-2 bg-accent" />all systems operational</p>
        </div>
        <HeroEditor />
      </div>
    </section>

    <!-- tech marquee -->
    <div class="relative border-y border-line bg-panel py-5">
      <div class="overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
        <ul class="marquee flex w-max gap-10 pr-10 font-pixel text-[clamp(1rem,1.6vw,1.25rem)] uppercase text-dim" aria-label="Technologies">
          <li v-for="(t, i) in [...tech, ...tech]" :key="i" :aria-hidden="i >= tech.length" class="flex items-center gap-10 whitespace-nowrap">{{ t }}<span class="size-2 bg-accent" aria-hidden="true" /></li>
        </ul>
      </div>
    </div>

    <!-- PROJECTS -->
    <section id="projects" class="scroll-mt-24">
      <div class="frame mx-auto max-w-6xl px-5 py-28 sm:px-8"><i class="plus tl" /><i class="plus tr" />
        <div class="reveal grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <p class="eyebrow"><span class="text-accent">[01/06]</span> projects</p>
            <h2 class="t-h2 mt-4">Live in production<span class="text-accent">.</span></h2>
          </div>
          <p class="t-body max-w-sm text-dim">Four sites I built and shipped. The browser windows scroll through the real pages. Hover to pause.</p>
        </div>

        <ol class="mt-16 space-y-24 md:space-y-32">
          <li v-for="(p, i) in projects" :key="p.slug" :class="i % 2 ? 'lg:grid-cols-[1fr_1.3fr]' : 'lg:grid-cols-[1.3fr_1fr]'" class="reveal grid items-center gap-10 lg:gap-14">
            <BrowserShot :src="p.shot" :host="p.host" :alt="`${p.name} live website`" :accent="p.accent" :class="i % 2 ? 'lg:order-2' : ''" />
            <div>
              <div class="flex flex-wrap items-center gap-2">
                <span class="font-mono text-[14px] text-accent">{{ pad(i) }}</span>
                <span class="chip">{{ p.kind }}</span>
                <span class="chip">{{ p.year }}</span>
                <span class="chip !text-accent"><span class="size-1.5 bg-accent" />{{ p.status }}</span>
              </div>
              <h3 class="t-h3 mt-5 !text-[clamp(1.75rem,3vw,2.5rem)]">{{ p.name }}</h3>
              <p class="t-body mt-3 text-fg/75">{{ p.summary }}</p>
              <ul class="mt-6 space-y-3">
                <li v-for="h in p.highlights" :key="h" class="flex gap-3 text-[16px] leading-relaxed text-fg/80"><span class="mt-[0.2em] font-mono text-accent" aria-hidden="true">→</span><span>{{ h }}</span></li>
              </ul>
              <ul class="mt-6 flex flex-wrap gap-2" aria-label="Tech stack">
                <li v-for="s in p.stack" :key="s" class=" bg-panel-2 px-2.5 py-1 font-mono text-[13px] text-fg/80 ring-1 ring-line">{{ s }}</li>
              </ul>
              <div class="mt-8 flex flex-wrap gap-3">
                <a :href="p.live" target="_blank" rel="noopener" class="btn btn-accent">Live site <span aria-hidden="true">↗</span></a>
                <a v-if="p.source" :href="p.source" target="_blank" rel="noopener" class="btn btn-ghost">
                  <svg viewBox="0 0 16 16" class="size-4" fill="currentColor" aria-hidden="true"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38v-1.34c-2.23.48-2.7-1.07-2.7-1.07-.36-.92-.89-1.17-.89-1.17-.73-.5.06-.49.06-.49.8.06 1.23.83 1.23.83.72 1.22 1.87.87 2.33.66.07-.52.28-.87.5-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.6 7.6 0 014 0c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48v2.2c0 .21.15.46.55.38A8 8 0 0016 8c0-4.42-3.58-8-8-8z" /></svg>
                  Source
                </a>
              </div>
            </div>
          </li>
        </ol>
      </div>
    </section>

    <!-- AI & LLM -->
    <section id="ai" class="scroll-mt-24 border-t border-line">
      <div class="frame mx-auto max-w-6xl px-5 py-28 sm:px-8"><i class="plus tl" /><i class="plus tr" />
        <div class="reveal grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <p class="eyebrow"><span class="text-accent">[02/06]</span> ai &amp; llm</p>
            <h2 class="t-h2 mt-4">AI that ships<br><span class="text-dim">with guardrails</span><span class="text-accent">.</span></h2>
          </div>
          <p class="t-body max-w-sm text-dim">LLM features I've built in Python and Azure: RAG, assistants, agents and auto-grading, with prompt-injection checks and a person in the loop.</p>
        </div>
        <ul class="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <li v-for="(a, i) in aiWork" :key="a.org + a.title" class="panel reveal flex flex-col p-7 transition hover:ring-accent/40">
            <div class="flex items-center justify-between gap-3">
              <span class="font-mono text-[14px] text-accent">{{ pad(i) }}</span>
              <span class="chip !text-fg">{{ a.org }}</span>
            </div>
            <h3 class="mt-7 text-[clamp(1.25rem,1.8vw,1.5rem)] font-semibold leading-snug tracking-[-0.02em]">{{ a.title }}</h3>
            <p v-if="a.metric" class="mt-3 text-[28px] font-semibold tracking-[-0.03em] text-accent">{{ a.metric }}</p>
            <p class="t-body mt-3 text-fg/75">{{ a.body }}</p>
            <p v-if="a.guard" class="mt-4 flex gap-2 bg-bg px-4 py-3 text-[15px] leading-snug text-fg/80 ring-1 ring-line"><span class="text-accent-2" aria-hidden="true">⛨</span><span>{{ a.guard }}</span></p>
            <ul class="mt-auto flex flex-wrap gap-2 pt-6" aria-label="Tech used">
              <li v-for="t in a.tags" :key="t" class=" bg-panel-2 px-2.5 py-1 font-mono text-[13px] text-fg/80 ring-1 ring-line">{{ t }}</li>
            </ul>
          </li>
        </ul>
      </div>
    </section>

    <!-- STACK -->
    <section id="stack" class="scroll-mt-24 border-y border-line bg-panel/50">
      <div class="frame mx-auto max-w-6xl px-5 py-28 sm:px-8"><i class="plus tl" /><i class="plus tr" />
        <div class="reveal">
          <p class="eyebrow"><span class="text-accent">[03/06]</span> stack</p>
          <h2 class="t-h2 mt-4">What I build with<span class="text-accent">.</span></h2>
        </div>
        <div class="reveal mt-14 overflow-hidden ring-1 ring-line">
          <div class="flex items-center gap-2 border-b border-line bg-panel-2/70 px-5 py-3 font-mono text-[13px] text-dim">stack.json</div>
          <div class="grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-3">
            <div v-for="g in stack" :key="g.group" class="bg-panel p-7">
              <p class="font-mono text-[14px]"><span class="tk-key">"{{ g.group }}"</span><span class="tk-p">: [</span></p>
              <ul class="mt-4 flex flex-wrap gap-2">
                <li v-for="it in g.items" :key="it" class=" bg-bg px-3.5 py-1.5 text-[15px] ring-1 ring-line">{{ it }}</li>
              </ul>
              <p class="mt-4 font-mono text-[14px] tk-p">],</p>
            </div>
            <div class="flex flex-col justify-between bg-panel p-7 lg:col-span-2">
              <p class="comment">// also comfortable with</p>
              <p class="mt-4 text-[16px] leading-relaxed text-fg/80">REST APIs, form handling, i18n, SEO & static generation, CI deploys on Netlify, and pairing with designers in Figma.</p>
            </div>
          </div>
        </div>

        <!-- principles -->
        <div class="mt-20">
          <p class="eyebrow reveal"><span class="text-accent">[04/06]</span> how I write code</p>
          <ul class="mt-8 grid gap-4 sm:grid-cols-2">
            <li v-for="(pr, i) in principles" :key="pr.title" class="panel reveal group p-7 transition hover:ring-accent/40">
              <div class="flex items-center justify-between">
                <span class="font-mono text-[14px] text-accent">{{ pad(i) }}</span>
                <code class=" bg-bg px-2.5 py-1 font-mono text-[13px] text-accent ring-1 ring-line">{{ pr.code }}</code>
              </div>
              <h3 class="t-h3 mt-8 !text-[1.625rem]">{{ pr.title }}</h3>
              <p class="t-body mt-3 text-dim">{{ pr.body }}</p>
            </li>
          </ul>
        </div>
      </div>
    </section>

    <!-- EXPERIENCE as git log -->
    <section id="experience" class="scroll-mt-24">
      <div class="frame mx-auto grid max-w-6xl gap-12 px-5 py-28 sm:px-8 lg:grid-cols-[1fr_2fr]"><i class="plus tl" /><i class="plus tr" />
        <div class="reveal">
          <p class="eyebrow"><span class="text-accent">[05/06]</span> experience</p>
          <h2 class="t-h2 mt-4">git log<span class="text-accent">.</span></h2>
          <p class="t-body mt-6 max-w-xs text-dim">Six years across Pakistan, Greece and Qatar, always between design and code.</p>
          <p class="mt-6 font-mono text-[14px] text-dim">$ git log --oneline --author=shehbaz</p>
          <PixelStairs :steps="experience.length" class="mt-10 max-w-[300px]" />
        </div>
        <ol class="relative">
          <span class="absolute bottom-3 left-[7px] top-3 w-px bg-line" aria-hidden="true" />
          <li v-for="(x, i) in experience" :key="x.hash" class="reveal relative pb-10 pl-10 last:pb-0">
            <span class="absolute left-0 top-1.5 size-[15px] border-2 bg-bg" :class="i === 0 ? 'border-accent' : 'border-line'" aria-hidden="true" />
            <p class="font-mono text-[14px]">
              <span class="text-accent-2">{{ x.hash }}</span>
              <span v-if="i === 0" class="text-fg"> (HEAD → now)</span>
              <span class="text-dim"> · {{ x.years }}</span>
            </p>
            <p class="mt-2 text-[clamp(1.25rem,2vw,1.5rem)] font-semibold tracking-[-0.02em]">{{ x.org }} <span class="font-normal text-dim">· {{ x.role }}</span></p>
            <p class="mt-1 text-[15px] text-dim">{{ x.place }}</p>
            <p class="mt-2 text-[16px] leading-relaxed text-fg/80">{{ x.note }}</p>
          </li>
        </ol>
      </div>
    </section>

    <div class="border-t border-line" />
    <ContactSection />
  </div>
</template>

<style scoped>
.marquee { animation: marquee 40s linear infinite; }
@keyframes marquee { to { transform: translateX(-50%); } }
</style>
