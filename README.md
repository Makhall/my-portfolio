# Siddiq Makhalli — Data Analyst Portfolio

Portfolio satu halaman untuk **Siddiq Makhalli**, Data Analyst & Mathematician berbasis di Jakarta. Dark-first, glassmorphism halus, aksen periwinkle → mint, light theme penuh, hero full-bleed dengan grid/glow, typewriter role, dan terminal data interaktif.

**Status: implemented.** Next.js 16.5 (App Router) + TypeScript + Tailwind CSS v4. Seluruh konten, foto, CV, proyek, pengalaman, dan sertifikasi sudah memakai data asli dari portfolio lama. Mockup desain tersedia di `design/portfolio.figcraft`.

![Desktop hero preview](design/exports/desktop-hero.png)

**Live:** [siddiq-makhalli.vercel.app](https://siddiq-makhalli.vercel.app)

---

## Menjalankan project

```bash
npm install
npm run dev        # http://localhost:3000
npm run build
npm run start
npm run lint
npm run typecheck
```

Opsional — konfigurasi form email:

```bash
cp .env.example .env.local
# isi RESEND_API_KEY, CONTACT_EMAIL, CONTACT_FROM_EMAIL
```

Tanpa `RESEND_API_KEY`, form tetap bisa diuji di development: pesan divalidasi dan dicatat di server, lalu UI menampilkan sukses. Di production tanpa key, API mengembalikan 503 dan UI menampilkan fallback email.

## Fitur yang sudah diimplementasikan

| Area | Detail |
| --- | --- |
| Halaman | Hero, tech marquee, About + stack, Selected Work (4 proyek), Experience, Education + 6 sertifikasi, Contact, footer |
| Hero | Full-bleed dengan grid + ambient glow, heading dua baris, typewriter 5 role, terminal interaktif dengan tab `query.sql` / `pipeline.py` / `status` dan tombol copy, pipeline + data quality cards, counters |
| Global chrome | Page load overlay (SQM + progress + curtain reveal), scroll progress bar, section index rail (≥1440px), ambient grain/glow |
| Theme | Dark default + light theme penuh, circular reveal 420ms via View Transitions API, reduced-motion fallback |
| Case study | `/work` dan `/work/[slug]` untuk crime EDA, e-commerce pipeline, cafe sales, retail sales — plus tautan ke proyek asli |
| Interaction | Hover lift/glow, custom cursor dot+ring+`VIEW`, magnetic CTA, tilt 3D, spotlight, reveal, parallax glow, counters, marquee, desktop work card stack-fan (ukuran kartu = grid 2 kolom dengan skala proporsional, kartu aktif & non-aktif identik; front card full detail, preview strips; hover-forward, siblings spread ±40–56px + detail reveal), mobile carousel, animated mobile menu, interactive terminal, theme reveal, scroll progress + section index, ambient grain/glow |
| Form | React Hook Form + Zod, honeypot, rate limit, Resend, state sukses/error/loading |
| SEO | Metadata, OG image dinamis 1200×630, JSON-LD Person, sitemap, robots, canonical |
| A11y | Skip link, focus visible, label/error form, mobile menu focus trap, `prefers-reduced-motion`, touch fallback |
| Aset | Foto asli `public/about.jpg`, CV asli `public/resume.pdf`, preview dashboard SVG untuk 4 proyek, favicon SVG |

**QA yang sudah dijalankan:** `npm run build`, `npm run lint`, `npm run typecheck`, serta Playwright/Edge untuk hero full-bleed, typewriter, terminal, theme toggle, mobile menu, carousel, desktop card stack-fan (1024–1920, ukuran kartu = grid 2 kolom dengan skala proporsional, kartu aktif/non-aktif identik, front-card detail, sibling spread on hover/focus, tilt/reduced motion/touch fallback), anchor offset, form, reduced motion, overflow, broken images, dan seluruh route utama.

## Struktur repo

```
portfolio/
├─ src/
│  ├─ app/
│  │  ├─ layout.tsx, page.tsx, globals.css
│  │  ├─ work/page.tsx, work/[slug]/page.tsx
│  │  ├─ api/contact/route.ts
│  │  ├─ opengraph-image.tsx, icon.svg
│  │  ├─ sitemap.ts, robots.ts
│  ├─ components/
│  │  ├─ layout/ (Navbar, MobileMenu, ThemeToggle, Footer, …)
│  │  ├─ sections/ (Hero, HeroTerminal, HeroRole, TechMarquee, About, SelectedWork, Experience, Education, Contact)
│  │  ├─ work/ (ProjectCard, ProjectTrack)
│  │  ├─ forms/ContactForm.tsx
│  │  ├─ ui/ (Button, Badge, Chip, SectionHeading)
│  │  └─ fx/ (CustomCursor, Magnetic, TiltCard, Reveal, Counter, Marquee, Parallax)
│  ├─ content/ (site, about, projects, experience, education, skills)
│  ├─ hooks/, lib/, types/
├─ public/
│  ├─ about.jpg
│  ├─ resume.pdf
│  └─ images/projects/ (crime, ecommerce, cafe, retail)
├─ design/                     ← mockup FigCraft, token, export
├─ docs/                       ← design system, IA, implementation, content, interaction
├─ .env.example
├─ next.config.ts, tsconfig.json, package.json
└─ README.md
```

## Mockup & preview desain

Source of truth visual: [`design/portfolio.figcraft`](design/portfolio.figcraft). Peta frame, tipografi, dan panduan edit ada di [`design/README.md`](design/README.md).

| Dark full page | Light full page |
| --- | --- |
| ![](design/exports/desktop-dark.png) | ![](design/exports/desktop-light.png) |

| Mobile | Interaction states |
| --- | --- |
| ![](design/exports/mobile-dark.png) | ![](design/exports/state-board.png) |

## Dokumentasi

- [`docs/01-design-system.md`](docs/01-design-system.md) — warna, tipografi, komponen, a11y.
- [`docs/02-information-architecture.md`](docs/02-information-architecture.md) — struktur, perilaku, state, SEO.
- [`docs/03-implementation-plan.md`](docs/03-implementation-plan.md) — stack, arsitektur, form, deploy.
- [`docs/04-content-inventory.md`](docs/04-content-inventory.md) — inventaris konten final.
- [`docs/05-interaction-spec.md`](docs/05-interaction-spec.md) — cursor, hover, motion, fallback.
- [`docs/06-deploy-checklist.md`](docs/06-deploy-checklist.md) — Git, environment, Vercel, Resend, QA publish, rollback.

## Sebelum publish

1. Set `RESEND_API_KEY` + domain terverifikasi Resend, lalu uji form ke inbox nyata.
2. Konfirmasi ulang URL final dan canonical (`https://siddiq-makhalli.vercel.app`).
3. Review light theme, hero full-bleed, dan state hover di browser target (Chrome, Safari, Firefox).
4. Deploy ke Vercel dan pastikan `/resume.pdf`, OG image, serta keempat halaman case study dapat diakses.
5. Opsional: pasang Plausible/Umami — helper `track()` sudah tersedia, script analytics belum dimuat.

## Catatan

- Tidak ada metrik yang direkayasa. Angka di hero dan proyek berasal dari dataset/portfolio lama: 4 proyek, 3+ tahun pengalaman data, 6 sertifikasi.
- `public/resume.pdf` adalah CV asli, bukan placeholder.
- Preview proyek adalah ilustrasi dashboard SVG yang dibuat khusus; halaman case study menautkan ke proyek asli.
- Rate limit form saat ini in-memory (cukup untuk dev/self-host); untuk serverless produksi gunakan Upstash Redis atau Cloudflare KV.
