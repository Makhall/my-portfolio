# 05 — Interaction & Motion Spec

Revisi 1.1 menambahkan lapisan interaksi yang **halus, disengaja, dan tidak mengganggu**. Semua animasi memakai `transform` dan `opacity`, berdurasi 150–500ms, serta dimatikan pada `prefers-reduced-motion`.

**Prinsip:**

1. Motion menjelaskan hubungan sebab-akibat, bukan menjadi tontonan.
2. Satu elemen hanya punya satu efek utama (jangan tilt + magnetic + parallax sekaligus).
3. Cursor khusus tidak boleh menggantikan affordance; link dan tombol tetap terlihat jelas.
4. Keyboard dan touch adalah warga kelas satu, bukan fallback setelah fakta.
5. Jika animasi gagal dimuat, konten tetap terbaca dan dapat diklik.

## 1. Matriks fitur

| Fitur | Aktif di | Trigger | Reduced motion | Touch |
| --- | --- | --- | --- | --- |
| Custom cursor | Semua halaman, pointer presisi | Mouse move | Nonaktif | Nonaktif |
| Hover lift/glow | Buttons, cards, links | Hover/focus | Warna saja | Nonaktif |
| Magnetic | Primary CTA, Send, Resume | Pointer dekat | Nonaktif | Nonaktif |
| Tilt 3D | Project cards | Pointer di kartu | Nonaktif | Nonaktif |
| Spotlight | Project cards, contact panel | Pointer di kartu | Nonaktif | Nonaktif |
| Marquee | Tech marquee | Waktu | Statis | Statis |
| Counters | Hero stats | Masuk viewport | Nilai final | Nilai final |
| Reveal | Section headers + cards | Masuk viewport | Langsung tampil | Langsung tampil |
| Parallax | Hero/contact glow | Scroll | Nonaktif | Nonaktif |
| Work card stack | Project cards, desktop ≥1024px pointer fine | Hover/focus | Detail & pergeseran langsung tampil, tanpa animasi | Fallback grid 2 kolom |

## 2. Motion tokens

| Token | Nilai | Pemakaian |
| --- | --- | --- |
| `durationFast` | 150ms | Warna, border, opacity |
| `durationHover` | 180ms | Tombol, arrow, link |
| `durationBase` | 220ms | Kartu, magnetic reset, tilt reset |
| `durationReveal` | 500ms | Reveal section |
| `durationMarquee` | 40s | Satu loop tools |
| `durationCounter` | 1200ms | Angka statistik |
| `easeOut` | `cubic-bezier(0.16, 1, 0.3, 1)` | Hampir semua |
| `easeInOut` | `cubic-bezier(0.65, 0, 0.35, 1)` | Marquee, collapse |
| `hoverLift` | 2px | Tombol |
| `cardLift` | 4px | Project card |
| `arrowShift` | 2px | Panah CTA |
| `magneticMax` | 8px | Magnetic |
| `tiltMax` | 6° | Tilt 3D |
| `spotlightSize` | 180px | Spotlight |
| `parallaxMax` | 12px | Glow |
| `revealDistance` | 8px | Reveal |
| `revealStagger` | 60ms | Grid kartu |

**Aturan:** jangan memakai durasi > 600ms untuk hover. Marquee 40s terasa tenang; hindari 10–15s yang terlalu cepat.

## 3. Custom cursor

### Penampilan

- **Dot:** 6px, warna `#F2F5FC`, selalu di posisi pointer.
- **Ring:** 32px, border 1.5px, transparan, mengikuti dengan lag 80ms.
- **Blend:** `mix-blend-mode: difference` pada dark theme; pada light theme gunakan `mix-blend-mode: exclusion` atau warna `#0B0F17` dengan opacity 0.65.
- **Link/button hover:** ring membesar ke 48px, dot tetap 6px; transisi 180ms.
- **Project card hover:** ring 56px + label pill `VIEW` 48 × 18px, 8px di bawah ring, teks mono 7px.
- **Text field:** sembunyikan custom cursor, tampilkan caret native. Ini penting untuk editing teks.
- **Click:** ring scale 0.85 selama 120ms, lalu kembali.
- **Window leave:** fade out 120ms; jangan biarkan ring tertinggal.

### Perilaku teknis

