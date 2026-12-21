# 02 — Information Architecture

## 1. Tujuan & audiens

**Tujuan utama:** meyakinkan hiring manager, recruiter, atau calon klien bahwa Siddiq adalah Data Analyst yang bisa membersihkan data, membangun pipeline, dan mengubahnya menjadi keputusan — dalam < 60 detik.

**Audiens:**

1. **Hiring manager / recruiter data** — mencari bukti cleaning, SQL, Python, dashboard, dan cara berpikir.
2. **Founder / klien analytics** — mencari kejelasan scope, kualitas data, dan hasil.
3. **Sesama analyst** — mencari proses, trade-off, dan dokumentasi.

**Aksi yang diharapkan:**

- Membuka minimal satu case study.
- Mengunduh CV.
- Mengirim pesan lewat form atau email.
- Mengikuti link GitHub/LinkedIn.

## 2. Prinsip narasi

Urutan halaman mengikuti pertanyaan pembaca:

1. **Siapa dia, dan apakah ini relevan?** → Hero.
2. **Apa tools dan pengalamannya?** → Tech marquee + About.
3. **Apa yang pernah dia kerjakan?** → Selected Work.
4. **Di mana dia bekerja?** → Experience.
5. **Apa latar belakang dan sertifikasinya?** → Education.
6. **Bagaimana saya menghubunginya?** → Contact.

Setiap section harus bisa dipahami dari heading + satu kalimat pertama. Satu CTA utama di hero, satu di experience, satu di contact.

## 3. Sitemap

```
/                       Single-page portfolio
├─ #top                 Hero
├─ #about               About + capabilities + stack
├─ #work                Selected Work (4 proyek)
├─ #experience          Experience
├─ #education           Education + certifications
└─ #contact             Contact
/work                    Semua proyek
/work/[slug]             Case study detail (4 halaman statis)
/resume.pdf              CV asli (unduhan)
/api/contact             POST — kirim pesan (server-only)
```

Tidak ada blog, CMS, login, testimonial, atau halaman About terpisah.

## 4. Navigasi

**Order navbar:** About · Work · Experience · Education · Contact · [Resume]

- Order navbar mengikuti urutan section.
- Link aktif memakai warna teks penuh dan indikator garis.
- Navbar sticky: transparan di atas hero, menjadi blur + hairline setelah scroll.
- CTA `Resume ↓` selalu terlihat di desktop; di mobile masuk ke drawer.
- Logo monogram kembali ke `#top`.

**Anchor behavior:**

- Smooth scroll dengan offset setinggi navbar (88/64 px).
- `scroll-margin-top` pada setiap section.
- `prefers-reduced-motion` → scroll instan.

## 5. Section spec

### 5.1 Navbar

| Aspek | Spesifikasi |
| --- | --- |
| Tujuan | Navigasi cepat + akses CV |
| Konten | Logo, 5 link, theme toggle, Resume |
| Desktop | 1440 × 88; logo kiri; nav benar-benar di tengah viewport; aksi kanan |
| Mobile | 390 × 64; logo, theme toggle, menu 44 × 44 |
| Mobile menu | Tiga garis morph jadi X; overlay fade + panel slide; link stagger; focus trap; Escape menutup |
| State | Scrolled (blur), menu open, active link; theme toggle 64 × 34 di-center vertikal, knob slide + icon crossfade |
| Logo hover | `SQM` polos tanpa background naik + memudar; `SIDDIQ MAKHALLI` muncul di posisi yang sama dengan mono uppercase. Tidak menggeser nav. |
| A11y | `<nav aria-label="Primary">`, skip link, `aria-expanded`; logo juga bereaksi pada keyboard focus; fokus kembali ke trigger |

### 5.2 Hero (`#top`)

| Aspek | Spesifikasi |
| --- | --- |
| Tujuan | Menyatakan posisi, spesialisasi, bukti singkat, CTA |
| Konten | Badge availability, H1 2 baris, typewriter role, deskripsi, 2 CTA, 3 statistik, terminal + 2 floating card |
| Latar | Full-bleed grid halus + ambient glow; tanpa WebGL |
| Interaksi | Tab terminal `query.sql` / `pipeline.py` / `status`, copy, pipeline/data quality cards, counters |
| Desktop | Teks kiri; terminal kanan; tinggi 752 |
| Mobile | Badge → H1 4 baris → role → deskripsi → CTA full width → terminal → stats |
| CTA | “View work” (primary), “Get in touch” (secondary) |
| Data | Availability, headline, 5 role, deskripsi, 3 statistik |
| A11y | Satu `<h1>`; typewriter diberi `aria-label` berisi semua role; terminal memakai tablist/tabpanel |

