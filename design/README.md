# FigCraft Mockup — Peta & Panduan Edit

File: `design/portfolio.figcraft`
Versi: revisi 2.0 (konten Siddiq Makhalli, Data Analyst, 4 proyek, Education)

## Frame di canvas

| Frame / grup | Posisi | Ukuran | Isi |
| --- | --- | --- | --- |
| `Desktop / Dark — 1440` | x 0, y 0 | 1440 × 5040 | Halaman penuh dark theme |
| `Mobile / Dark — 390` | x 1520, y 0 | 390 × 844 | Hero mobile dark theme |
| `Light background` | x 0, y 5200 | 1440 × 5040 | Kanvas putih light theme |
| `Navbar` (light) | x 0, y 5200 | 1440 × 88 | Navbar light |
| `Hero` (light) | x 0, y 5288 | 1440 × 752 | Hero light |
| `Tech marquee` (light) | x 0, y 6040 | 1440 × 140 | Marquee tools light |
| `About` (light) | x 0, y 6220 | 1440 × 640 | About + stack light |
| `Selected Work` (light) | x 0, y 6920 | 1440 × 880 | Project cards light |
| `Experience` (light) | x 0, y 7860 | 1440 × 820 | Timeline light |
| `Education` (light) | x 0, y 8740 | 1440 × 620 | Education cards light |
| `Contact` (light) | x 0, y 9420 | 1440 × 660 | Contact panel light |
| `Footer` (light) | x 0, y 10120 | 1440 × 110 | Footer light |
| `Interaction States — 1440` | x 0, y 10500 | 1440 × 1060 | Hover, cursor, motion tokens |

Label kanvas: `MOBILE — 390 × 844` (y −28), `LIGHT THEME — FULL PAGE` (y 5160), `INTERACTION STATES — 1440` (y 10460).

## Struktur light page

Light page **bukan satu frame besar**. Ia disusun dari:

1. `Light background` — panel putih 1440 × 5040.
2. Sembilan section page-level di atasnya (navbar sampai footer).

Alasannya: FigCraft menampilkan artefak matte putih pada teks di dalam frame bersarang yang bertema terang. Dengan section page-level + permukaan putih murni, teks tetap tajam dan artefak tidak terlihat. Jangan menggabungkan section light menjadi satu frame tanpa mengecek ulang render.

## Struktur dark page

Frame tunggal `Desktop / Dark — 1440`, berisi:

| Section | Tinggi | Anchor |
| --- | --- | --- |
| Navbar | 88 | — |
| Hero | 752 | `#top` |
| Tech marquee | 140 | — |
| About + stack | 640 | `#about` |
| Selected Work | 880 | `#work` |
| Experience | 820 | `#experience` |
| Education | 620 | `#education` |
| Contact | 660 | `#contact` |
| Footer | 110 | — |

## Tipografi revisi 2.0

| Style | Nilai |
| --- | --- |
| Display (mockup) | Inter Bold, 54 / 64, tracking −1.5 |
| Display (site) | Inter Bold, 57 / 62, tracking −2.1 |
| H1 mobile | Inter Bold, 40 / 44, tracking −1.3 |
| H2 | Inter SemiBold, 51 / 57, tracking −1.6 |
| H2 About | Inter SemiBold, 51 / 57, tracking −1.3 |
| Contact H2 | Inter SemiBold, 46 / 53, tracking −1.4 |
| H3 | Inter SemiBold, 22 / 29 |
| Body | Inter Regular, 17.5/30, 15.5/26, 14.5/23 |
| Mono label | JetBrains Mono Medium, 10–12 |
| Stat | Inter SemiBold, 31 / 37 |

Site memakai skala tipografi **+10%** dari mockup. Jika mengganti font, perbarui `design/tokens.json` dan `docs/01-design-system.md`.

## Interaction states

Frame `Interaction States — 1440` menampilkan:

- Hover button: lift, glow, arrow shift.
- Hover project card: lift, border, spotlight, cursor `VIEW`; tumpukan kartu desktop: kartu depan penuh saat diam, ukuran kartu mengikuti grid 2 kolom dengan skala proporsional dan kartu aktif/non-aktif identik, hover-forward, lurus, saudara bergeser ±40–56px agar tetap terlihat, detail reveal.
- Custom cursor: default, link, project card, text.
- Tilt 3D + magnetic button.
- Reveal + parallax.
- Marquee tools + animated counters (4, 3+, 6).
- Motion tokens dan catatan a11y.