- Aktif hanya jika `matchMedia("(hover: hover) and (pointer: fine)").matches`.
- Jangan pakai state React per `mousemove`. Simpan target di `ref`, update CSS variables (`--cursor-x`, `--cursor-y`, `--cursor-ring-x`, `--cursor-ring-y`) di satu `requestAnimationFrame`.
- Ring lag memakai interpolasi `ring += (target - ring) * 0.18`, bukan `setTimeout`.
- Elemen cursor: `position: fixed; inset: 0; pointer-events: none; z-index: 80;`.
- Sembunyikan native cursor hanya saat cursor aktif: `html.has-custom-cursor, html.has-custom-cursor * { cursor: none; }` lalu kecualikan `input, textarea, select, [contenteditable]` → `cursor: text/auto`.
- Kembalikan native cursor saat `pointerleave`, `blur`, touch, atau reduced motion.
- Jangan pernah menaruh teks penting di dalam cursor.

### Markup target

```html
<a data-cursor="link">Work</a>
<a data-cursor="view" data-cursor-label="VIEW" href="/work/crime-data-eda">…</a>
<button data-cursor="link">Send</button>
```

`data-cursor` values: `link`, `view`, `text`, `none`.

## 4. Hover animations

### Tombol

| Properti | Default | Hover | Durasi |
| --- | --- | --- | --- |
| Transform | none | `translateY(-2px)` | 180ms |
| Filter | none | `brightness(1.05)` | 180ms |
| Shadow | none | glow 24px | 180ms |
| Arrow | 0 | `translateX(2px)` | 180ms |
| Active | — | `scale(.98)` | 120ms |

Ghost button: border `14% → 24%`, background `3% → 6%`; jangan scale.

### Project card

- Lift `translateY(-4px)` 220ms.
- Border `7% → 14%`, shadow naik.
- Preview image `scale(1.02)` 400ms; clip tetap.
- Spotlight mengikuti pointer (lihat §6).
- Whole card adalah link; hover tidak boleh memunculkan tombol baru.

### Link & nav

- Warna `textSecondary → text`, underline 1px dengan `text-underline-offset: 3px`.
- Nav aktif: teks penuh + indikator 2px gradient di bawah; jangan menggeser layout.

### Chip / tag

- Border `10% → 20%`; tanpa lift/scale. Tag bukan tombol kecuali memang filter.

### Aturan implementasi

- Bungkus hover di `@media (hover: hover) and (pointer: fine)` untuk menghindari sticky hover di mobile.
- Animasi `box-shadow` mahal; gunakan pseudo-element dengan opacity, atau shadow statis + transform.
- `will-change: transform` hanya saat hover; hapus setelah selesai.

## 5. Magnetic buttons

- Target: primary hero CTA, send message, resume.
- Area tangkap: elemen + padding 12px.
- Kekuatan: 0.25; maksimum 8px per sumbu.
- Rumus: `offsetX = (pointerX - centerX) * 0.25`, clamp ±8.
- Saat pointer keluar: kembali ke 0 dengan 220ms `easeOut`; jangan memakai spring berlebihan.
- Jangan menggeser teks di dalam tombol secara terpisah; seluruh tombol bergerak.
- Nonaktif pada touch dan reduced motion.
- Focus keyboard tidak memicu magnetic; focus ring tetap.

## 6. Cursor spotlight

- Area: project card dan contact panel.
- Gradient radial 180px, opacity 0.12 (dark) / 0.08 (light).
- Posisi mengikuti pointer melalui CSS variables; `pointer-events: none`.
- Di dark theme gunakan `mix-blend-mode: screen`; di light theme normal.
- Layer spotlight berada di atas background kartu, di bawah konten (z-index 0 vs 1).
- Fade in 180ms saat hover; fade out 220ms.
- Jangan menaruh spotlight di belakang teks body panjang; hanya kartu/panel.

## 7. Tilt 3D

- Hanya project card.
- `perspective: 900px` pada wrapper; card `transform-style: preserve-3d`.
- Rotasi maksimum ±6°:
  - `rotateY = ((x / width) - 0.5) * 2 * 6`
  - `rotateX = -((y / height) - 0.5) * 2 * 6`
- Reset 300ms saat pointer keluar.
- Jangan tilt gambar preview secara terpisah; satu card satu transform.
- Nonaktif pada touch/reduced motion.
- Pastikan teks tetap tajam; hindari rotasi > 8°.

## 8. Tech marquee

