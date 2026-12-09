# 04 — Content Inventory

Inventaris konten final untuk website Siddiq Makhalli. Semua teks di bawah sudah dipindahkan ke `src/content/*` dan dipakai di halaman. Bahasa konten: Inggris; dokumentasi: Indonesia.

> **Status: final.** Tidak ada identitas, perusahaan, metrik, atau link placeholder yang tersisa. Angka dan riwayat berasal dari portfolio lama dan CV asli.

## 1. Identitas & global

| Field | Nilai |
| --- | --- |
| Nama | `Siddiq Makhalli` |
| Inisial logo | `SQM` |
| Wordmark | `siddiq.makhalli` (tidak ditampilkan; hover logo memakai `SIDDIQ MAKHALLI`) |
| Role | `Data Analyst` |
| Lokasi | `Jakarta, Indonesia · GMT+7` |
| Email | `siddiq.makhalli17@outlook.com` |
| Domain | `https://siddiq-makhalli.vercel.app` |
| Availability | `Available for work` |
| CV | `public/resume.pdf` (CV asli) |
| Copyright | `© 2026 Siddiq Makhalli` |
| Tagline | `Analyzing to Understand. Understanding to Impact.` |

**Navbar:** About · Work · Experience · Education · Contact · Resume ↓
**Footer:** `Designed in FigCraft · Built with Next.js + Tailwind` · `Back to top ↑`
**Label tech marquee:** `TOOLS I WORK WITH`

## 2. Hero

**H1 (2 baris):**

```
Analyzing to Understand.
Understanding to Impact.
```

**Typewriter roles:** `Data Analyst` · `ETL Developer` · `Data Visualization` · `Problem Solver` · `Data Enthusiast`

**Deskripsi:**

> **Data Analyst & Mathematician** specializing in building scalable ETL pipelines and clear visualizations.

**CTA:** `View work →` · `Get in touch ↗`

**Statistik:**

| Value | Label |
| --- | --- |
| 4 | projects shipped |
| 3+ | years in data |
| 6 | certifications |

**Terminal tabs:** `query.sql` · `pipeline.py` · `status`

`query.sql`:

```sql
SELECT district, crime_type, COUNT(*) AS incidents
FROM crimes
WHERE incident_date >= '2025-01-01'
GROUP BY 1, 2
ORDER BY incidents DESC
LIMIT 10;
```

`pipeline.py`:

```py
import pandas as pd

df = pd.read_csv("sales_clean.csv")
df["revenue"] = df["price"] * df["quantity"]
monthly = df.groupby("month")["revenue"].sum()

print(monthly.sort_index())
```

`status`:

```
records processed: 5,250
quality issues fixed: 30+
refresh schedule: daily
source: CSV
```

**Floating card 1:** `PIPELINE` · `Healthy` · `daily@08:00 · on schedule`
**Floating card 2:** `DATA QUALITY` · `5,250` · `rows` · `30+ fixed`

**Mobile hero:** H1 4 baris (`Analyzing to / Understand. / Understanding to / Impact.`), deskripsi singkat:
> Data Analyst & Mathematician specializing in Python-based data cleaning and ETL.

## 3. Tech marquee

`Power BI` · `Python` · `SQL Server` · `MySQL` · `Pandas` · `Matplotlib` · `Seaborn` · `Jupyter` · `Node.js`

Section ini menggantikan logo strip klien. Tidak ada logo perusahaan yang diklaim.

## 4. About

**Label:** `01 — About`
**H2:** `I transform messy data into actionable intelligence.`

**Bio 1:**

> I am a Data Analyst with a background in Mathematics, driven by the challenge of finding order in chaos. I specialize in building robust ETL pipelines and creating clear, strategic visualizations that help businesses make accurate decisions.

**Bio 2:**

> Currently, I focus on Python-based data cleaning, report automation, and clear Power BI dashboards — bridging the gap between raw datasets and high-value insights.

**Link:** `Let's build together ↗`

**Capabilities:**