Ini adalah **representasi statis**. Perilaku aktual, easing, dan fallback ada di `docs/05-interaction-spec.md`.

## Cara edit

### Ganti konten

1. Pilih frame section yang relevan (dark atau light).
2. Edit text layer langsung.
3. Ulangi di mobile/light karena tidak ada instance/component yang terhubung.
4. Sinkronkan copy di `docs/04-content-inventory.md`.

### Ganti warna brand

| Peran | Dark | Light |
| --- | --- | --- |
| Aksen utama | `#7C9EFF` / `#A5B8FF` | `#4F6BFF` |
| Aksen sekunder | `#5EEAD4` | `#0E9F8A` |
| Gradient CTA | `#A5B8FF → #5EEAD4` | `#4F6BFF → #0E9F8A` |
| Teks di gradient | `#071018` | `#FFFFFF` pada tombol ink |

Perbarui juga `design/tokens.json`.

### Light theme

- Gunakan background/surface `#FFFFFF`.
- Pisahkan kartu dengan border `#0B0F1714` dan shadow halus.
- Jangan memakai blok abu-abu di belakang teks langsung.
- Preview proyek tetap gelap sebagai “screenshot produk”.

### Export ulang

| Export | Layer | Scale | Ukuran |
| --- | --- | --- | --- |
| `desktop-dark.png` | frame `Desktop / Dark — 1440` | 1× | 1440 × 5040 |
| `desktop-hero.png` | frame Hero dark | 1× | 1440 × 752 |
| `desktop-light.png` | Light background + 9 section light | 1× | 1440 × 5040 |
| `light-hero.png` | Navbar + Hero light | 1× | 1440 × 840 |
| `mobile-dark.png` | frame mobile | 2× | 780 × 1688 |
| `state-board.png` | Interaction States | 1× | 1440 × 1060 |

Simpan ke `design/exports/` dengan nama yang sama agar link di README tetap valid.

## Batasan mockup

- Mockup masih memakai komposisi **centered 1200 px** dari revisi 2.0. Implementasi web sudah **full-bleed** (padding 20–32 px, rail kanan 92 px di ≥1440 px); mockup belum di-regenerate untuk perubahan layout ini.
- Animasi hover/cursor/marquee/counter hanya direpresentasikan di state board, tidak diputar di frame utama.
- Carousel mobile Work, animasi hamburger/overlay menu, dan tumpukan kartu desktop (kartu depan penuh, hover-forward dengan geser saudara) adalah enhancement implementasi (belum ada di frame statis mockup).
- Mockup menampilkan **3 kartu proyek unggulan** dari 4 proyek; site menampilkan keempatnya dalam tumpukan kartu desktop (≥1024px pointer presisi; kartu depan penuh, sisanya strip preview), grid 2×2 di tablet/touch, dan carousel di mobile, serta `/work`.
- Preview proyek di mockup adalah dashboard abstrak. Site memakai preview SVG khusus (`crime`, `ecommerce`, `cafe`, `retail`).
- Foto portrait asli belum dimasukkan ke mockup; site memakai `public/about.jpg`.
- Hero code card memakai tab terminal data, copy, progress bar, dan section index rail.
- Theme circular reveal dan ambient grain/glow bersifat dinamis; tidak bisa direpresentasikan penuh di frame statis.
- Form success/error/loading tidak divisualisasikan di mockup; sudah diimplementasikan di kode.
- Halaman detail case study tidak ada di mockup; sudah diimplementasikan di kode.
- Blog/CMS tidak termasuk scope.

## Handoff ke kode

| Mockup | Komponen target |
| --- | --- |
| Navbar + toggle | `Navbar`, `ThemeToggle`, `MobileMenu` |
| Hero + terminal + stats | `Hero`, `HeroTerminal`, `HeroRole`, `Counter` |
| Global chrome | `ScrollProgress`, `SectionIndex`, ambient CSS |
| Tech marquee | `TechMarquee`, `Marquee` |
| About + stack | `About`, `Chip` |
| Selected Work | `SelectedWork`, `ProjectTrack`, `ProjectCard`, `TiltCard`, `Spotlight` |
| Experience | `Experience` |
| Education | `Education` |
| Contact | `Contact`, `ContactForm`, `Magnetic` |
| Cursor / reveal | `CustomCursor`, `Reveal`, `usePointerFine`, `usePrefersReducedMotion` |
| Footer | `Footer` |

Spesifikasi lengkap: `docs/03-implementation-plan.md` dan `docs/05-interaction-spec.md`.