- Duplikasi daftar tools dua kali; satu set `aria-hidden="true"`.
- Track `display:flex; width:max-content; animation: marquee 40s linear infinite;`.
- Gap 64px; kecepatan konstan; tidak ada easing.
- `animation-play-state: paused` saat `:hover` atau `:focus-within`.
- Edge fade 48px dengan gradient dari background ke transparan.
- Reduced motion: matikan animasi, tampilkan satu baris statis dengan wrap.
- Jangan membuat marquee sebagai satu-satunya cara membaca tools; sediakan daftar teks di DOM.

## 9. Animated counters

- Trigger: IntersectionObserver threshold 0.4, **sekali**.
- Durasi 1.2s, ease-out; angka final tetap ada di DOM.
- Format: `4`, `3+`, `6` — pertahankan suffix/desimal.
- Gunakan `font-variant-numeric: tabular-nums` agar lebar tidak melompat.
- Reduced motion: langsung tampilkan nilai final.
- A11y: beri `aria-label` nilai final pada wrapper, atau render nilai final di `<span class="sr-only">` dan angka animasi `aria-hidden="true"`.
- Jangan memulai dari 0 jika angkanya bukan kuantitas (mis. tahun).

## 10. Scroll reveal & parallax

### Reveal

- Elemen: section header, project cards, experiment cards, contact panel.
- `opacity: 0 → 1`, `translateY(8px → 0)`, 500ms `easeOut`.
- Trigger threshold 0.15, once; stagger 60ms untuk grid.
- Tambahkan class `js-reveal` hanya setelah JS aktif; tanpa JS, konten langsung terlihat.
- Jangan reveal elemen di atas fold (hero) — biarkan langsung tampil.

### Parallax

- Hanya glow dekoratif di hero/contact, maksimum 12px.
- Update via CSS variable di rAF; jangan membaca layout setiap frame.
- Dimatikan pada mobile, touch, reduced motion.
- Jangan parallax teks atau kartu konten.

## 11. Arsitektur implementasi

```
src/
├─ components/
│  ├─ fx/
│  │  ├─ CustomCursor.tsx
│  │  ├─ ScrollProgress.tsx
│  │  ├─ Parallax.tsx
│  │  ├─ Reveal.tsx
│  │  ├─ TiltCard.tsx
│  │  ├─ Magnetic.tsx
│  │  ├─ Counter.tsx
│  │  └─ Marquee.tsx
│  ├─ sections/HeroTerminal.tsx
│  ├─ ui/Carousel.tsx
│  └─ layout/SectionIndex.tsx
├─ hooks/
│  ├─ usePointerFine.ts
│  ├─ usePrefersReducedMotion.ts
│  ├─ useActiveSection.ts
│  ├─ useCarousel.ts
│  └─ useInViewOnce.ts
└─ lib/
   └─ analytics.ts
```

**Prinsip teknis:**

- Satu `requestAnimationFrame` loop untuk cursor + spotlight; bukan satu loop per komponen.
- Cache `getBoundingClientRect()` saat `pointerenter`/resize, bukan setiap `pointermove`.
- Gunakan CSS variables untuk posisi pointer; React tidak perlu re-render.
- `pointermove` listener `{ passive: true }`.
- Hentikan loop saat `document.visibilityState === "hidden"` dan saat tidak ada pointer.
- Tidak memakai library animasi pada MVP; CSS + hooks cukup. Jika kompleksitas meningkat, `motion` boleh ditambahkan, tetapi jangan sampai > 30KB gzip.

### Contoh hook

```ts
export function usePointerFine() {
  const [fine, setFine] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => setFine(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return fine;
}
```

### Contoh magnetic

```ts
const onMove = (e: React.PointerEvent<HTMLElement>) => {
  const r = e.currentTarget.getBoundingClientRect();
  const x = clamp((e.clientX - (r.left + r.width / 2)) * 0.25, -8, 8);
  const y = clamp((e.clientY - (r.top + r.height / 2)) * 0.25, -8, 8);
  e.currentTarget.style.transform = `translate3d(${x}px, ${y}px, 0)`;
};
```

### Contoh marquee CSS

```css
@keyframes marquee {
  from { transform: translateX(0); }
  to { transform: translateX(-50%); }
}
.marquee-track {
  animation: marquee 40s linear infinite;
}
.marquee:hover .marquee-track,
.marquee:focus-within .marquee-track {
  animation-play-state: paused;
}
@media (prefers-reduced-motion: reduce) {
  .marquee-track { animation: none; }
}
```

## 12. Aksesibilitas

- `prefers-reduced-motion: reduce`:
  - Tidak ada cursor khusus, tilt, magnetic, spotlight, parallax, marquee.
  - Reveal langsung tampil; counter langsung nilai final.
  - Hover hanya mengubah warna/border, tanpa transform.
