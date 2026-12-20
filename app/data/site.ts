// Everything you'll want to edit lives here.
export const profile = {
  name: 'Shehbaz Asif',
  first: 'Shehbaz',
  handle: 'shehbazasif',
  role: 'Frontend Developer',
  location: 'Doha, Qatar',
  email: 'm.shahbazasif512@gmail.com',
  phone: '+974 5123 8500',
  phoneHref: 'tel:+97451238500',
  available: 'Available from January · remote or Doha',
  intro:
    'I build fast, accessible web apps with Vue and Nuxt, and I design them too. That means fewer handoff gaps, real states for every edge case, and interfaces that ship looking like the Figma file.',
  links: [
    { label: 'GitHub', href: 'https://github.com/shehbazasif' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/' },
    { label: 'UI/UX portfolio', href: 'https://shehbazasif.netlify.app' },
    { label: 'Graphic portfolio', href: 'https://shehbaz.netlify.app' },
  ],
}

export interface Project {
  slug: string
  name: string
  kind: string
  year: string
  status: string
  summary: string
  stack: string[]
  highlights: string[]
  live: string
  host: string
  source?: string
  shot: string
  accent: string
}

export const projects: Project[] = [
  {
    slug: 'rantevou',
    name: 'RantevouOS',
    kind: 'SaaS · booking & scheduling',
    year: '2026',
    status: 'In production',
    summary: 'An appointment system for Greek salons, clinics and home-service businesses: public booking page, team calendar, customers and staff, designed and built end to end.',
    stack: ['Nuxt', 'Vue 3', 'TypeScript', 'Tailwind CSS'],
    highlights: [
      'Booking without an account. The slot is re-checked on save, so two people can never book the same chair.',
      'One dashboard for appointments, staff, services, hours and customers, with clear appointment states.',
      'QR booking links, QR staff check-in and customer import from a spreadsheet.',
      'Five languages, Greek first.',
    ],
    live: 'https://reventos.feroferto.com',
    host: 'reventos.feroferto.com',
    shot: '/shots/rv-desk.webp',
    accent: '#FF4D7A',
  },
  {
    slug: 'feroferto',
    name: 'FeroFerto',
    kind: 'Web platform · delivery workforce',
    year: '2026',
    status: 'In production',
    summary: 'A staffing platform that matches delivery riders with companies in Greece and holds the contract for both sides, from rider sign-up to payroll.',
    stack: ['Nuxt', 'Vue 3', 'Tailwind CSS', 'i18n'],
    highlights: [
      'One progress rail from registration to verification, assignment, live coordination and payroll.',
      'Riders pick EFOOD, Wolt or both once. Documents are collected one time and reused.',
      'Separate flows for businesses and riders, plus a live demo.',
    ],
    live: 'https://feroferto.com',
    host: 'feroferto.com',
    shot: '/shots/ff-desk.webp',
    accent: '#FF7A45',
  },
  {
    slug: 'ux-portfolio',
    name: 'UI/UX portfolio',
    kind: 'Personal site · interactive',
    year: '2026',
    status: 'Live',
    summary: 'A portfolio that behaves like a Figma canvas: a resizable selection-frame headline, a spec mode with live redlines, motion demos of each case study and code-built device mockups.',
    stack: ['Nuxt 4', 'Tailwind CSS 4', 'Vanilla JS', 'Netlify Forms'],
    highlights: [
      'Hero headline scales with a draggable frame handle, like a text layer in Figma.',
      'Press S for spec mode: real font sizes and spacing drawn over the page.',
      'MacBook and iPhone mockups built in CSS, with scroll-driven 3D tilt.',
    ],
    live: 'https://shehbazasif.netlify.app',
    host: 'shehbazasif.netlify.app',
    source: 'https://github.com/shehbazasif/web',
    shot: '/shots/ux-desk.webp',
    accent: '#7C9BFF',
  },
  {
    slug: 'gfx-portfolio',
    name: 'Graphic design portfolio',
    kind: 'Static site · no build step',
    year: '2026',
    status: 'Live',
    summary: 'A fast, dependency-light portfolio for logos, brand identity and print, with a full FeroFerto brand case study, filterable gallery, lightbox and downloadable CV.',
    stack: ['HTML', 'CSS', 'JavaScript', 'Playwright'],
    highlights: [
      'Brand mockups rendered from HTML/CSS 3D scenes with Playwright, then exported to WebP.',
      'CV generated as a print-perfect A4 PDF from HTML.',
      'Filterable work grid and keyboard-friendly lightbox in plain JavaScript.',
    ],
    live: 'https://shehbaz.netlify.app',
    host: 'shehbaz.netlify.app',
    shot: '/shots/gfx-desk.webp',
    accent: '#D9FF41',
  },
]

// What I reach for. Edit freely.
export const stack = [
  { group: 'Languages', items: ['JavaScript (ES2023)', 'TypeScript', 'HTML5', 'CSS3'] },
  { group: 'Frameworks', items: ['Vue 3', 'Nuxt 3/4', 'Pinia', 'Vue Router', 'Vite'] },
  { group: 'Styling & UI', items: ['Tailwind CSS', 'CSS animations', 'Responsive layout', 'Design tokens', 'Accessibility (WCAG 2.2)'] },
  { group: 'Tooling', items: ['Git & GitHub', 'Netlify', 'Playwright', 'npm', 'VS Code'] },
  { group: 'Design', items: ['Figma', 'Prototyping', 'Design systems', 'Photoshop', 'Illustrator'] },
]

export const principles = [
  { title: 'Fast by default', code: 'prerender + lazy()', body: 'Static generation where possible, images as WebP, nothing loads until it is needed.' },
  { title: 'Accessible, not bolted on', code: 'role · aria · :focus-visible', body: 'Keyboard paths, visible focus, real labels and reduced-motion fallbacks from the first commit.' },
  { title: 'Every state designed', code: 'idle | loading | empty | error', body: 'Empty, loading and error states get the same care as the happy path, because users see them.' },
  { title: 'Readable over clever', code: '// why, not what', body: 'Small components, plain names and comments that explain decisions, so the next developer can move fast.' },
]

// From LinkedIn.
export const experience = [
  { hash: 'f3a9c1e', years: '2026 — now', role: 'UI/UX Designer & Frontend', org: 'FeroFerto', place: 'Greece · remote', note: 'Rider portal and booking products, from flows to production Nuxt UI.' },
  { hash: 'b81d07a', years: '2025 — 2026', role: 'Frontend Developer & UI/UX Designer', org: 'La Victoire DBD', place: 'Doha, Qatar', note: 'Built and designed the company’s digital platforms to a premium brand.' },
  { hash: '5c2e94f', years: '2023 — 2025', role: 'Frontend Developer', org: 'Grey Owls Technologies', place: 'Pakistan', note: 'Turned UI/UX designs into user-focused Vue and Nuxt interfaces.' },
  { hash: '9e47b2d', years: '2020 — 2025', role: 'Product Designer & Web Developer', org: 'Chic and Clicks', place: 'Athens, Greece · remote', note: 'Designed and built a responsive e-commerce site.' },
  { hash: '27f0d8b', years: '2023 — 2025', role: 'Graphic & Web Design Tutor', org: 'Fast Academy', place: 'Gujar Khan, Pakistan', note: 'Taught HTML, CSS, JavaScript, Photoshop and Illustrator.' },
  { hash: 'c04a6e1', years: '2019 — now', role: 'Freelance Designer & Developer', org: 'Upwork', place: 'Remote', note: 'Web and digital design for clients worldwide.' },
]
