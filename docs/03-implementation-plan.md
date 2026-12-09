# 03 — Implementation Plan

Catatan arsitektur dan handoff untuk portfolio Siddiq Makhalli. **Kode aplikasi sudah dibuat**; dokumen ini menjelaskan keputusan implementasi, bukan rencana awal.

## 1. Stack

| Layer | Pilihan | Alasan |
| --- | --- | --- |
| Framework | Next.js 16.5 (App Router) | Server components, routing, metadata, image optimization |
| Bahasa | TypeScript strict | Kontrak konten & komponen |
| Styling | Tailwind CSS v4 | Token via CSS variables, utility-first, zero runtime |
| Font | `next/font/google` (Inter + JetBrains Mono) | Self-host, subset, no layout shift |
| Ikon | `lucide-react` | Konsisten, tree-shakeable |
| Tema | `next-themes` | Class strategy, no flash, localStorage |
| Form | React Hook Form + Zod | Validasi client & server dari schema yang sama |
| Email | Resend | API sederhana, deliverability baik |
| Rate limit | In-memory | Cukup untuk dev/self-host; produksi serverless perlu Redis/KV |
| Animasi | CSS transitions + custom hooks (rAF) | Tanpa library berat; kontrol penuh |
| Hero background | CSS grid + ambient glow | Full-bleed, tanpa WebGL |
| Analytics | Plausible / Umami / Cloudflare Web Analytics | Privacy-friendly, tanpa cookie |
| Deploy | Vercel | Preview per PR, image optimization, mudah |

Tidak memakai database, CMS, atau auth.

## 2. Struktur project

```
portfolio/
├─ public/
│  ├─ about.jpg
│  ├─ resume.pdf
│  └─ images/projects/
│     ├─ crime.svg
│     ├─ ecommerce.svg
│     ├─ cafe.svg
│     └─ retail.svg
├─ src/
│  ├─ app/
│  │  ├─ layout.tsx, page.tsx, globals.css
│  │  ├─ work/page.tsx, work/[slug]/page.tsx
│  │  ├─ api/contact/route.ts
│  │  ├─ opengraph-image.tsx, icon.svg
│  │  └─ sitemap.ts, robots.ts
│  ├─ components/
│  │  ├─ layout/ (Navbar, MobileMenu, ThemeToggle, ThemeProvider, SectionIndex, Footer)
│  │  ├─ sections/ (Hero, HeroRole, HeroTerminal, TechMarquee, About, SelectedWork, Experience, Education, Contact)
│  │  ├─ work/ProjectCard.tsx
│  │  ├─ forms/ContactForm.tsx
│  │  ├─ ui/ (Button, Badge, Chip)
│  │  └─ fx/ (CustomCursor, ScrollProgress, Parallax, Reveal, TiltCard, Magnetic, Counter, Marquee)
│  ├─ hooks/ (usePointerFine, usePrefersReducedMotion, useActiveSection, useCarousel, useInViewOnce, useTypewriter)
│  ├─ content/ (site, about, skills, projects, experience, education)
│  ├─ lib/ (cn, validation/contact, rate-limit, analytics)
│  └─ types/content.ts
├─ design/ (portfolio.figcraft, tokens.json, exports)
├─ docs/
├─ .env.example
├─ next.config.ts
└─ package.json
```

**Aturan komponen:** default ke Server Component. `"use client"` dipakai untuk `ThemeToggle`, `MobileMenu`, `ContactForm`, `HeroRole`, `HeroTerminal`, carousel, section index, scroll progress, dan komponen `fx/` yang memakai pointer/observer.

## 3. Content model

Semua konten disimpan di `src/content/*` dan diketik oleh `src/types/content.ts`:

- `site.ts` — identitas, headline, roles, intro, URL, CV, sosial, stats, nav.
- `about.ts` — foto, bio, capabilities.
- `skills.ts` — stack groups, focus line, tech marquee.
- `projects.ts` — 4 proyek + case study (problem, approach, outcome, reflection) + `externalUrl`.
- `experience.ts` — 2 pengalaman.
- `education.ts` — universitas + 6 sertifikasi.

Tidak ada string identitas yang di-hardcode di komponen. Jika menambah proyek, tambahkan objek di `projects.ts`; `generateStaticParams`, `/work`, sitemap, dan kartu otomatis ikut.

## 4. Theme & tokens

- CSS variables di `globals.css` untuk `--bg`, `--surface`, `--line`, `--ink`, accent, shadow, dan glass.
- Tailwind v4 `@theme inline` memetakan variable ke utility (`bg-bg`, `text-ink`, `border-line`, `text-accent`).
- Dark default; light theme adalah recolor penuh, bukan filter.
- Toggle memakai View Transitions API dengan `flushSync`; fallback instan jika tidak didukung atau reduced motion.
- `ThemeToggle` memakai `useSyncExternalStore` sebagai mounted guard untuk menghindari hydration mismatch.