- `(pointer: coarse)`: semua efek pointer nonaktif; tampilkan layout statis.
- Keyboard:
  - Fokus selalu terlihat (ring 2px, offset 3px).
  - Cursor khusus tidak boleh menutupi focus ring.
  - Jangan mengubah urutan tab atau menambah `tabindex` positif.
- Form:
  - Custom cursor off di `input`, `textarea`, `select`, `contenteditable`; caret native.
  - Label/error tetap terbaca.
- Marquee: duplikat `aria-hidden`, pause saat fokus, daftar asli tetap di DOM.
- Counter: nilai final tersedia untuk screen reader.
- Cursor label `VIEW` bukan satu-satunya penanda bahwa card dapat diklik; footer “Read case study” tetap ada.
- Jangan memakai animasi untuk menyembunyikan konten yang penting bagi SEO/aksesibilitas.

## 13. Performa

Target: 60fps pada laptop mid-range dan mobile modern.

- Hanya `transform` dan `opacity`; jangan animasikan `top/left/width/height`.
- Spotlight memakai gradient yang sudah ada; jangan membuat gradient baru per frame.
- Blur besar (glow) statis; jangan menggerakkan `filter: blur()` setiap frame.
- `will-change` hanya pada elemen yang sedang hover; lepas setelahnya.
- `content-visibility: auto` untuk section bawah fold, dengan `contain-intrinsic-size` agar CLS aman.
- Tidak ada library animasi berat; JS interaksi < 8KB gzip.
- Uji dengan CPU throttle 4× dan matikan efek jika FPS < 45.

## 14. Checklist QA

- [ ] Cursor muncul hanya di desktop pointer presisi.
- [ ] Cursor hilang saat pointer keluar window / tab blur.
- [ ] Native cursor kembali di form dan touch.
- [ ] Ring tidak tertinggal saat scroll cepat.
- [ ] Hover button/card tidak menggeser layout.
- [ ] Magnetic max 8px; reset saat leave.
- [ ] Tilt max 6°; reset saat leave.
- [ ] Spotlight mengikuti pointer tanpa jitter.
- [ ] Marquee pause saat hover/focus; duplikat `aria-hidden`.
- [ ] Counter selesai di nilai final; nilai terbaca screen reader.
- [ ] Reveal tidak menyebabkan CLS; konten terlihat tanpa JS.
- [ ] Reduced motion menonaktifkan semua efek non-esensial.
- [ ] Keyboard-only: semua link/tombol dapat difokuskan dan terlihat.
- [ ] Tidak ada error console; tidak ada listener leak.
- [ ] Lighthouse Performance & Accessibility ≥ 95.

## 15. Yang harus dihindari

- Jangan memasang tilt + magnetic + spotlight pada semua kartu.
- Jangan menyembunyikan cursor native secara global tanpa fallback.
- Jangan memakai animasi scroll yang mengunci scroll atau mengubah tinggi halaman.
- Jangan memakai parallax pada teks.
- Jangan mengejar efek di atas aksesibilitas dan performa.
- Jangan menambahkan suara, autoplay video, atau cursor trail.

## 16. Mobile carousel (revisi 1.2)

Selected Work di homepage dan halaman `/work` memakai **carousel horizontal hanya di <768px**. Tablet dan desktop tetap grid 2 kolom (2 × 2 untuk 4 proyek). Di `/work`, panah berada di kanan baris eyebrow dan dots di bawah carousel.

### Spesifikasi

| Aspek | Nilai |
| --- | --- |
| Breakpoint | `< 768px` (`md:` ke atas = grid) |
| Kartu | `84vw`, `max-width: 380px`, `shrink-0`, `snap-start` |
| Gap | 16px |
| Peek | ±26px kartu berikutnya di viewport 390px |
| Scroller | `overflow-x-auto`, `scroll-snap-type: x mandatory`, `scroll-padding-inline: 20px` |
| Edge | `-20px` margin + `20px` padding agar kartu pertama sejajar container |
| Scrollbar | Disembunyikan (`.no-scrollbar`), tetap dapat di-scroll |
| Panah | 44 × 44px, di kanan header section, sejajar link “View all projects” |
| Dots | 24px hit area, dot aktif 20 × 8px, `aria-current` |
| Loop | Tidak; panah disabled di awal/akhir |
| Autoplay | Tidak |
| Desktop | `md:grid md:grid-cols-2`, panah/dots `display:none` |

### Perilaku