| Label | Value |
| --- | --- |
| Data Cleaning | Python / Pandas / NumPy |
| Visualization | Power BI / Matplotlib / Seaborn |
| Databases | SQL Server / MySQL / Node.js |
| Interests | Web Dev / AI / Data Engineering / Machine Learning / BI / Predictive Analytics / Pipeline Automation |

**Core stack:**

| Group | Items |
| --- | --- |
| Visualization | Power BI, Matplotlib, Seaborn |
| Databases | SQL Server, MySQL, Node.js |
| AI / Data | Python, Pandas, NumPy, scikit-learn |
| Tools | Excel, GitHub, VS Code, Jupyter |

**Focus line:** `Currently focused on Python-based data cleaning, Power BI dashboards, and analytics engineering.`
**Photo:** `public/about.jpg` — alt `Siddiq Makhalli`.
**Meta card:** `2026`

## 5. Selected Work

**Label:** `02 — Selected work`
**H2:** `Data work, end to end.`
**Intro:**

> Four projects across cleaning, pipelines, and dashboards. Each one shows the problem, the cleaning decisions, and the outcome.

**Link:** `View all projects →`

### Project 1 — Messy Crime Dataset

| Field | Value |
| --- | --- |
| Slug | `crime-data-eda` |
| Tags | `PYTHON`, `POWER BI` |
| Title | Messy Crime Dataset — Cleaning & EDA |
| Summary | Cleaned and explored 5,250 crime records with 30+ quality issues, then turned the validated data into an exploratory view of crime type, severity, and district trends. |
| Impact value | 5,250 records |
| Impact label | 30+ quality issues resolved across duplicates, missing values, and malformed coordinates. |
| Year / role | 2026 · Data Analyst |
| Stack | Python, Pandas, NumPy, Power BI, VS Code |
| Original | https://lnkd.in/p/ge-kCznA |

### Project 2 — E-Commerce Sales Pipeline

| Field | Value |
| --- | --- |
| Slug | `ecommerce-sales-pipeline` |
| Tags | `PYTHON`, `SEABORN` |
| Title | E-Commerce Sales Pipeline & Insights |
| Summary | Built an end-to-end pipeline from messy Kaggle source tables to a unified analytical dataset and a clear set of revenue, geography, and payment insights. |
| Impact value | 3 tables merged |
| Impact label | Orders, customers, and payments unified into one analytical dataset with revenue metrics. |
| Year / role | 2026 · Data Analyst |
| Stack | Python, Pandas, NumPy, Seaborn, VS Code |
| Original | https://lnkd.in/gN89e5ms |

### Project 3 — Cafe Sales

| Field | Value |
| --- | --- |
| Slug | `cafe-sales-dashboard` |
| Tags | `PANDAS`, `MATPLOTLIB` |
| Title | Cafe Sales Cleaning & Dashboard |
| Summary | An end-to-end data analytics project covering string normalization, cross-imputation, anomaly handling, and exploratory visualization for a cafe sales dataset. |
| Impact value | Cross-imputation |
| Impact label | Missing values reconstructed from Quantity, Price Per Unit, and Total Spent. |
| Year / role | 2026 · Data Analyst |
| Stack | Python, Pandas, NumPy, Matplotlib, Seaborn, VS Code |
| Original | https://github.com/Makhall/Cafe-Sales-Pipeline |

### Project 4 — Dirty Retail Sales

| Field | Value |
| --- | --- |
| Slug | `retail-sales-dashboard` |
| Tags | `PANDAS`, `DASHBOARD` |
| Title | Dirty Retail Sales — Imputation & Dashboard |
| Summary | Transformed a messy retail dataset into a validated 90-day sales performance dashboard covering revenue, discounts, and payment methods. |
| Impact value | 90-day dashboard |
| Impact label | A 4-panel view of recent revenue, discounts, and payment behavior. |
| Year / role | 2026 · Data Analyst |
| Stack | Python, Pandas, Matplotlib, Seaborn, Data Cleaning |
| Original | https://lnkd.in/p/gZq6Mp6G |