**Aturan copy H1:** maksimal 2 baris desktop / 4 baris mobile. Jangan mengganti menjadi paragraf.

**Statistik:** 4 proyek, 3+ tahun, 6 sertifikasi — semuanya dari data nyata. Angka dianimasikan sekali; nilai final tetap tersedia untuk screen reader.

### 5.3 Tech marquee

| Aspek | Spesifikasi |
| --- | --- |
| Tujuan | Menunjukkan tools utama dengan cepat |
| Konten | Label “Tools I work with” + 9 item: Power BI, Python, SQL Server, MySQL, Pandas, Matplotlib, Seaborn, Jupyter, Node.js |
| Desktop | 1440 × 140; label kiri, marquee kanan |
| Mobile | Marquee horizontal; pause saat hover/focus; fallback statis |
| Interaksi | Auto-scroll 40s linear; edge fade; duplikat `aria-hidden` |
| Catatan | Tidak ada logo klien atau klaim employer |

### 5.4 About + Skills (`#about`)

| Aspek | Spesifikasi |
| --- | --- |
| Tujuan | Konteks personal + capabilities + stack |
| Konten | Label 01, H2, foto portrait, 2 paragraf bio, 4 capability card, link “Let's build together”, card “Core stack” 4 grup + focus line |
| Desktop | Foto 420; teks kanan; stack card full width |
| Mobile | Foto → bio → capabilities → stack |
| CTA | “Let's build together →” ke `#contact` |
| Data | Bio, lokasi, foto, capabilities, stack per kategori |

**Aturan:** stack maksimal 5 item per grup. Fokus pada tools yang relevan dengan job target, bukan daftar panjang.

### 5.5 Selected Work (`#work`)

| Aspek | Spesifikasi |
| --- | --- |
| Tujuan | Bukti kemampuan lewat proses dan hasil, bukan galeri screenshot |
| Konten | Label 02, H2, intro, link “View all projects”, 4 project card |
| Card | Kartu depan: preview 8:5 + 2 tag + judul + summary penuh + impact value + penjelasan + footer “Read case study”. Kartu belakang saat tumpukan hanya preview 8:5; detailnya muncul saat kartu menjadi aktif (hover/fokus). |
| Desktop | Tumpukan kartu remi 4 kartu pada ≥1024px pointer presisi (kiri paling depan, strip belakang ±64–90px): lebar kartu sama dengan grid 2 kolom sebelum fan (470.8px @1024, 594.8px @1280, 644.8px @1440, 884.8px @1920) dengan tipografi, padding, margin, radius, ikon, dan spotlight terskala proporsional; kartu kiri tampil penuh dengan detail lengkap saat diam; hover/fokus membuat kartu aktif lurus, naik 10px, detail penuh, z 30; kartu lain kembali preview-only, opacity 0.72, dan bergeser ke dua arah ±40–56px dari kartu aktif (saudara terdekat di atas) agar tetap terlihat; semua kartu berukuran identik tanpa scale; `TiltCard` tetap aktif. Touch/tablet memakai grid 2 × 2. |
| Tablet | 2-up; fan nonaktif; seluruh detail kartu terlihat |
| Mobile | Horizontal scroll-snap carousel: kartu 84vw + peek, panah 44px, dots; non-loop. Berlaku juga di `/work`, dengan panah di kanan baris eyebrow. |
| Interaksi | Seluruh card link; tumpukan kartu remi desktop + hover-forward detail reveal 460ms + pergeseran saudara ±40–56px; tilt 3D ±6°; spotlight; cursor ring + `VIEW`; swipe/arrow; focus-within memicu state aktif; focus ring |
| Data | slug, title, tags, summary, impact, preview, externalUrl, year, role, stack, case study |

**Struktur case study (implemented):**

1. Header: tags, judul, ringkasan, link “View original”, tahun/role/stack.
2. Preview dashboard.
3. The problem.
4. The approach (numbered list).
5. The outcome + impact card.
6. What I'd keep (reflection).
7. CTA ke contact.

