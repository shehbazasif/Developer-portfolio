<script setup lang="ts">
import { profile } from '~/data/site'
const state = ref<'idle' | 'sending' | 'sent' | 'error'>('idle')
const form = reactive({ name: '', email: '', message: '' })

async function submit(e: Event) {
  state.value = 'sending'
  const data = new FormData(e.target as HTMLFormElement)
  try {
    const res = await fetch('/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams(data as unknown as Record<string, string>).toString(),
    })
    if (!res.ok) throw new Error(String(res.status))
    state.value = 'sent'
    Object.assign(form, { name: '', email: '', message: '' })
  } catch {
    state.value = 'error'
  }
}
</script>

<template>
  <section id="contact" class="scroll-mt-24">
    <div class="frame mx-auto grid max-w-6xl gap-12 px-5 py-28 sm:px-8 lg:grid-cols-[1fr_1.1fr]"><i class="plus tl" /><i class="plus tr" />
      <div class="reveal">
        <p class="eyebrow"><span class="text-accent">[06/06]</span> contact</p>
        <h2 class="t-h2 mt-4">Let's build<br><span class="text-dim">something</span> <span class="text-accent">real.</span></h2>
        <p class="t-lead mt-6 max-w-md text-fg/75">{{ profile.available }}. Frontend roles, product teams, or a freelance build. I reply within two working days.</p>
        <a :href="`mailto:${profile.email}`" class="mt-8 inline-flex items-center gap-2 break-all border-b border-accent pb-1 text-[clamp(1.125rem,2vw,1.375rem)] font-medium hover:text-accent">{{ profile.email }} <span aria-hidden="true">↗</span></a>
        <p class="mt-4 font-mono text-[15px] text-dim"><a :href="profile.phoneHref" class="hover:text-fg">{{ profile.phone }}</a> · {{ profile.location }}</p>
      </div>

      <form name="contact" method="POST" data-netlify="true" netlify-honeypot="company" class="panel reveal overflow-hidden bg-bg" @submit.prevent="submit">
        <input type="hidden" name="form-name" value="contact">
        <p class="hidden"><label>Leave this empty <input name="company"></label></p>
        <div class="flex items-center justify-between border-b border-line px-5 py-3 font-mono text-[13px] text-dim">
          <span>zsh — new-message</span><span>POST /contact</span>
        </div>
        <div class="space-y-6 p-6 font-mono">
          <div>
            <label for="c-name" class="block text-[14px] text-dim"><span class="text-accent">?</span> What's your name?</label>
            <div class="mt-2 flex items-center gap-3 text-[16px]"><span class="text-accent">❯</span><input id="c-name" v-model="form.name" name="name" required autocomplete="name" class="w-full border-b border-line bg-transparent py-2 text-fg focus:border-accent focus:outline-none"></div>
          </div>
          <div>
            <label for="c-email" class="block text-[14px] text-dim"><span class="text-accent">?</span> Your email?</label>
            <div class="mt-2 flex items-center gap-3 text-[16px]"><span class="text-accent">❯</span><input id="c-email" v-model="form.email" type="email" name="email" required autocomplete="email" class="w-full border-b border-line bg-transparent py-2 text-fg focus:border-accent focus:outline-none"></div>
          </div>
          <div>
            <label for="c-msg" class="block text-[14px] text-dim"><span class="text-accent">?</span> What are you building?</label>
            <div class="mt-2 flex gap-3 text-[16px]"><span class="pt-2 text-accent">❯</span><textarea id="c-msg" v-model="form.message" name="message" rows="4" required class="w-full resize-y border-b border-line bg-transparent py-2 font-sans text-fg focus:border-accent focus:outline-none" /></div>
          </div>
          <div class="flex flex-wrap items-center gap-4 pt-2">
            <button type="submit" :disabled="state === 'sending'" class="btn btn-accent font-mono disabled:opacity-60">{{ state === 'sending' ? 'sending…' : '$ send --message' }}</button>
            <p role="status" class="text-[14px]" :class="state === 'error' ? 'text-accent' : 'text-accent'">
              <template v-if="state === 'sent'">✓ Sent. I'll reply within two working days.</template>
              <template v-else-if="state === 'error'">✗ Didn't send. Email {{ profile.email }} directly.</template>
            </p>
          </div>
        </div>
      </form>
    </div>
  </section>
</template>
