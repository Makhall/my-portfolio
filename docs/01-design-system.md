# 01 — Design System

Dokumen ini adalah acuan visual untuk implementasi. Source of truth tetap mockup `design/portfolio.figcraft`; nilai numerik yang bisa dipakai langsung ada di `design/tokens.json`.

## 1. Konsep

**Kata kunci:** tenang, presisi, premium, teknis, tidak ramai.

Portfolio ini harus terasa seperti produk yang sudah dipikirkan, bukan template. Dashboards dan code snippet dipakai sebagai bukti kompetensi, bukan dekorasi. Efek glass dan gradient dipakai hemat: satu focal point per layar.

**Prinsip:**

1. **Content first.** Tipografi dan whitespace membawa hierarki; efek hanya pendukung.
2. **Satu aksen per section.** Gradient periwinkle → mint hanya untuk elemen utama (CTA, headline highlight, impact metric).
3. **Boring in production.** Visual boleh berani, tapi layout, kontras, dan interaksi harus dapat diprediksi.
4. **Dark-first, light-parity.** Dark adalah default; light theme bukan setelah-thought dan memakai token sendiri.

## 2. Warna

### Brand

| Token | Nilai | Pemakaian |
| --- | --- | --- |
| `brand.periwinkle` | `#7C9EFF` | Aksen utama, logo mark, link |
| `brand.periwinkleSoft` | `#A5B8FF` | Gradient start, label section |
| `brand.mint` | `#5EEAD4` | Gradient end, impact value, success accent |
| `brand.ink` | `#071018` | Teks di atas gradient/tombol terang |
| `brand.gradientDark` | `#A5B8FF → #5EEAD4` | CTA dark, garis headline |
| `brand.gradientLight` | `#4F6BFF → #0E9F8A` | CTA/aksen light |

### Dark theme

| Token | Nilai | Pemakaian |
| --- | --- | --- |
| `bg` | `#07090F` | Background halaman |
| `surface` | `#0B0F17` | Kartu project, panel |
| `surfaceRaised` | `#0C111B` | Code card, floating card |
| `surfaceHover` | `#10151F` | Hover kartu |
| `glass` | `#FFFFFF08` | Pill, chip, input |
| `border` | `#FFFFFF0F` | Hairline, border kartu |
| `borderStrong` | `#FFFFFF1A` | Border hover/fokus |
| `text` | `#F2F5FC` | Heading, teks utama |
| `textSecondary` | `#98A2B3` | Body, deskripsi |
| `textMuted` | `#8B94A7` | Meta, caption |
| `textSubtle` | `#7A8597` | Label kecil (mockup 1.1 sudah memakai nilai ini) |
| `accent` | `#A5B8FF` | Link, label section |
| `accentAlt` | `#5EEAD4` | Impact metric, status |
| `success` | `#34D399` | Titik availability, deploy sukses |
| `danger` | `#F87171` | Error form |

> Mockup 1.1 memakai `#7A8597` untuk label 9–12 px pada dark theme. Jangan turunkan ke `#667085` untuk teks yang perlu dibaca; nilai tersebut hanya untuk elemen dekoratif.

### Light theme

| Token | Nilai | Pemakaian |
| --- | --- | --- |
| `bg` | `#FFFFFF` | Background halaman (putih murni) |
| `bgSubtle` | `#F7F8FB` | Panel dekoratif tanpa teks langsung |
| `surface` | `#FFFFFF` | Kartu, panel, input |
| `border` | `#0B0F1714` | Border kartu |
| `borderStrong` | `#0B0F1724` | Border hover/fokus |
| `text` | `#0B0F17` | Heading, teks utama |
| `textSecondary` | `#5B6474` | Body |
| `textMuted` | `#5F6B7C` | Meta |
| `accent` | `#4F6BFF` | Link, label section |
| `accentAlt` | `#0E9F8A` | Impact metric (gunakan `#067A6C` untuk teks < 18.66 px bold) |
| `success` | `#10B981` | Status |
| `danger` | `#DC2626` | Error |