### 5.6 Experience (`#experience`)

| Aspek | Spesifikasi |
| --- | --- |
| Tujuan | Menunjukkan progres karier dan kepemilikan |
| Konten | Label 03, H2, intro, tombol CV, timeline 2 item |
| Desktop | Kiri 380; kanan 760; section 820 |
| Mobile | Stack; timeline full width; tombol CV full width |
| Item | Tanggal + lokasi, role, company, deskripsi 2 baris, 3–4 tag |
| A11y | `<ol>` untuk timeline; tanggal memakai `<time>` |

Urutan terbaru di atas. Pendidikan dan sertifikasi punya section sendiri.

### 5.7 Education (`#education`)

| Aspek | Spesifikasi |
| --- | --- |
| Tujuan | Menunjukkan fondasi matematika dan pembelajaran berkelanjutan |
| Konten | Label 04, H2, intro, card universitas + highlights, grid 6 sertifikasi |
| Desktop | University card full width; certifications 3 kolom |
| Tablet | Certifications 2 kolom |
| Mobile | Stack; card full width |
| Interaksi | Sertifikasi dengan link eksternal bisa diklik; yang tidak punya link tampil statis |
| Data | school, degree, period, location, highlights, certification title/issuer/date/href |

### 5.8 Contact (`#contact`)

| Aspek | Spesifikasi |
| --- | --- |
| Tujuan | Konversi percakapan |
| Konten | Panel: badge, H2, intro, email, lokasi, 3 sosial; form Name/Email/Message |
| Desktop | Kiri 440; kanan 500; padding 64 |
| Mobile | Stack; form full width; input 46; textarea 112 |
| CTA | “Send message” + catatan respons |
| Interaksi | Spotlight lembut; tombol Send magnetic; cursor ring di atas link/form |
| State | Idle, submitting, success, error, rate-limited |
| A11y | Label eksplisit, error `aria-describedby`, status `aria-live`; cursor khusus off di input |

Form tidak menampilkan sukses palsu. Jika email gagal, tampilkan error dan alternatif `mailto:`.

### 5.9 Footer

| Aspek | Spesifikasi |
| --- | --- |
| Konten | Logo + copyright, “Designed in FigCraft · Built with Next.js + Tailwind”, “Back to top” |
| Desktop | 3 kolom, tinggi 110 |
| Mobile | Stack center, gap 12 |
| Interaksi | Back to top ke `#top` |

## 6. Theme behavior

- **Default:** dark.
- Light theme mencakup seluruh section; permukaan putih murni dengan border 1px dan shadow halus.
- Pilihan disimpan di `localStorage` dan diterapkan sebelum paint.
- Toggle biner dark ↔ light; tidak ada opsi “system” di UI.
- Set `class="dark"` pada `<html>`; update `<meta name="theme-color">`.
- Preview proyek tetap gelap di kedua tema sebagai “screenshot produk”.
- Toggle memiliki `aria-label` dinamis: “Switch to light theme” / “Switch to dark theme”.
- Circular reveal 420ms dari posisi tombol; fallback instan pada reduced motion.

## 7. Interaction & motion

Detail ada di `docs/05-interaction-spec.md`; ini ringkasan perilaku produk.

