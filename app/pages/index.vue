<script setup lang="ts">
import { profile, projects, stack, principles, experience, aiWork } from '~/data/site'
const open = usePalette()
const pad = (n: number) => String(n + 1).padStart(2, '0')
const tech = ['Vue 3', 'Nuxt', 'TypeScript', 'Python', 'LLM APIs', 'RAG', 'Azure OpenAI', 'PyTorch', 'JavaScript', 'Tailwind CSS', 'Vite', 'Pinia', 'Netlify', 'Playwright', 'Figma', 'Git', 'HTML5', 'CSS3', 'Accessibility']
</script>

<template>
  <div>
    <!-- HERO -->
    <section class="relative">
      <div class="grid-bg pointer-events-none absolute inset-0 -top-24" aria-hidden="true" />
      <div class="pointer-events-none absolute left-1/2 top-40 h-[420px] w-[720px] max-w-full -translate-x-1/2 rounded-full bg-mint/10 blur-[120px]" aria-hidden="true" />
      <div class="relative mx-auto max-w-6xl px-5 pb-16 pt-16 sm:px-8 md:pt-24">
        <div class="flex flex-wrap items-center gap-3">
          <span class="chip !text-fg"><span class="relative flex size-2"><span class="absolute inline-flex size-full animate-ping rounded-full bg-mint opacity-60" /><span class="relative inline-flex size-2 rounded-full bg-mint" /></span>{{ profile.available }}</span>
          <span class="chip">{{ profile.location }}</span>
        </div>

        <h1 class="t-hero mt-10">
          <span class="mb-4 block font-mono text-[clamp(1rem,1.8vw,1.375rem)] font-normal tracking-normal text-dim"><span class="text-mint">$</span> whoami → {{ profile.name }}, {{ profile.role }}</span>
          <span class="block">Frontend that</span>
          <span class="block">ships<span class="text-mint">.</span><span class="ml-[0.2em] font-mono text-[0.45em] font-normal tracking-[-0.04em] text-mint/80">&lt;/&gt;</span></span>
        </h1>
        <div class="mt-10 grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-end">
          <p class="t-lead max-w-2xl text-fg/75">{{ profile.intro }}</p>
          <div class="lg:justify-self-end">
            <div class="flex flex-wrap gap-3">
              <NuxtLink to="/#projects" class="btn btn-mint">View projects <span aria-hidden="true">↓</span></NuxtLink>
              <button type="button" class="btn btn-ghost" @click="open = true">Quick menu <kbd>⌘K</kbd></button>
            </div>
          </div>
        </div>

        <div class="mt-16">
          <HeroEditor />
        </div>
      </div>

      <!-- tech marquee -->
      <div class="relative border-y border-line bg-panel/60 py-5">
        <div class="overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
          <ul class="marquee flex w-max gap-10 pr-10 font-mono text-[clamp(1rem,1.6vw,1.25rem)] text-dim" aria-label="Technologies">
            <li v-for="(t, i) in [...tech, ...tech]" :key="i" :aria-hidden="i >= tech.length" class="flex items-center gap-10 whitespace-nowrap">{{ t }}<span class="text-mint/60" aria-hidden="true">/</span></li>
          </ul>
        </div>
      </div>
    </section>

    <!-- PROJECTS -->
    <section id="projects" class="scroll-mt-24">
      <div class="mx-auto max-w-6xl px-5 py-28 sm:px-8">
        <div class="reveal grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <p class="eyebrow"><span class="text-mint">01.</span> projects</p>
            <h2 class="t-h2 mt-4">Live in production<span class="text-mint">.</span></h2>
          </div>
          <p class="t-body max-w-sm text-dim">Four sites I built and shipped. The browser windows scroll through the real pages. Hover to pause.</p>
        </div>

        <ol class="mt-16 space-y-24 md:space-y-32">
          <li v-for="(p, i) in projects" :key="p.slug" :class="i % 2 ? 'lg:grid-cols-[1fr_1.3fr]' : 'lg:grid-cols-[1.3fr_1fr]'" class="reveal grid items-center gap-10 lg:gap-14">
            <BrowserShot :src="p.shot" :host="p.host" :alt="`${p.name} live website`" :accent="p.accent" :class="i % 2 ? 'lg:order-2' : ''" />
            <div>
              <div class="flex flex-wrap items-center gap-2">
                <span class="font-mono text-[14px]" :style="{ color: p.accent }">{{ pad(i) }}</span>
                <span class="chip">{{ p.kind }}</span>
                <span class="chip">{{ p.year }}</span>
                <span class="chip !text-mint"><span class="size-1.5 rounded-full bg-mint" />{{ p.status }}</span>
              </div>
              <h3 class="t-h3 mt-5 !text-[clamp(1.75rem,3vw,2.5rem)]">{{ p.name }}</h3>
              <p class="t-body mt-3 text-fg/75">{{ p.summary }}</p>
              <ul class="mt-6 space-y-3">
                <li v-for="h in p.highlights" :key="h" class="flex gap-3 text-[16px] leading-relaxed text-fg/80"><span class="mt-[0.2em] font-mono text-mint" aria-hidden="true">→</span><span>{{ h }}</span></li>
              </ul>
              <ul class="mt-6 flex flex-wrap gap-2" aria-label="Tech stack">
                <li v-for="s in p.stack" :key="s" class="rounded-md bg-panel-2 px-2.5 py-1 font-mono text-[13px] text-fg/80 ring-1 ring-line">{{ s }}</li>
              </ul>
              <div class="mt-8 flex flex-wrap gap-3">
                <a :href="p.live" target="_blank" rel="noopener" class="btn btn-mint">Live site <span aria-hidden="true">↗</span></a>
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
      <div class="mx-auto max-w-6xl px-5 py-28 sm:px-8">
        <div class="reveal grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <p class="eyebrow"><span class="text-mint">02.</span> ai &amp; llm</p>
            <h2 class="t-h2 mt-4">AI that ships<br><span class="text-dim">with guardrails</span><span class="text-mint">.</span></h2>
          </div>
          <p class="t-body max-w-sm text-dim">LLM features I've built in Python and Azure: RAG, assistants, agents and auto-grading, with prompt-injection checks and a person in the loop.</p>
        </div>
        <ul class="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <li v-for="(a, i) in aiWork" :key="a.org + a.title" class="panel reveal flex flex-col p-7 transition hover:ring-mint/40">
            <div class="flex items-center justify-between gap-3">
              <span class="font-mono text-[14px] text-mint">{{ pad(i) }}</span>
              <span class="chip !text-fg">{{ a.org }}</span>
            </div>
            <h3 class="mt-7 text-[clamp(1.25rem,1.8vw,1.5rem)] font-semibold leading-snug tracking-[-0.02em]">{{ a.title }}</h3>
            <p v-if="a.metric" class="mt-3 text-[28px] font-semibold tracking-[-0.03em] text-mint">{{ a.metric }}</p>
            <p class="t-body mt-3 text-fg/75">{{ a.body }}</p>
            <p v-if="a.guard" class="mt-4 flex gap-2 rounded-xl bg-bg px-4 py-3 text-[15px] leading-snug text-fg/80 ring-1 ring-line"><span class="text-amber" aria-hidden="true">⛨</span><span>{{ a.guard }}</span></p>
            <ul class="mt-auto flex flex-wrap gap-2 pt-6" aria-label="Tech used">
              <li v-for="t in a.tags" :key="t" class="rounded-md bg-panel-2 px-2.5 py-1 font-mono text-[13px] text-fg/80 ring-1 ring-line">{{ t }}</li>
            </ul>
          </li>
        </ul>
      </div>
    </section>

    <!-- STACK -->
    <section id="stack" class="scroll-mt-24 border-y border-line bg-panel/50">
      <div class="mx-auto max-w-6xl px-5 py-28 sm:px-8">
        <div class="reveal">
          <p class="eyebrow"><span class="text-mint">03.</span> stack</p>
          <h2 class="t-h2 mt-4">What I build with<span class="text-mint">.</span></h2>
        </div>
        <div class="reveal mt-14 overflow-hidden rounded-[24px] ring-1 ring-line">
          <div class="flex items-center gap-2 border-b border-line bg-panel-2/70 px-5 py-3 font-mono text-[13px] text-dim">stack.json</div>
          <div class="grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-3">
            <div v-for="g in stack" :key="g.group" class="bg-panel p-7">
              <p class="font-mono text-[14px]"><span class="tk-key">"{{ g.group }}"</span><span class="tk-p">: [</span></p>
              <ul class="mt-4 flex flex-wrap gap-2">
                <li v-for="it in g.items" :key="it" class="rounded-full bg-bg px-3.5 py-1.5 text-[15px] ring-1 ring-line">{{ it }}</li>
              </ul>
              <p class="mt-4 font-mono text-[14px] tk-p">],</p>
            </div>
            <div class="flex flex-col justify-between bg-panel p-7">
              <p class="comment">// also comfortable with</p>
              <p class="mt-4 text-[16px] leading-relaxed text-fg/80">REST APIs, form handling, i18n, SEO & static generation, CI deploys on Netlify, and pairing with designers in Figma.</p>
            </div>
          </div>
        </div>

        <!-- principles -->
        <div class="mt-20">
          <p class="eyebrow reveal"><span class="text-mint">04.</span> how I write code</p>
          <ul class="mt-8 grid gap-4 sm:grid-cols-2">
            <li v-for="(pr, i) in principles" :key="pr.title" class="panel reveal group p-7 transition hover:ring-mint/40">
              <div class="flex items-center justify-between">
                <span class="font-mono text-[14px] text-mint">{{ pad(i) }}</span>
                <code class="rounded-md bg-bg px-2.5 py-1 font-mono text-[13px] text-violet ring-1 ring-line">{{ pr.code }}</code>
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
      <div class="mx-auto grid max-w-6xl gap-12 px-5 py-28 sm:px-8 lg:grid-cols-[1fr_2fr]">
        <div class="reveal">
          <p class="eyebrow"><span class="text-mint">05.</span> experience</p>
          <h2 class="t-h2 mt-4">git log<span class="text-mint">.</span></h2>
          <p class="t-body mt-6 max-w-xs text-dim">Six years across Pakistan, Greece and Qatar, always between design and code.</p>
          <p class="mt-6 font-mono text-[14px] text-dim">$ git log --oneline --author=shehbaz</p>
        </div>
        <ol class="relative">
          <span class="absolute bottom-3 left-[7px] top-3 w-px bg-line" aria-hidden="true" />
          <li v-for="(x, i) in experience" :key="x.hash" class="reveal relative pb-10 pl-10 last:pb-0">
            <span class="absolute left-0 top-1.5 size-[15px] rounded-full border-2 bg-bg" :class="i === 0 ? 'border-mint' : 'border-line'" aria-hidden="true" />
            <p class="font-mono text-[14px]">
              <span class="text-amber">{{ x.hash }}</span>
              <span v-if="i === 0" class="text-sky"> (HEAD → now)</span>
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