> Light theme sengaja memakai **permukaan putih murni**. Kedalaman dibangun lewat border 1px, shadow halus, dan preview proyek yang tetap gelap — bukan blok abu-abu di belakang teks. Ini membuat teks tetap tajam dan tema terang terasa seperti galeri, bukan inversi otomatis dari dark theme.

### Aturan pakai

- Jangan pakai hitam murni (`#000000`) sebagai background.
- Gradient hanya untuk **satu** elemen utama per viewport.
- Glass = background 3–8% putih + border 8–14% putih. Jangan taruh glass di dalam glass lebih dari satu level.
- Untuk teks gradient pada light theme, gunakan hanya ukuran display/heading besar (≥ 24 px bold) agar kontras 3:1 tetap aman.
- Warna tidak boleh menjadi satu-satunya penanda status; selalu sertakan label/ikon.

## 3. Tipografi

Font: **Inter** (sans) + **JetBrains Mono** (label, code, meta angka).

| Style | Size / line-height | Tracking | Weight | Pemakaian |
| --- | --- | --- | --- | --- |
| Display | 57 / 62 | -2.1 | 700 | H1 desktop |
| Display mobile | 40 / 44 | -1.3 | 700 | H1 mobile |
| H2 | 51 / 57 | −1.6 | 600 | Judul section |
| H2 mobile | 37 / 44 | −1.0 | 600 | Judul section mobile |
| Contact H2 | 46 / 53 | −1.4 | 600 | Judul panel kontak |
| H3 | 22 / 29 | −0.4 | 600 | Judul kartu project |
| H4 | 19 / 26 | -0.3 | 600 | Judul sertifikasi |
| Body L | 17.5 / 30 | 0 | 400 | Hero description |
| Body | 15.5 / 26 | 0 | 400 | Intro section |
| Body S | 14.5 / 23 | 0 | 400 | Deskripsi kartu |
| Label mono | 10–12 / 13–15 | 1.4–2.0 | 500 | Section label, meta |
| Nav | 15.5 / 22 | 0 | 500 | Link navbar |
| Stat | 31 / 37 | −0.6 | 600 | Angka statistik |

**Refinement 2.2:** seluruh tipografi diskalakan **+10%** agar layout full-bleed tetap nyaman dibaca. H1 desktop 57/62 dan mobile 40/44; H2 memakai weight 600 agar hierarki tidak “berteriak”. H1 tetap Bold (700), H2 SemiBold (600), body Regular (400), label Medium (500).

**Aturan:**

- Maksimal 2 family. Jangan tambah font ketiga.
- Aktifkan fitur Inter `cv02`, `cv03`, `cv04`, `cv11`, `ss01` untuk bentuk huruf yang lebih netral.
- Heading memakai sentence case, bukan Title Case. Label mono memakai UPPERCASE.
- Panjang baris body: 45–75 karakter; hero maksimal 540 px, bio maksimal 620 px.
- Jangan memakai tracking negatif pada ukuran < 18 px.
- Angka metrik gunakan `font-variant-numeric: tabular-nums` bila sejajar.

## 4. Layout & grid

| Properti | Desktop (≥1200) | Tablet (768–1199) | Mobile (<768) |
| --- | --- | --- | --- |
| Content max | none (full-bleed) | none | none |
| Page padding | 32; kanan 92 @1440 untuk rail | 28 | 20 |
| Grid | 12 kolom fluida, gutter 24 | 8 kolom | 4 kolom |
| Section padding Y | 96 | 80 | 64 |
| Hero | 2 kolom | stack, visual di bawah | stack |
| Project cards | Tumpukan fan 4 kartu (≥1024px pointer presisi) | 2-up | 1-up carousel |
| Navbar height | 88 | 72 | 64 |

Layout memakai **full-bleed**: tidak ada `max-width` 1200 dan tidak ada margin samping besar. Teks tetap dibatasi dengan `max-width` internal agar baris tidak terlalu panjang. Rail section index di kanan membutuhkan padding kanan 92 px pada ≥1440 px.

**Container:**