- Swipe native + scroll-snap; tombol prev/next memakai `scrollTo({ behavior })`.
- `useCarousel` mengukur lebar kartu + gap, meng-update `canPrev`, `canNext`, dan `active` lewat scroll + `ResizeObserver` di rAF.
- Smooth scroll hanya jika `prefers-reduced-motion` tidak aktif; jika aktif, gunakan `auto`.
- Saat pindah kartu, `Reveal` pada kartu berikutnya berjalan ketika kartu masuk viewport.
- Panah di header tetap terlihat saat header section terlihat; tidak sticky.
- Non-loop: setelah kartu terakhir, `Next` disabled; setelah kartu pertama, `Prev` disabled.

### Aksesibilitas

- Scroller memakai `role="region"` + `aria-label="Selected work projects"`.
- Tombol panah punya label “Previous project / Next project”.
- Dots punya label “Go to project N”; hit area 24px.
- Fokus keyboard tetap terlihat; panah dan dots dapat difokuskan.
- Tidak ada autoplay, tidak ada loop yang membingungkan.
- Pada touch, hover lift/spotlight dinonaktifkan agar tidak sticky.

### QA checklist

- [ ] Di 390px, scroller overflow-x aktif dan kartu berikutnya terlihat sebagian.
- [ ] `Prev` disabled di awal; `Next` disabled di akhir.
- [ ] Klik `Next` menggeser satu kartu dan mengaktifkan dot berikutnya.
- [ ] Klik dot melompat ke kartu yang sesuai.
- [ ] Kartu berikutnya reveal saat masuk viewport.
- [ ] Di 768px+ tampil grid; panah dan dots tidak terlihat.
- [ ] Tidak ada horizontal page overflow.
- [ ] Reduced motion memakai scroll instan.

## 17. Mobile menu motion (revisi 1.3)

Hamburger dan overlay menu dianimasikan dengan pola yang sama di seluruh halaman.

### Spesifikasi

| Aspek | Nilai |
| --- | --- |
| Ikon | Tiga garis 20 × 14px; morph ke X 200ms |
| Garis atas/bawah | `translateY(±6px)` + `rotate(±45deg)` |
| Garis tengah | `scaleX(0)` + opacity 0 |
| Tombol | 44 × 44px, press `scale(.95)`, border/glass hover |
| Overlay | Fade 240ms `ease-out` |
| Exit | Fade + slide out 220ms; reduced motion langsung |
| Panel | Slide `translateY(-8px) → 0`, 280ms |
| Nav links | Stagger 40ms, mulai 60ms, fade + translateY 8px |
| Bottom controls | Delay 260ms (setelah 5 link) |
| Close | Tombol X yang sama; tidak ada close button terpisah |
| Header | `z-70` saat menu open; overlay `z-60`; header tetap terlihat |
| Desktop | Hamburger dan overlay tidak tampil |

### Perilaku & aksesibilitas

- `aria-label` berubah “Open menu” ↔ “Close menu”; `aria-expanded` mengikuti state.
- Fokus dipindah ke link pertama saat menu dibuka; focus trap mencakup link, CTA, dan kontrol header (logo, theme toggle, tombol X).
- `Escape` menutup menu; fokus kembali ke tombol hamburger setelah exit animation selesai.
- Exit animation: overlay fade-out 220ms; tombol X morph kembali setelah menu unmount.
- Body scroll dikunci selama menu terbuka; `overflow` dipulihkan saat close.
- Header logo/theme toggle tetap terlihat di atas overlay; logo menutup menu saat diklik.
- Reduced motion: overlay dan links langsung tampil, tanpa animasi/stagger.
- Menu overlay memakai `role="dialog"` + `aria-modal="true"` + `aria-label="Mobile navigation"`.
- Tidak ada autoplay atau animasi loop.

### QA checklist

- [ ] Tombol morph ke X saat dibuka dan kembali ke hamburger saat ditutup.
- [ ] Overlay fade + panel slide terlihat halus (240–280ms).
- [ ] Link muncul berurutan; tidak ada layout shift.
- [ ] Tombol X yang sama terlihat di header dan dapat menutup menu.
- [ ] Fokus awal di link pertama; `Escape` mengembalikan fokus ke trigger.
- [ ] Body scroll terkunci saat open dan pulih setelah close.
- [ ] Reduced motion menampilkan menu tanpa animasi.
- [ ] Di desktop hamburger/overlay tidak tampil.

## 18. Interactive terminal (revisi 1.4)