| Fitur | Perilaku | Catatan |
| --- | --- | --- |
| Page load | Overlay SQM + status + persentase, progress line, curtain reveal | 1500ms, setiap full load; reduced motion skip |
| Custom cursor | Dot 6px + ring 32px; membesar di link (48px) dan project card (56px + label `VIEW`) | Hanya pointer presisi; nonaktif di form, touch, reduced motion |
| Hover | Tombol lift 2px; card lift 4px; border/shadow naik; preview zoom 1.02 | 150–220ms; tidak menggeser layout |
| Work card stack | 4 kartu menumpuk kiri-depan di desktop; lebar kartu = grid 2 kolom dengan skala proporsional untuk tipografi/padding/radius/ikon, kartu aktif & non-aktif identik tanpa scale; kartu depan penuh (preview, tags, judul, summary, impact, footer), 3 kartu belakang strip preview; hover/focus membuat kartu aktif lurus, naik, detail penuh; saudara kembali preview-only, redup 0.72, bergeser ±40–56px ke dua arah agar tetap terlihat | 520ms transform + geser, 460ms detail; fallback grid 2 kolom, mobile carousel, reduced motion statis |
| Magnetic | CTA utama, Send, Resume tertarik maksimal 8px | Reset 220ms; nonaktif touch |
| Tilt 3D | Project card miring maksimal 6° mengikuti pointer | Perspective 900px; reset saat keluar |
| Spotlight | Glow radial mengikuti pointer di project card/contact panel | Opacity rendah; nonaktif touch |
| Marquee | Tech marquee 40s linear, pause saat hover/focus | Duplikat `aria-hidden`; statis pada reduced motion |
| Terminal | Tab `query.sql` / `pipeline.py` / `status`, copy, keyboard arrow | Hero only; copy feedback 1.6s |
| Theme toggle | Circular reveal 420ms dari posisi tombol | View Transitions API; fallback instan |
| Scroll progress | Bar gradient 2px di top | Dekoratif, `scaleX` via rAF |
| Section index | Rail kanan ≥1440px; nomor section aktif; label on hover | Nonaktif di halaman case study |
| Counters | Statistik hero naik sekali saat masuk viewport | 1.2s; nilai final untuk screen reader |
| Reveal | Section/card fade + translateY 8px | 500ms, sekali, stagger 60ms |
| Parallax | Glow bergerak maksimal 12px | Nonaktif mobile/reduced motion |

**Aturan naratif:** interaksi harus membantu orientasi. Footer “Read case study” tetap terlihat agar card tidak bergantung pada cursor label.

## 8. SEO & sharing

| Item | Nilai |
| --- | --- |
| Title | `Siddiq Makhalli — Data Analyst` |
| Description | `Data Analyst & Mathematician in Jakarta building scalable ETL pipelines, clean datasets, and clear Power BI visualizations.` |
| Canonical | `https://siddiq-makhalli.vercel.app/` |
| OG image | 1200 × 630, dark hero + nama + role |
| Twitter card | `summary_large_image` |
| Language | `en` |
| JSON-LD | `Person` (name, jobTitle, url, sameAs, address) |

- Satu `<h1>` per halaman.
- Gambar proyek memakai alt yang menjelaskan isi dashboard.
- URL case study: `/work/crime-data-eda`, `/work/ecommerce-sales-pipeline`, `/work/cafe-sales-dashboard`, `/work/retail-sales-dashboard`.
- Sitemap & robots di-generate oleh Next.js.

## 9. Analytics

Tool: Plausible/Umami/Cloudflare Web Analytics (tanpa cookie, tanpa PII).

| Event | Properti |
| --- | --- |
| `resume_download` | `source` (nav/hero/experience) |
| `project_open` | `slug` |
| `contact_submit` | `status` (success/error) |
| `theme_toggle` | `to` (dark/light) |
| `social_click` | `network` |

Jangan mengirim isi pesan, email, atau nama ke analytics.

## 10. State & edge cases

- **Konten kosong:** section Education/Certifications tidak dirender jika tidak ada item; jangan render heading kosong.
- **Gambar gagal:** tampilkan gradient placeholder + inisial proyek.
- **Form offline:** tampilkan pesan error jaringan + alamat email.
- **Rate limit:** pesan “Too many messages — try again in an hour.”
- **Reduced motion:** nonaktifkan cursor khusus, reveal, parallax, marquee, tilt, magnetic, dan counter animation; hover hanya warna/border. Pada tumpukan kartu, tilt/lift dan zoom preview dimatikan, durasi transisi ~0; detail dan pergeseran saudara langsung tampil.
- **Touch:** nonaktifkan cursor khusus, tilt, magnetic, spotlight, dan fan; hover tidak boleh “sticky”. Kartu memakai grid 2 kolom dengan detail penuh.
- **JS mati:** konten tetap terbaca; form menampilkan fallback `mailto:`; reveal tidak menyembunyikan konten.
- **Nama panjang:** H1 dan card title wrap, bukan truncate.
- **Tema terang:** code card dan floating card harus tetap terbaca.
- **Latar hero:** full-bleed dengan grid/glow; tidak ada canvas atau animasi WebGL.

## 11. Out of scope

- Blog / artikel.
- CMS.
- Bilingual toggle.
- Testimoni.
- Login / dashboard.
- Pembayaran.
- Halaman “uses” / gear.
- WebGL / 3D scene.
- Cursor trail, suara, autoplay video.