```css
.container-page {
  width: 100%;
  padding-inline: 20px;
}
@media (min-width: 768px) { .container-page { padding-inline: 28px; } }
@media (min-width: 1200px) { .container-page { padding-inline: 32px; } }
@media (min-width: 1440px) {
  .container-page { padding-left: 32px; padding-right: 92px; }
}
```

Section memakai `padding-block: 96px` desktop dan `64px` mobile, dengan hairline `1px` `border` di atas section (kecuali hero).

## 5. Spacing, radius, border, shadow

**Spacing scale:** 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96, 120. Gunakan kelipatan 4; jangan campur 5/7/9.

**Radius:**

| Token | Nilai | Pemakaian |
| --- | --- | --- |
| xs | 6 | Tag kecil |
| sm | 8 | Chip, tombol sosial |
| md | 10 | Tombol, input, logo mark mobile |
| lg | 12 | Tombol utama |
| xl | 16 | Experiment card, floating card |
| 2xl | 20 | Project card, stack card |
| panel | 24 | Contact panel |
| pill | 999 | Badge, toggle |

**Border:** hairline 1 px. Border default 7–8% putih (dark) / 7% ink (light). Border hover 14%.

**Shadow:**

- Kartu dark: `0 32px 70px rgba(0,0,0,.5)`.
- Kartu light: `0 24px 60px rgba(11,15,23,.08)`.
- Floating card: `0 18px 40px rgba(0,0,0,.4)`.
- Tombol gradient dark: `0 8px 24px rgba(124,158,255,.2)` — opsional, jangan berlebihan.
- Shadow tidak dipakai pada chip/label.

## 6. Komponen

### 6.1 Navbar

- Tinggi 88 desktop / 64 mobile, sticky di atas.
- Background `bg` 80% + `backdrop-filter: blur(12px)`, hairline bawah.
- Logo berupa teks polos **SQM** tanpa background, gradient, atau kotak. Saat hover/focus, SQM naik 4 px lalu memudar; “SIDDIQ MAKHALLI” muncul di posisi yang sama dengan JetBrains Mono uppercase, tracking lebar, warna muted.
- Link 14 px Medium, gap 30; link aktif `text`, lainnya `textSecondary`; hover → `text`.
- Kanan: theme toggle 64 × 34 dan tombol Resume 120 × 40 (glass).
- Mobile: logo + menu button 44 × 44; drawer full-screen dengan link 20 px dan CTA.
- Mobile menu: tiga garis morph jadi X (200ms), overlay fade 240ms + slide 280ms, link stagger 40ms; tombol X yang sama tetap terlihat.

### 6.2 Tombol

| Varian | Tinggi | Padding X | Radius | Isi |
| --- | --- | --- | --- | --- |
| Primary dark | 50 | 22 | 12 | Gradient, teks `#071018` |
| Secondary dark | 50 | 22 | 12 | Glass 3%, border 8%, teks `#E4E9F3` |
| Primary light | 50 | 22 | 12 | Ink `#0B0F17`, teks putih |
| Secondary light | 50 | 22 | 12 | Putih, border 8%, teks ink |
| Mobile CTA | 48 | 20 | 10 | Full width |

State:
- Hover: brightness 1.05, translateY(−1px), 180 ms.
- Active: scale .98.
- Focus-visible: ring 2 px `focusRing`, offset 3 px.
- Disabled: opacity .5, cursor not-allowed, tanpa hover.
- Loading: spinner 16 px + label tetap, lebar tidak berubah.

### 6.3 Badge availability

Tinggi 32, radius pill, padding X 14, gap 8. Dot 6 px `success` dengan glow 6 px. Teks 12 px Medium. Varian light memakai surface putih + border.

### 6.4 Chip / tag

Tinggi 22 (tag) atau 30 (skill). Padding 4/12 atau 7/12. Radius 6/8. Background putih 3–5%, border 6–10%. Teks 9–12 px. Jangan membuat chip dapat diklik kecuali memang filter.

### 6.5 Project card

- 384 × 552, radius 20, surface, border.
- Preview 384 × 240 (rasio 8:5), berisi UI mini; clip.
- Body padding 24.
- Tag row → judul 20/26 → deskripsi 13/21 → impact value 16 SemiBold accentAlt + label 11 → divider → footer link.
- Seluruh kartu adalah link. Hover: border `borderStrong`, translateY(−4px), shadow naik. Fokus: ring.
- Jangan menaruh tombol di dalam kartu yang seluruhnya link (nested interactive).