Terminal hero menggantikan code card statis.

| Aspek | Nilai |
| --- | --- |
| Tab | `query.sql`, `pipeline.py`, `status` |
| A11y | `role="tablist"`, `role="tab"`, `aria-selected`, `role="tabpanel"` |
| Keyboard | ArrowLeft / ArrowRight berpindah tab dan memindahkan fokus |
| Copy | Tombol footer; feedback “Copied” 1.6s; fallback `execCommand` |
| Tinggi | Panel `min-height: 256px` agar tidak layout shift saat ganti tab |
| Motion | Underline 200ms; tanpa auto-rotate / typewriter |

Tab aktif memakai accent + underline 1.5px. Tombol copy berada di footer, bukan header, agar tidak tertutup floating pipeline card.

## 19. Scroll progress & section index

- **Progress:** fixed top, 2px, gradient brand, `scaleX(0→1)` via rAF; `aria-hidden`.
- **Section index:** fixed kanan 24px, hanya `min-width: 1440px`; 6 section (Intro, About, Work, Experience, Education, Contact).
- Nomor 01–06 selalu terlihat; aktif accent; label hanya pada hover.
- Section aktif memakai `IntersectionObserver` dengan rootMargin `-35% 0px -55% 0px`.
- Rail disembunyikan di halaman `/work` dan case study.
- Anchor memakai `aria-current="location"`; klik menggulir ke section.

## 20. Theme reveal

- Dark ↔ light memakai View Transitions API: circular `clip-path` dari posisi tombol.
- Durasi 420ms, easing `cubic-bezier(0.16,1,0.3,1)`.
- `flushSync` memastikan class tema diterapkan di dalam callback transisi.
- Fallback instan jika API tidak tersedia atau `prefers-reduced-motion: reduce`.
- Pseudo element `::view-transition-new(root)` menjadi layer reveal; old/new tidak memakai animasi default.
- Tidak ada flash/hydration mismatch: tombol memakai `useSyncExternalStore` untuk mounted state.

## 21. Page load overlay

- Muncul pada **setiap full page load** (refresh / buka baru), bukan saat navigasi internal App Router.
- Overlay full-screen `z-75`: monogram **SQM** 58px, status mono, persentase, dan progress line gradient 2px.
- Progress berjalan 0→100% dalam 1000ms; overlay mulai keluar pada 1100ms dan selesai di 1500ms.
- Exit memakai curtain reveal: seluruh overlay bergeser ke atas 400ms dengan easing `cubic-bezier(0.16,1,0.3,1)`.
- Tidak ada tombol skip; scroll dikunci selama animasi berjalan.
- `prefers-reduced-motion: reduce` menyembunyikan overlay sepenuhnya dan tidak mengunci scroll.
- Overlay memakai CSS animation untuk exit, sehingga tidak meninggalkan blocker jika JavaScript gagal setelah paint.
- Overlay berada di bawah custom cursor (z-80) dan di atas navbar/menu/progress.

## 22. Ambient grain & glow

- **Glow:** dua radial gradient fixed (kanan atas accent, kiri bawah accent-2), 6–10%, `mix-blend-mode: screen` di dark.
- **Grain:** SVG fractal noise 160px, opacity 2.5% light / 4.5% dark, `soft-light`.
- Layer fixed `z-1`/`z-2`, `pointer-events: none`; di bawah header (z-50), menu (z-60/70), progress (z-75), cursor (z-80).
- Tidak beranimasi; tidak menambah beban JS.
- Reduced motion tidak mematikan grain (statis), tetapi mematikan transisi lain.

### QA checklist

- [ ] Tab terminal bisa diklik dan dipindah dengan ArrowLeft/ArrowRight.
- [ ] Copy memberi feedback “Copied” atau fallback berhasil.
- [ ] Progress bar mengikuti scroll.
- [ ] Section index aktif sesuai section; hidden di halaman lain.
- [ ] Theme reveal berjalan dari tombol; fallback tanpa API.
- [ ] Ambient tidak menutupi klik atau fokus.
- [ ] Tidak ada horizontal overflow / hydration error.

## 23. Desktop project card stack / fan (revisi 2.7)

Selected Work di homepage dan `/work` memakai deck 4 kartu di desktop dengan **tumpukan gaya kartu remi (kartu kiri paling depan)**; kartu depan tampil penuh dengan seluruh detail, sedangkan hover/fokus membuka kartu yang aktif dan menggeser kartu lain agar tetap terlihat. Ukuran kartu mengikuti lebar kartu grid 2 kolom sebelum fan dan seluruh tipografi, padding, margin, radius, ikon, serta spotlight diskalakan proporsional; kartu aktif dan non-aktif berukuran identik. Komponen bersama: `ProjectTrack` (membungkus `ProjectCard` + `TiltCard`).