Setiap proyek punya halaman `/work/[slug]` dengan **Problem**, **Approach**, **Outcome**, dan **Reflection**, plus link ke proyek asli.

## 6. Experience

**Label:** `03 — Experience`
**H2:** `Three years of data work.`
**Intro:**

> From management information systems to client analytics — each role added a layer: reporting, then modeling, then decision support.

**CTA:** `Download CV ↓`

### Item 1

- Date: `FEB 2025 — PRESENT`
- Place: `/ INDONESIA`
- Role: `Data Analyst`
- Company: `PT. Wisesa Consulting Indonesia (WISECON)`
- Description: `Prepare client reports in Excel and automate daily delivery by email, validate data accuracy, write SQL queries, and use pivot tables to manage reporting.`
- Tags: `Excel`, `SQL`, `Reporting`, `Data Analysis`
- Current: `true`

### Item 2

- Date: `AUG 2023 — DEC 2024`
- Place: `/ INDONESIA`
- Role: `Management Information System Analyst`
- Company: `PT. Sentra Sukses Solusindo`
- Description: `Produce daily sales achievement reports, analyze achievement figures, set monthly sales targets, and calculate income from sales achievement variables.`
- Tags: `SQL`, `Dashboards`, `Sales Analytics`

## 7. Education & certifications

**Label:** `04 — Education`
**H2:** `Mathematics first, data always.`
**Intro:**

> A mathematics foundation, plus certifications across data science, Python, R, and the web fundamentals behind analytics products.

**University:**

| Field | Value |
| --- | --- |
| School | Sriwijaya University |
| Degree | Bachelor of Science in Mathematics |
| Period | Aug 2018 — Nov 2022 |
| Location | Ogan Ilir, Indonesia |
| Highlight | GPA 3.08 / 4.00 |
| Highlight | Specialized in mathematical modeling and data structures. |
| Highlight | Undergraduate thesis: Logistic regression modeling of herbicide reductant use in coffee cultivation in Pagaralam. |

**Certifications (6):**

| Title | Issuer | Date |
| --- | --- | --- |
| Menguasai Ms Office untuk Petugas Data Entry | LKP IMDKOM Yogyakarta · Bengkayang | July 2023 |
| Belajar Langkah Fundamental Untuk Menjadi Web Programmer | Hacktiv8 Indonesia · Jakarta | June 2023 |
| Guide to Learn R with AI | DQLab | May 2023 |
| Guide to Learn Python with AI | DQLab | May 2023 |
| Introduction to Data Science with Python | DQLab | May 2023 |
| Introduction to Data Science with R | DQLab | May 2023 |

Lima sertifikasi memiliki link verifikasi; sertifikasi LKP IMDKOM tidak memiliki link publik dan ditampilkan sebagai kartu statis.

## 8. Contact

**Label:** `05 — Contact`
**Badge:** `OPEN TO DATA ROLES`
**H2:** `Let's make your data useful.`
**Intro:**

> I'm open to data analyst roles and freelance analytics work. Tell me about the dataset or decision you're stuck on — I'll reply within 24 hours.

**Email:** `siddiq.makhalli17@outlook.com` ↗
**Lokasi:** `Jakarta, Indonesia · GMT+7`
**Sosial:** `GitHub ↗` · `LinkedIn ↗` · `Resume ↗`

**Form:**

| Field | Label | Placeholder | Aturan |
| --- | --- | --- | --- |
| Name | `NAME` | `Your name` | 2–80 karakter |
| Email | `EMAIL` | `you@company.com` | format email valid |
| Message | `MESSAGE` | `Tell me about the dataset or decision you're stuck on.` | 10–2000 karakter |

**Tombol:** `Send message →`
**Catatan:** `Usually replies within 24 hours`
**Sukses:** `Message sent` / `Thanks for reaching out. I'll get back to you within 24 hours.`
**Error:** `Something went wrong. Email me directly at siddiq.makhalli17@outlook.com.`
**Rate limit:** `Too many messages — please try again in an hour.`

### 8.1 Microcopy interaksi