**Desktop stack / fan (≥1024px, `hover: hover`, `pointer: fine`):**

- Empat kartu dalam satu deck tumpukan gaya kartu remi, **kiri paling depan**: lebar mengikuti kartu grid 2 kolom sebelum fan — `calc(50vw - 41.2px)` (1024–1199px), `calc(50vw - 45.2px)` (1200–1439px), `calc(50vw - 75.2px)` (≥1440px) → `470.8px` @1024, `594.8px` @1280, `644.8px` @1440, `884.8px` @1920; step `clamp(64px, 5.2vw, 86px)` (strip kartu belakang terlihat ±64–90px); tinggi deck `calc(690.9px * var(--fan-k) + 48px)` → `738.9px` @1024, `920.9px` @1280, `994.2px` @1440, `1346.4px` @1920; radius `calc(20px * var(--fan-k))`.
- Skala proporsional: `--fan-k: tan(atan2(var(--fan-w), 470.8px))` (`1` @1024 → `1.2634` @1280, `1.3696` @1440, `1.8794` @1920) mengalikan tipografi (judul 23.1/29.7, summary 14.3/23.1, impact 17.6/26.4, label 12.1/17.6, tag 9.9, CTA 14.3/21.45), padding/margin (body 26.4, gap tag 8.8, jarak antar elemen), radius tag 6, ikon panah 15, dan spotlight 180; pada 1024px (`k = 1`) identik dengan kartu grid dasar.
- Saat diam: kartu kiri (depan) tegak `0°`, offset Y `0px`, **detail lengkap** (preview, tags, judul, summary, impact, “Read case study”); tiga kartu belakang hanya preview 8:5, rotasi `-1° / 1° / 3°`, offset Y `6 / 12 / 18px`, z-order `4 / 3 / 2 / 1`. (Rotasi slot `-3° / -1° / 1° / 3°`; kartu 0 memakai `-3°` hanya saat menjadi saudara.)
- Hover/focus-forward: kartu aktif lurus (`0°`), naik `10px`, z-index 30, detail lengkap terbuka (`0fr → 1fr`, 460ms); kartu lain kembali preview-only dengan opacity `0.72` dan **bergeser ke dua arah** dari kartu aktif sebesar `clamp(40px, 3.4vw, 56px)` (kiri aktif → kiri, kanan aktif → kanan); saudara terdekat berada di atas (`19 / 18 / 17`). Semua kartu berukuran identik — tidak ada `scale` pada kartu aktif maupun saudara.
- Tilt 3D, spotlight, focus ring, dan cursor `VIEW` tetap aktif.
- Tablet/touch memakai grid 2 kolom dengan detail penuh; mobile memakai carousel. Detail implementasi di `docs/05-interaction-spec.md` §23.

### 6.6 Stack card

- 580 px lebar, radius 20, padding 30, gap 22.
- Header + hairline + 3 grup skill. Label grup mono 9 px.
- Chip wrap dengan gap 8.
- Footer “Currently exploring” dengan dot accent.

### 6.7 Timeline

- Spine 1 px `border` di kiri; dot 10 px.
- Dot aktif: fill accentAlt + glow; dot lama: background bg + border 18%.
- Jarak antar item 170 px (mockup) → produksi 48–56 px.
- Meta mono 10 px → role 20 px → company 12.5 px → deskripsi 13/21 → chips.

### 6.8 Experiment card

- 384 × 250, radius 16, padding 24.
- Icon tile 40 × 40, radius 10, gradient; glyph ink.
- Judul 17 px, deskripsi 13/21, meta mono 9 px di bawah.
- Arrow `↗` accent di kanan atas.

### 6.9 Contact panel