### Cakupan media

- Hanya aktif pada `@media (min-width: 1024px) and (hover: hover) and (pointer: fine)`.
- Breakpoint memakai px eksplisit: `md:` Tailwind v4 = `48rem` = 844.8px karena `html { font-size: 110% }`, sehingga media query px mencegah tablet ikut menjadi fan.
- Di luar media tersebut (tablet 768–1023px, perangkat touch/coarse pointer) tetap grid 2 kolom dengan seluruh detail kartu terlihat.
- Mobile `< 768px` tetap carousel horizontal (lihat §16).

### Tata letak tumpukan (idle)

| Aspek | Nilai |
| --- | --- |
| Lebar kartu | `calc(50vw - 41.2px)` pada 1024–1199px, `calc(50vw - 45.2px)` pada 1200–1439px, `calc(50vw - 75.2px)` pada ≥1440px — sama persis dengan kartu grid 2 kolom sebelum fan: `470.8px` @1024, `594.8px` @1280, `644.8px` @1440, `884.8px` @1920 |
| Skala proporsional | `--fan-k: tan(atan2(var(--fan-w), 470.8px))` → `1` @1024, `1.2634` @1280, `1.3696` @1440, `1.8794` @1920; mengalikan padding body `26.4px`, gap tags `8.8px`, tag (padding `4px 8px`, font `9.9px`, radius `6px`), judul (margin-top `17.6px`, font `23.1px / 29.7px`), summary (margin-top `13.2px`, font `14.3px / 23.1px`), impact (margin-top `26.4px`, value `17.6px / 26.4px`, label margin-top `4.4px`, font `12.1px / 17.6px`), footer (padding-top `26.4px`), rule (margin-bottom `17.6px`), CTA (`14.3px / 21.45px`), ikon panah `15px`, radius kartu `20px`, spotlight `180px` |
| Jarak antar pusat (step) | `clamp(64px, 5.2vw, 86px)` — strip kartu belakang yang terlihat ±64–90px |
| Tinggi deck | `calc(690.9px * var(--fan-k) + 48px)` → `738.9px` @1024, `920.9px` @1280, `994.2px` @1440, `1346.4px` @1920 — ruang cadangan untuk kartu tertinggi + lift agar tidak menggeser layout |
| Slot | absolut, center, `pointer-events: none`; kartu `pointer-events: auto` |
| Urutan tumpukan idle | **kiri paling depan**: kartu 0 (kiri) terbuka penuh, z-index `4 / 3 / 2 / 1` untuk kartu 0–3 |
| Kartu depan (0) | tegak `0°`, offset Y `0px`, **detail lengkap**: preview 8:5 + tags + judul + summary + impact + “Read case study” |
| Kartu belakang (1–3) | **hanya preview 8:5** (body tersembunyi: `grid-template-rows: 0fr`, opacity 0); rotasi `-1° / 1° / 3°`, offset Y `6 / 12 / 18px` |
| Rotasi slot | `-3° / -1° / 1° / 3°` (kartu 0 memakai `-3°` hanya saat menjadi saudara); origin rotasi `50% 100%` |
| Radius & ukuran | Radius kartu `calc(20px * var(--fan-k))`; padding body saat terbuka `calc(26.4px * var(--fan-k))`. Semua kartu (aktif maupun tidak) memakai lebar dan skala yang sama — **tidak ada `scale`** pada kartu aktif maupun saudara; pembeda hanya z-index, posisi/rotasi, opacity, dan konten (detail penuh vs preview-only) |

### Hover-forward & geser saudara