## 5. Hero background & typewriter

**Hero background** — full-bleed CSS:

- Grid halus 100 × 100 px, di-mask agar memudar ke bawah.
- Ambient glow periwinkle/mint dari `globals.css`.
- Tanpa canvas, WebGL, atau animasi fluid.
- Light theme memakai grid/glow yang lebih redup.

**`HeroRole`** — typewriter 5 role:

- `useTypewriter(words, enabled)` mengetik 70ms/char, menahan 1.5s, menghapus 35ms/char.
- Reduced motion menampilkan role pertama secara statis.
- Container diberi `aria-label` berisi semua role; teks animasi `aria-hidden`.

## 6. Terminal

- Tab `query.sql` / `pipeline.py` / `status` dengan `role="tablist"`, `aria-selected`, dan arrow-key navigation.
- `query.sql` menampilkan SQL cleaning/EDA; `pipeline.py` menampilkan Pandas; `status` menampilkan 4 metrik.
- Tombol copy memakai Clipboard API + fallback `execCommand`; feedback 1.6s dan `aria-live`.
- Footer menampilkan pipeline healthy, copy, dan `daily`.
- Floating cards: pipeline status dan data quality.

## 7. Work & carousel

- Desktop: grid 2 × 2; tablet 2-up; mobile: scroll-snap carousel dengan `useCarousel`.
- `ProjectCard`: preview `next/image` 1152×720, `unoptimized` untuk SVG, tag, judul, summary, impact, footer.
- Hover: lift, border, preview zoom, spotlight, tilt; cursor `VIEW` hanya pointer presisi.
- `/work/[slug]` memakai `generateStaticParams` dan `notFound()` untuk slug tidak valid.
- Metadata case study mewarisi OG default; preview SVG tidak dipakai sebagai OG image.

## 8. Form kontak

- Schema Zod dipakai di client dan server.
- Field: name (2–80), email valid, message (10–2000), honeypot `website`, `startedAt` time trap.
- Rate limit in-memory: 5 pesan/jam/IP.
- Tanpa `RESEND_API_KEY` di development: log pesan + sukses. Di production: 503 + fallback email.
- `from` default `Portfolio <onboarding@resend.dev>`; `to` default `site.email`.
- State: idle, submitting, success, error; error server ditampilkan di banner `role="alert"`.

## 9. SEO & metadata

- `metadataBase` = `https://siddiq-makhalli.vercel.app`.
- Title default `Siddiq Makhalli — Data Analyst`; template `%s — Siddiq Makhalli`.
- Description, canonical, OpenGraph, Twitter card.
- `opengraph-image.tsx` menghasilkan 1200×630 dengan nama, role, tagline, dan label data.
- JSON-LD `Person` di layout; `sameAs` hanya URL http (GitHub, LinkedIn).
- `sitemap.ts` mencakup `/`, `/work`, dan 4 case study.
- `icon.svg` memakai motif ring + dot dari favicon lama, dengan gradient brand periwinkle → mint di atas dark surface.

## 10. Environment

```bash
RESEND_API_KEY=
CONTACT_EMAIL=siddiq.makhalli17@outlook.com
CONTACT_FROM_EMAIL=Portfolio <onboarding@resend.dev>
NEXT_PUBLIC_SITE_URL=https://siddiq-makhalli.vercel.app
```

## 11. Scripts & QA

```bash
npm run dev
npm run build
npm run start
npm run lint
npm run typecheck
```

QA terakhir:

- Build static 13 route (home, work, 4 case study, API, metadata routes).
- Lint & typecheck bersih.
- Playwright/Edge: full-bleed layout, typewriter, terminal tabs/copy, theme toggle, mobile menu, carousel, anchor offset, form validation, reduced motion, overflow, broken images.
- Cek route `/`, `/work`, `/work/[slug]`, `/resume.pdf`, `/opengraph-image`, `/sitemap.xml`.

## 12. Deploy

1. Push repo ke GitHub.
2. Import ke Vercel; framework terdeteksi Next.js.
3. Set environment variables di atas.
4. Verifikasi domain di Resend dan ganti `CONTACT_FROM_EMAIL` ke domain tersebut.
5. Deploy; cek `/resume.pdf`, OG image, sitemap, dan form ke inbox nyata.
6. Set `NEXT_PUBLIC_SITE_URL` ke domain final jika berbeda.

## 13. Trade-off yang diketahui

- Rate limit in-memory tidak cocok untuk multi-instance serverless; gunakan Upstash Redis/Cloudflare KV jika trafik naik.
- Hero full-bleed berarti kartu Work ikut melebar di layar sangat besar; konten teks tetap dibatasi dengan `max-width` untuk keterbacaan.
- Preview proyek adalah SVG ilustratif, bukan screenshot dashboard asli.
- Mockup FigCraft menampilkan 3 kartu proyek; implementasi menampilkan 4.
- Tidak ada CMS; edit konten lewat `src/content/*`.