- 1200 × 500, radius 24, padding 64, surface + border, clip.
- Dua glow blur 100 px di dalam panel (opacity 10–16%).
- Kiri: badge, H2 42/48, intro, divider, email, lokasi, sosial.
- Kanan: grid 2 kolom untuk Name/Email (240 px each, gap 20), Message full width 500 px.
- Input 46 px, textarea 112 px, radius 10, background putih, border 14–18%.
- Label mono 9 px uppercase di atas input; placeholder 13 px.
- Primary “Send message” 48 px + status note dengan dot.
- State sukses menggantikan form dengan kartu konfirmasi; error di bawah field + ring `danger`; loading menonaktifkan tombol.
- Light theme: panel putih dengan border + shadow; jangan memakai blok abu-abu di belakang teks.

### 6.10 Theme toggle

- Track 64 × 34, radius 17; knob 28 px, margin 3 px.
- Dark: knob kanan + crescent; Light: knob kiri + sun.
- Knob bergeser 30 px dengan durasi 300 ms `easeOut`; ikon sun/moon crossfade 200 ms.
- Theme switch tetap memakai circular reveal 420ms dari posisi tombol (View Transitions API), fallback instan untuk reduced motion.
- `aria-label="Switch to light theme"` dan `aria-pressed`; toggle di-center vertikal dengan nav dan tombol Resume.
- Seluruh track adalah target klik.

### 6.11 Footer

- Tinggi 110, hairline atas.
- Kiri: logo 24 + copyright 12 px.
- Tengah: “Designed in FigCraft · Built with Next.js + Tailwind”.
- Kanan: “Back to top ↑” (anchor ke `#top`).
- Mobile: stack 3 baris, center.

### 6.12 Interaction layer

Ringkasan fitur baru; spesifikasi lengkap ada di `docs/05-interaction-spec.md`.

| Fitur | Target | Perilaku |
| --- | --- | --- |
| Custom cursor | Global, pointer fine | Dot 6 px + ring 32 px; link 48 px; card 56 px + label `VIEW` |
| Hover lift | Buttons, project cards | Tombol −2 px; kartu −4 px; border/shadow naik |
| Magnetic | Primary CTA, Send, Resume | Maksimal 8 px, strength 0.25, reset 220 ms |
| Tilt 3D | Project cards | Maksimal ±6°, perspective 900 px |
| Spotlight | Project cards, contact panel | Radial 180 px, opacity 0.12 / 0.08 |
| Marquee | Tech marquee | 40 s linear, pause on hover/focus, edge fade |
| Counters | Hero stats | 1.2 s ease-out, sekali, hormati reduced motion |
| Reveal | Section headers + cards | opacity + translateY 8 px, 500 ms, sekali |
| Parallax | Hero/contact glow | Maksimal 12 px, nonaktif di mobile |
| Work card stack | Project cards desktop ≥1024px | Tumpukan kartu remi kiri-depan; kartu depan penuh saat idle; ukuran kartu = grid 2 kolom dengan skala proporsional; hover-forward lurus, naik, tanpa ubah skala, detail reveal, saudara bergeser ±40–56px |

**Aturan:** satu elemen hanya punya satu efek utama. Jangan memasang tilt + magnetic + spotlight pada semua kartu; pilih project card untuk tilt/spotlight, CTA untuk magnetic.

### 6.13 Hero terminal

- Kartu terminal interaktif 520px, radius 20, surface raised.
- Tab `query.sql`, `pipeline.py`, `status`; tab aktif accent + underline 1.5px.
- Tombol `Copy` di footer; status `Pipeline healthy` + `daily`.
- Tab memakai `role="tab"`; keyboard ArrowLeft/ArrowRight; panel `role="tabpanel"`.
- Code colors mengikuti token syntax light/dark.
- Floating pipeline card boleh overlap header kanan; jangan menutupi tab.
- Data quality card ditempatkan di bawah terminal, bukan menutupi code/status.

### 6.14 Global chrome & ambient