- State di `ProjectTrack`: `hovered` (pointer), `focused` (keyboard di dalam deck); `active = hovered ?? focused`; `open = active ?? 0`.
- Deck mendapat `data-active="0..3"` saat ada kartu aktif; tiap kartu mendapat `data-active` dan `data-open` (kartu terbuka = kartu aktif, atau kartu 0 saat idle).
- Kartu aktif/fokus: **detail lengkap terbuka** (tags, judul, summary penuh tanpa clamp, impact value + label, “Read case study”) dengan `grid-template-rows: 0fr → 1fr` `460ms cubic-bezier(0.16, 1, 0.3, 1)` + opacity `240ms ease`; lurus (`0°`), `translateY(-10px)`, slot `z-index: 30`, opacity 1; ukuran kartu tidak berubah.
- Kartu lain: kembali menjadi **preview-only** (termasuk kartu 0 bila bukan yang aktif), opacity `0.72`; ukuran tetap sama dengan kartu aktif.
- **Saudara bergeser ke dua arah** dari kartu aktif: kartu di kiri aktif bergeser ke kiri, kartu di kanan aktif bergeser ke kanan, masing-masing sebesar `--fan-shift: clamp(40px, 3.4vw, 56px)`. Saat kartu 0 aktif, semua saudara (kanan) bergeser ke kanan.
- Z-index saudara diurutkan berdasarkan jarak ke kartu aktif (`19 / 18 / 17`, makin dekat makin atas) sehingga tiap kartu belakang tetap terlihat sebagai strip di kiri/kanan kartu aktif; kartu aktif tetap `30`.
- Transisi wrapper (geser + rotasi + lift): transform `520ms cubic-bezier(0.16, 1, 0.3, 1)`, opacity `320ms ease`; tidak ada transisi skala kartu.
- `pointerleave` di deck mereset `hovered`; fokus yang keluar dari deck mereset `focused`; idle mengembalikan kartu 0 sebagai kartu depan terbuka.
- Tilt 3D (`TiltCard`), spotlight, preview zoom, focus ring, dan custom cursor `VIEW` tetap aktif di dalam kartu.

### Aksesibilitas & fallback

- Keyboard: fokus pada kartu (Tab) mengisi `focused`, membuka kartu tersebut, menggeser dan meredupkan saudara; urutan tab tetap urut DOM; Enter mengikuti link `TiltCard`. Focus ring 2px offset 3px digambar pada `.project-card` agar mengikuti transform kartu aktif, sementara outline anchor dimatikan hanya di dalam media fan.
- `prefers-reduced-motion: reduce`: durasi transisi menjadi `0.01ms`; transform tilt/lift pada `.card-surface` dan zoom preview dimatikan; pergeseran saudara dan pembukaan detail terjadi instan; posisi tumpukan tetap dapat difokus/dibaca.
- Touch/coarse pointer: tidak ada fan transform; grid 2 kolom dengan detail penuh; `data-active`/`data-open` tidak mengubah tampilan.
- Diukur di 1024, 1280, 1440, 1920 (dark & light, homepage & `/work`): lebar kartu sama dengan grid 2 kolom (470.8 / 594.8 / 644.8 / 884.8px), skala kartu 1 di semua state, kartu depan idle penuh (summary tidak terpotong), strip belakang 64–86px, hover semua indeks tepat, saudara bergeser ±40–56px, tinggi deck 738.9 / 920.9 / 994.2 / 1346.4px, overflow horizontal 0, error console 0.

### QA checklist

- [ ] Di ≥1024px pointer fine, saat diam kartu kiri tampil penuh dengan preview, tags, judul, summary, impact, dan “Read case study”; tiga kartu belakang hanya strip preview ±64–90px.
- [ ] Kartu aktif dan non-aktif berukuran identik (tidak ada `scale`); tipografi, padding, margin, radius, ikon, dan spotlight terskala proporsional mengikuti kartu grid 2 kolom (`k = lebar kartu / 470.8px`).
- [ ] Hover/fokus kartu mana pun: kartu aktif lurus, naik, membuka detail lengkap; kartu lain kembali preview-only, meredup, dan bergeser ±40–56px ke kiri/kanan sehingga semuanya tetap terlihat.
- [ ] Pointer keluar deck mengembalikan kartu kiri sebagai kartu depan terbuka, tanpa flicker.
- [ ] Tilt 3D tetap mengubah `transform` link saat hover; klik kartu (termasuk kartu belakang) membuka case study yang benar.
- [ ] Fokus keyboard membuka detail kartu, menggeser saudara, dan menaikkan z-index; Enter menavigasi.
- [ ] Di 1024–1920px kartu tidak terpotong navbar/deck dan tidak menimbulkan overflow horizontal; tinggi deck mengikuti skala kartu tanpa layout shift.
- [ ] Di 900px (tablet) dan 390px (mobile) tidak ada transform fan; tablet grid 2 kolom, mobile carousel dengan panah.
- [ ] Perangkat touch lebar (1366px) memakai grid, bukan fan.
- [ ] Reduced motion: tanpa animasi, detail dan pergeseran langsung tampil, tidak ada error console.