| Elemen | Teks / label | Catatan |
| --- | --- | --- |
| Cursor project card | `VIEW` | Pill 48 × 18, mono 7px; hanya desktop |
| Cursor link/button | — | Dot + ring; tanpa label |
| Marquee | `aria-label="Tools and technologies"` | Duplikat visual `aria-hidden` |
| Counter | `aria-label` nilai final | Mis. “4 projects shipped” |
| Theme toggle | `Switch to light theme` / `Switch to dark theme` | Dinamis sesuai tema |
| Pause marquee | — | Pause on hover/focus; tidak perlu teks terlihat |
| Case study footer | `Read case study ↗` | Halaman internal |
| Case study header | `View original ↗` | Proyek eksternal |

## 9. Metadata & alt text

| Item | Final |
| --- | --- |
| Title | `Siddiq Makhalli — Data Analyst` |
| Description | `Data Analyst & Mathematician in Jakarta building scalable ETL pipelines, clean datasets, and clear Power BI visualizations.` |
| OG title | `Siddiq Makhalli — Data Analyst` |
| OG subtitle | `Analyzing to Understand. Understanding to Impact.` |
| OG footer | `Data cleaning · ETL · Dashboards` |
| Alt about | `Siddiq Makhalli` |
| Alt crime | `Crime data cleaning dashboard with district incidents and data quality checks` |
| Alt e-commerce | `E-commerce revenue dashboard with monthly trend and geographic order density` |
| Alt cafe | `Cafe sales dashboard with top items, revenue bars, and data quality summary` |
| Alt retail | `Retail sales dashboard with revenue, discount, and payment panels` |

**JSON-LD:** Person — `Siddiq Makhalli`, jobTitle `Data Analyst`, address Jakarta, Indonesia, `sameAs` GitHub + LinkedIn, `url` portfolio lama.

## 10. Link map

| Elemen | Target |
| --- | --- |
| Logo / wordmark | `#top` |
| About | `#about` |
| Work | `#work` |
| Experience | `#experience` |
| Education | `#education` |
| Contact | `#contact` |
| Resume | `/resume.pdf` (download) |
| View all projects | `/work` |
| Project card | `/work/[slug]` |
| GitHub | `https://github.com/Makhall` |
| LinkedIn | `https://www.linkedin.com/in/makhall/` |
| Email | `mailto:siddiq.makhalli17@outlook.com` |
| Let's build together | `#contact` |

## 11. Gaya copy

- Bahasa Inggris, sentence case.
- Spesifik, tanpa kata kosong: hindari “passionate”, “ninja”, “rockstar”, “synergy”.
- Satu ide per kalimat; maksimal 22 kata.
- Gunakan angka hanya jika benar dan bisa dipertahankan.
- CTA memakai kata kerja: “View”, “Download”, “Send”, “Read”.
- Jangan menulis “I am a...” di setiap paragraf; variasi.
- Sebutkan keputusan dan dampak, bukan hanya tools.
- Konsisten: `data analyst`, `Power BI`, `scikit-learn`, `e-commerce`, `ETL`.

## 12. Checklist konten sebelum publish

- [x] Nama, inisial, domain, email final.
- [x] Availability diperbarui.
- [x] Tech marquee berisi tools nyata; tidak ada logo klien fiktif.
- [x] Bio menyebut lokasi + spesialisasi + bukti.
- [x] Semua stack relevan dengan job target.
- [x] 4 proyek punya metrik yang bisa dipertanggungjawabkan.
- [x] Perusahaan, role, tanggal, dan lokasi benar.
- [x] Link GitHub/LinkedIn aktif.
- [x] CV PDF final, nama file `resume.pdf`.
- [x] Placeholder identitas lama sudah tidak tersisa.
- [x] Tidak ada angka fiktif.
- [x] Alt text proyek diisi.
- [x] Microcopy interaksi (`VIEW`, aria-label marquee/counter/toggle) final.
- [x] Metadata dan OG image final.
- [ ] Form diuji ke inbox nyata setelah `RESEND_API_KEY` dipasang.