- **Scroll progress:** bar 2px gradient di top, `z-75`, scaleX berdasarkan scroll; dekoratif (`aria-hidden`).
- **Section index:** rail fixed kanan 24px, hanya ≥1440px; nomor 01–06, garis aktif accent; label muncul saat hover.
- **Ambient glow:** radial gradient accent 6–10% di sudut halaman; fixed, pointer-events none.
- **Ambient grain:** SVG fractal noise 160px, opacity 2.5% light / 4.5% dark, soft-light.
- **Theme reveal:** circular clip-path 420ms dari tombol; hormati reduced motion.
- **Page load:** overlay SQM + status + persentase, progress 1000ms, curtain reveal 400ms, total 1500ms; nonaktif pada reduced motion.
- Semua layer ambient berada di bawah header, menu, progress, dan cursor.

## 7. State & interaksi

| Elemen | Default | Hover | Focus-visible | Active | Disabled |
| --- | --- | --- | --- | --- | --- |
| Primary button | Gradient | Brightness 1.05, −2 px, glow | Ring 2 px | Scale .98 | Opacity .5 |
| Secondary button | Glass | Border strong, bg 6% | Ring 2 px | Scale .98 | Opacity .5 |
| Project card | Border 7%; kartu depan penuh, belakang preview-only saat idle; ukuran kartu mengikuti grid 2 kolom | Border 14%, −4 px, shadow, spotlight; fan: lurus, −10 px, detail reveal, ukuran tetap; saudara geser ±40–56px | Ring 2 px; fan memicu state aktif | −2 px | — |
| Nav link | Muted | Text | Ring 2 px | — | — |
| Input | Border 14% | Border 20% | Border accent + ring 3 px | — | Opacity .5 |
| Theme toggle | Sesuai tema | Track 10% | Ring 2 px | Knob scale .95 | — |
| Sosial pill | Glass | Border strong | Ring 2 px | Scale .98 | — |
| Custom cursor | 32 px ring | 48 px link / 56 px card | — | Ring .85 | Nonaktif saat touch |

Durasi: hover 150–220 ms; theme switch 200 ms; reveal 500 ms. Jangan animasikan `width`/`height`; gunakan transform/opacity. Untuk state dan fallback lengkap, gunakan `docs/05-interaction-spec.md`.

## 8. Aksesibilitas

Target: **WCAG 2.2 AA**.

- Satu `<h1>` (hero), setiap section `<h2>`, kartu `<h3>`. Jangan lompat level.
- Landmark: `<header>`, `<nav>`, `<main>`, `<section aria-labelledby>`, `<footer>`.
- Skip link “Skip to content” sebagai elemen pertama.
- Kontras: body/label ≥ 4.5:1; teks besar ≥ 3:1; border UI ≥ 3:1 bila menjadi satu-satunya pembeda.
- Gunakan `#7A8597` untuk label kecil pada dark; `#667085` hanya untuk dekorasi.
- Focus ring selalu terlihat; jangan `outline: none` tanpa pengganti.
- Target sentuh minimal 44 × 44 px; perluas hit area nav link dan toggle dengan padding.
- Theme toggle: tombol `<button>` dengan label dinamis, bukan div.
- Form: `<label for>`, `autocomplete="name"` / `"email"`, `aria-describedby` untuk error, `aria-live="polite"` untuk status.
- Mobile menu: focus trap, `Escape` menutup, `aria-expanded`, scroll lock.
- Hormati `prefers-reduced-motion`: matikan cursor khusus, reveal, parallax, marquee, tilt, magnetic, dan counter animation.
- Custom cursor hanya untuk `(hover: hover) and (pointer: fine)`; jangan pernah menyembunyikan cursor native tanpa fallback.
- Saat pointer berada di form field, gunakan caret native; jangan menutupi input.
- Cursor label (`VIEW`) bukan satu-satunya penanda affordance; link “Read case study” tetap ada.
- Gambar proyek: alt deskriptif; elemen dekoratif `aria-hidden="true"`.
- Jangan mengandalkan warna saja untuk status (error, sukses, tema).
- Gradient headline hanya untuk teks besar; sediakan fallback warna solid yang kontras.
- Marquee: duplikat `aria-hidden="true"`, pause saat hover/focus, dan tetap sediakan daftar logo di DOM.
- Counter: nilai final harus tersedia untuk screen reader; angka animasi `aria-hidden="true"`.
- Reveal tidak boleh menyembunyikan konten secara permanen jika JS gagal; default visible, tambahkan class setelah inisialisasi.

