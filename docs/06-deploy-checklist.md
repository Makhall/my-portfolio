# 06 — Git & Deployment Checklist

Checklist final untuk membawa portfolio dari folder lokal ke Vercel tanpa kehilangan URL lama `https://siddiq-makhalli.vercel.app`.

## 1. Pre-flight lokal

Jalankan dari root project:

```bash
npm ci
npm run lint
npm run typecheck
npm run build
npm run start
```

Smoke test di `http://localhost:3000`:

- [ ] `/` tampil normal, dark & light theme
- [ ] Navbar center, logo hover, theme toggle, mobile menu
- [ ] 4 kartu Work dan carousel mobile
- [ ] `/work`, `/work/crime-data-eda`, `/work/ecommerce-sales-pipeline`, `/work/cafe-sales-dashboard`, `/work/retail-sales-dashboard`
- [ ] `/resume.pdf` benar-benar CV asli
- [ ] `/opengraph-image` 1200×630
- [ ] `/icon.svg` tampil sebagai favicon di tab browser
- [ ] `/sitemap.xml`, `/robots.txt`
- [ ] Form kontak: validasi error, loading, sukses/gagal
- [ ] Tidak ada overflow horizontal di 390px, 1440px, 1920px
- [ ] Keyboard: skip link, nav, terminal tabs, carousel, form, theme toggle

## 2. Git pertama kali

Folder ini belum berupa repository Git. Dari root project:

```bash
git init -b main
git add .
git status
```

Pastikan yang masuk staging **bukan**:

- `node_modules/`
- `.next/`
- `.env.local` atau file `.env` lain
- `tsconfig.tsbuildinfo`
- file QA sementara

`.gitignore` sudah menangani item di atas. Setelah review:

```bash
git commit -m "feat: launch Siddiq Makhalli data analyst portfolio"
```

Buat repository GitHub, lalu:

```bash
git remote add origin https://github.com/USERNAME/REPO.git
git push -u origin main
```

Jika memakai GitHub CLI:

```bash
gh repo create REPO --private --source=. --remote=origin --push
```

## 3. Environment variables

Siapkan di Vercel → Project → Settings → Environment Variables:

| Key | Value | Catatan |
| --- | --- | --- |
| `RESEND_API_KEY` | `re_...` | Secret; jangan commit |
| `CONTACT_EMAIL` | `siddiq.makhalli17@outlook.com` | Tujuan pesan |
| `CONTACT_FROM_EMAIL` | `Portfolio <no-reply@domain-verifikasi>` | Domain harus verified di Resend |
| `NEXT_PUBLIC_SITE_URL` | `https://siddiq-makhalli.vercel.app` | Tanpa trailing slash |

Catatan Resend:

- `from` harus memakai domain yang sudah diverifikasi.
- `to` boleh email Outlook/Gmail biasa.
- Tanpa `RESEND_API_KEY`, production akan menampilkan fallback error email, bukan sukses palsu.
- Rate limit masih in-memory; cukup untuk portfolio, tapi tidak ketat di multi-instance serverless.

## 4. Resend

- [ ] Buat API key di Resend
- [ ] Tambahkan domain pengirim
- [ ] Pasang DNS record (SPF/DKIM) yang diberikan Resend
- [ ] Tunggu status **Verified**
- [ ] Set `CONTACT_FROM_EMAIL` memakai domain tersebut
- [ ] Kirim test message dari form production ke inbox nyata
- [ ] Cek spam folder dan header `Reply-To`

## 5. Vercel

### Pilihan A — pertahankan project & URL lama (disarankan)

Gunakan project Vercel lama `siddiq-makhalli`, lalu ganti source repository-nya:

1. Buka project `siddiq-makhalli` di Vercel.
2. Settings → Git → Connect Git Repository.
3. Pilih repository portfolio yang baru.
4. Pastikan Framework Preset **Next.js**, Root Directory `./`.
5. Build Command `npm run build`, Install Command `npm install` (default).
6. Node.js Version **22.x**.
7. Set environment variables di atas.
8. Deploy.

Dengan cara ini, URL `siddiq-makhalli.vercel.app` tetap dipakai.

### Pilihan B — project baru

Jika membuat project baru:

1. Import repository dari GitHub.
2. Nama project harus `siddiq-makhalli` agar default domain tetap sama.
3. Jika nama sudah dipakai project lama, rename project lama terlebih dahulu, lalu rename project baru.
4. Set environment variables, deploy, dan verifikasi domain.

Jangan mengandalkan `siddiq-makhalli.vercel.app` sebagai custom domain terpisah; default `.vercel.app` terikat ke nama project.

## 6. Verifikasi setelah deploy

- [ ] `https://siddiq-makhalli.vercel.app/`
- [ ] `/work`
- [ ] 4 halaman case study
- [ ] `/resume.pdf` → `application/pdf`
- [ ] `/opengraph-image` → PNG 1200×630
- [ ] `/sitemap.xml` dan `/robots.txt` memakai URL final
- [ ] `/icon.svg` terlihat di tab browser (hard refresh)
- [ ] Title: `Siddiq Makhalli — Data Analyst`
- [ ] Canonical benar
- [ ] JSON-LD Person terbaca (Rich Results Test)
- [ ] OG preview benar di LinkedIn / WhatsApp / X
- [ ] Form kontak benar-benar mengirim email
- [ ] Light/dark theme, mobile menu, carousel, logo hover
- [ ] Tidak ada console error
- [ ] Lighthouse mobile: Performance, Accessibility, Best Practices, SEO
- [ ] 404 page tampil benar
- [ ] Redirect / alias lama tidak membingungkan

## 7. Setelah publish

- [ ] Update link portfolio di LinkedIn, GitHub, dan CV jika perlu
- [ ] Commit dokumen/favicon/final copy
- [ ] Simpan salinan environment variables di password manager
- [ ] Aktifkan Vercel deployment protection hanya jika perlu
- [ ] Opsional: pasang Plausible/Umami
- [ ] Opsional: ganti rate limit ke Upstash Redis
- [ ] Opsional: update mockup FigCraft ke layout final full-bleed

## 8. Rollback

Jika deploy bermasalah:

- Vercel → Deployments → pilih deployment stabil → **Promote to Production**.
- Atau `git revert HEAD` lalu push commit baru.
- Jangan force-push ke `main` setelah publish.