## 9. Responsif

| Breakpoint | Perubahan |
| --- | --- |
| `< 640` | 1 kolom, H1 36, section 64, nav drawer, CTA full width, stats 3-up kecil |
| `640–1023` | 2 kolom kartu, hero stack, form 1 kolom, contact panel padding 32 |
| `1024–1279` | 3 kolom kartu, hero 2 kolom, nav links tampil |
| `≥ 1280` | Full-bleed, padding 32; rail kanan 92 @1440 |

- Jangan mengecilkan font body di bawah 13 px.
- Preview kartu tetap 8:5; gunakan `aspect-ratio`.
- Contact panel menjadi stack di < 1024; form di bawah teks.
- Timeline spine tetap di kiri; jangan di tengah pada mobile.
- Project cards: carousel di < 768px; grid 2 kolom di 768–1023px dan semua perangkat touch; tumpukan kartu remi 4 kartu di ≥ 1024px dengan pointer presisi (lebar kartu mengikuti grid 2 kolom + skala proporsional; kartu depan penuh saat diam; hover membuka detail dan menggeser kartu lain ±40–56px; ukuran kartu tidak berubah).

## 10. Motion

- Easing utama: `cubic-bezier(0.16, 1, 0.3, 1)`.
- Hover 150–220 ms; reveal 500 ms dengan translateY 8 px dan opacity 0→1.
- Stagger kartu 60 ms; maksimal 3 item terlihat.
- Glow boleh bergerak sangat halus (≤ 12 px) hanya jika tidak mengganggu; default statis.
- Custom cursor ring lag 80 ms; label `VIEW` 7 px mono.
- Tumpukan kartu: transform wrapper/geser saudara 520 ms, detail `0fr → 1fr` 460 ms, opacity sibling 320 ms; easing `cubic-bezier(0.16, 1, 0.3, 1)`.
- `prefers-reduced-motion: reduce` → semua transisi 0.01 ms, tanpa transform, marquee, cursor, tilt, magnetic, atau counter animation.
- Detail implementasi, state, dan checklist ada di `docs/05-interaction-spec.md`.

## 11. Do / Don't

**Do**
- Pakai satu CTA gradient per section.
- Jaga rasio whitespace: section lega, kartu rapat.
- Gunakan mono hanya untuk label, meta, kode, dan angka kecil.
- Pertahankan border 1 px; jangan menebalkan border untuk dekorasi.
- Uji dark dan light bersamaan.
- Batasi efek pointer: magnetic untuk CTA, tilt/spotlight untuk project card.
- Sediakan fallback untuk touch, keyboard, dan reduced motion.

**Don't**
- Jangan pakai glassmorphism di semua permukaan.
- Jangan campur radius 10, 11, 13 tanpa alasan.
- Jangan taruh teks gradient di body copy.
- Jangan pakai shadow tebal pada elemen kecil.
- Jangan menambah warna aksen ketiga.
- Jangan memakai metrik palsu setelah publish.
- Jangan memasang tilt + magnetic + spotlight sekaligus pada satu elemen.
- Jangan menyembunyikan cursor native di form atau perangkat touch.

## 12. Checklist token

- [ ] `--bg`, `--surface`, `--surface-raised`, `--border`, `--text`, `--text-secondary`, `--text-muted`, `--accent`, `--accent-alt` terdefinisi untuk `.dark` dan `.light`.
- [ ] Light theme memakai bg putih murni, border, dan shadow; tidak ada blok abu-abu di belakang teks.
- [ ] Font di-load via `next/font` dengan `display: swap`; fitur Inter diaktifkan.
- [ ] Radius dan spacing mengikuti `tokens.json`.
- [ ] Semua state fokus terlihat.
- [ ] Kontras diaudit dengan axe + manual.
- [ ] Tidak ada warna hard-coded di komponen; semua lewat token.
- [ ] Efek pointer nonaktif pada touch dan reduced motion.
- [ ] Cursor khusus tidak menutupi form field.
- [ ] Marquee/counter/reveal memiliki fallback aksesibel.
