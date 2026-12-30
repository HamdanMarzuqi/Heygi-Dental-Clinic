# architecture.md — Arsitektur Sistem & Batasan Teknis: Heygi Dental

Dokumen ini menetapkan stack teknis, struktur folder, batas dependensi, strategi performa, SEO lokal Jawa Barat, serta perilaku integrasi eksternal.

---

## 1. Stack Teknis Terpilih (Opsi A)

- **Framework:** Next.js (App Router) dengan **`output: 'export'`** (Static Site Generation / SSG murni).
  - *Alasan:* HTML seluruh section dan 5 alamat cabang langsung ter-render statis saat build sehingga optimal untuk crawling dan SEO pencarian Google Jawa Barat tanpa memerlukan server backend/database.
- **Bahasa:** TypeScript (`strict: true`).
- **Styling:** Tailwind CSS v4.
- **Font Loading:** `next/font/google` (`Bricolage Grotesque`, `Plus Jakarta Sans`, `JetBrains Mono`).
- **Ikon:** `lucide-react` (impor per ikon saja, bukan seluruh set).
- **Animasi Terkendali:** `framer-motion` (dibungkus `<MotionConfig reducedMotion="user">`; lihat batas pemakaian di [`design.md`](./design.md)).

### *Gotcha* Wajib yang Harus Dipatuhi
1. **Tailwind v4 `@theme`:** Tailwind v4 tidak otomatis menghasilkan utility class dari `:root` saja. Seluruh token `oklch()` dan `--font-*` dari [`design.md`](./design.md) wajib didefinisikan di `:root` dan dipetakan di blok `@theme inline` di dalam `src/app/globals.css`.
2. **Next.js `output: 'export'` + Gambar:** Optimizer gambar server-side bawaan Next.js tidak aktif pada mode static export. Wajib mengatur `images: { unoptimized: true }` di `next.config.ts` dan memastikan file gambar di `public/images/` sudah dikompresi manual ke `.webp`/`.avif` sesuai dimensi maksimum slot (`<= 2×` ukuran CSS desktop).
3. **Konfigurasi `next.config.ts`:** Perubahan pada `next.config.ts` membutuhkan restart penuh dev server (tidak ikut *hot-reload*).
4. **`framer-motion` & CSP Statis:** Bila header `Content-Security-Policy` diterapkan di hosting statis dan console menampilkan `EvalError`, periksa apakah versi `framer-motion` memerlukan `'unsafe-eval'` atau ubah ke konfigurasi motion tanpa eval (`MotionConfig` / CSS fallback). Jangan pernah meninggalkan section terjebak pada `opacity: 0`.

---

## 2. Pohon Direktori & Kepemilikan Tanggung Jawab

```text
heygi_dental_landingpage/
├── AGENTS.md
├── architecture.md
├── design.md
├── prd.md
├── rules.md
├── schema.md
├── next.config.ts
├── tsconfig.json
├── package.json
├── public/
│   ├── images/
│   │   ├── brand/             # Logo resmi (sementara 180px PNG, ganti ke SVG/PNG transparan)
│   │   ├── hero/              # Foto utama Hero (LCP)
│   │   ├── gallery-clinic/    # Foto suasana ruangan & ramah anak (Strip #1)
│   │   ├── gallery-care/      # Foto aktivitas perawatan (Strip #2)
│   │   ├── facilities/        # Foto unggulan ruang tindakan
│   │   ├── doctors/           # Foto drg. Fina & tim Heygi Squad
│   │   └── testimonials/      # Foto latar banner testimoni
│   └── og/                    # og-image.jpg (1200x630) untuk metadata sosial
└── src/
    ├── app/
    │   ├── layout.tsx         # Metadata global, font, <html lang="id">, MotionProvider
    │   ├── globals.css        # :root + @theme inline token tosca + gradasi & utilitas kurva
    │   ├── page.tsx           # Komposisi seluruh section landing page + JSON-LD
    │   ├── robots.ts          # export const dynamic = 'force-static'
    │   └── sitemap.ts         # export const dynamic = 'force-static' (tanpa #fragment)
    ├── types/
    │   └── clinic.ts          # Definisi tipe & union enum dari schema.md
    ├── data/
    │   └── heygiData.ts       # Single Source of Truth seluruh konten faktual
    ├── lib/
    │   ├── links.ts           # Helper buildWhatsAppUrl() & buildGoogleMapsUrl()
    │   ├── seo.ts             # Generator JSON-LD Dentist / MedicalClinic 5 cabang
    │   └── analytics.ts       # Slot helper trackEvent() (no-op aman sebelum GA4 diisi)
    └── components/
        ├── layout/
        │   ├── Header.tsx     # Sticky header + mobile menu drawer
        │   ├── Footer.tsx     # Footer + social strip + safe padding bawah
        │   ├── MotionProvider.tsx # Wrapper 'use client' <MotionConfig reducedMotion="user">
        │   └── WhatsAppFab.tsx# FAB WhatsApp bersyarat scrollY > innerHeight
        ├── sections/
        │   ├── HeroSection.tsx
        │   ├── ValuesTimelineSection.tsx
        │   ├── ClinicGallerySection.tsx
        │   ├── FacilitiesSection.tsx
        │   ├── CareGallerySection.tsx
        │   ├── ServicesSection.tsx
        │   ├── DoctorsSection.tsx
        │   ├── TestimonialsSection.tsx
        │   ├── LocationsSection.tsx
        │   └── FaqSection.tsx
        └── ui/
            ├── DentalOrnaments.tsx  # SVG tooth line-art, smile-arc wave, cross & sparkle
            ├── GalleryStrip.tsx     # Client component scroll-snap + arrow/dot controls
            ├── Reveal.tsx           # Wrapper motion.div viewport={{ once: true, amount: "some" }}
            └── SectionHeading.tsx   # Helper semantik h2 konsisten + eyebrow mono
```

**Batas Tanggung Jawab:**
- Komponen di `src/components/sections/` **tidak boleh** menyimpan teks alamat, jam buka, daftar layanan, atau tautan eksternal secara *hardcoded*. Semua wajib dibaca dari `src/data/heygiData.ts`.
- Logika pembentukan URL WhatsApp dan Google Maps hanya berada di `src/lib/links.ts`.
- Utilitas SEO/JSON-LD hanya berada di `src/lib/seo.ts`.

---

## 3. Aliran Render & Batas Server vs Client Component

```text
[src/data/heygiData.ts]  +  [src/lib/seo.ts]
           │
           ▼
   [src/app/page.tsx] (Server Component -> SSG Static HTML saat build)
     ├── Server Sections (HTML langsung untuk crawler Google):
     │     Hero, ValuesTimeline, Facilities, Services, Doctors, Testimonials*, Faq
     ├── Client Islands ('use client', minimal JS):
     │     ├── Header (state buka/tutup drawer mobile & highlight section aktif)
     │     ├── GalleryStrip (kontrol tombol panah & dot pada CSS scroll-snap)
     │     ├── LocationsSection (tab switcher cabang aktif; seluruh 5 alamat tetap di DOM!)
     │     └── WhatsAppFab (menampilkan tombol setelah scrollY > window.innerHeight)
     └── <script type="application/ld+json"> (Dentist / MedicalClinic multi-cabang)
```

> **Catatan SEO Penting pada `LocationsSection`:** Walaupun pengguna melihat tab cabang aktif secara interaktif, **seluruh 5 nama cabang, alamat lengkap, dan jam `09.00–21.00 WIB`** harus tetap dirender ke DOM HTML statis (misalnya daftar ringkas kartu 5 cabang atau panel yang tidak dihapus dari HTML) agar mesin pencari Google mengindeks seluruh 5 wilayah Jawa Barat.

---

## 4. Allowlist & Denylist Dependensi

- **Diizinkan:** `next`, `react`, `react-dom`, `typescript`, `tailwindcss`, `@tailwindcss/postcss`, `lucide-react`, `framer-motion`, `eslint`, `eslint-config-next`.
- **Dilarang tanpa persetujuan eksplisit:**
  - `swiper`, `embla-carousel`, `slick` (diganti CSS `scroll-snap-type: x mandatory`).
  - `gsap` / `lottie` / library 3D berat (cukup `framer-motion` terkendali + SVG ringan).
  - `axios` (tidak ada panggilan API runtime).
  - Global state manager (`redux`, `zustand`, dsb.) — state halaman hanya UI lokal kecil.
  - Library UI berat (`@mui/*`, `antd`, dll.).

---

## 5. Strategi Aset Gambar & Performa

- **Zero-JS Shimmer:** Gunakan layer *shimmer* tosca lembut di belakang gambar (`z-0`), gambar di atas (`z-10`, selalu `opacity-100`), dan caption/overlay (bila ada) pada `z-20`. Hindari pola `opacity-0` yang menunggu event `onLoad` React agar tidak terjadi *race condition*.
- **Dimensi & Anti-CLS:** Setiap container gambar memiliki kelas rasio eksplisit (`aspect-[4/3]`, `aspect-[4/5]`, atau `aspect-[16/10]`) serta atribut `width` dan `height` pada `<img>`.
- **Loading Priority:** Hanya gambar Hero LCP yang menggunakan `loading="eager"` / `fetchPriority="high"`. Gambar lain menggunakan `loading="lazy"` dan `decoding="async"`.
- **Kebijakan Foto Placeholder:** File foto sementara dari sumber bebas lisensi disimpan atau dirujuk dengan tanda `isPlaceholder: true` di `heygiData.ts` agar mudah diaudit dan diganti 100% dengan foto asli sebelum rilis.
- **Anggaran Berat:** Usahakan setiap gambar galeri `< 120 KB` (`.webp`), gambar Hero `< 200 KB`, sehingga *first load* tetap ringan pada koneksi seluler wilayah Jawa Barat.

---

## 6. Arsitektur SEO Lokal Jawa Barat

1. **Metadata Global (`src/app/layout.tsx`):**
   - `<html lang="id">` (bukan `en`).
   - `<title>`: `Heygi Dental | Klinik Gigi Keluarga di Jawa Barat`.
   - `<meta name="description">`: deskripsi unik tanpa duplikasi kata, menyebut 5 lokasi (Haurgeulis, Arjawinangun, Jatiwangi, Karangampel, Subang) dan tagline *Nyaman • Profesional • Terjangkau*.
   - `metadataBase` membaca `process.env.NEXT_PUBLIC_SITE_URL` dengan *fallback* aman saat dev lokal.
   - `openGraph` mengarah ke file nyata `/og/og-image.jpg` (pastikan file ada di `public/og/`).
2. **`robots.ts` & `sitemap.ts` (static export):**
   - Wajib menyertakan `export const dynamic = 'force-static';`.
   - `sitemap.xml` **hanya** berisi URL kanonik halaman nyata (misalnya `/`), **dilarang** memasukkan URL fragment seperti `/#layanan` atau `/#lokasi` karena diabaikan Google.
3. **JSON-LD Terstruktur (`src/lib/seo.ts`):**
   - Menggunakan `@graph` berisi `Organization` (`Heygi Dental`, founder `drg. Alfina Subiantoro, MARS`, `foundingDate: "2021"`, `sameAs` IG & TikTok resmi) dan 5 node `Dentist` / `MedicalClinic` terhubung via `parentOrganization`, masing-masing dengan `address` (`PostalAddress`), `openingHoursSpecification` (`Monday`–`Sunday`, `09:00`–`21:00`).
   - **Larangan keras:** Jangan menyertakan `aggregateRating`, `review`, atau `telephone` fiktif selama data Google asli belum terverifikasi.
   - Verifikasi `domain` produksi asli milik Heygi Dental sebelum *go-live* agar `canonical`/`og:url`/`sitemap.xml` tidak mengarah ke domain pihak ketiga.

---

## 7. Integrasi Eksternal & Fallback

1. **WhatsApp Mindoc (`src/lib/links.ts`):**
   - Format URL resmi: `https://wa.me/<628...>?text=<encodedMessage>`.
   - Pesan awal terformat Bahasa Indonesia menyebut cabang/layanan yang dipilih pasien.
   - Jika `whatsappNumber` masih `null` (`TBD`), helper mengembalikan `null` dan komponen UI menampilkan fallback aman (tautan menuju `#lokasi` atau indikator `"Nomor WhatsApp segera diperbarui"`), **bukan** tautan mati atau nomor acak.
2. **Google Maps Embed & Tombol Arah:**
   - **Dilarang menambahkan atribut `sandbox`** pada `<iframe>` Google Maps karena memblokir popup dan navigasi klik pengguna.
   - Tombol `"Buka di Google Maps"` wajib memakai URL `https://www.google.com/maps/search/?api=1&query=<lat,lng atau alamat lengkap>` atau `place_id` (bukan `/maps/embed?pb=...`).
   - Saat `embedUrl` masih `null`, tampilkan kartu peta informatif berisi alamat lengkap + tombol `"Cari di Google Maps"` berbasis alamat resmi.
3. **Deployment, Security Headers & Analytics Ringan:**
   - Cocok untuk deployment statis (Vercel, Cloudflare Pages, atau Netlify) dengan output folder `out/`.
   - **Security Headers Hosting Statis:** Karena Next.js `output: 'export'` tidak menjalankan middleware server, atur header keamanan (`X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`, dan `Content-Security-Policy` yang kompatibel dengan `framer-motion` & iframe Google Maps) pada file hosting (`vercel.json` atau `public/_headers`).
   - **Slot Pelacakan Konversi (`src/lib/analytics.ts`):** Sediakan fungsi `trackEvent(name, payload)` (*no-op* aman bila `NEXT_PUBLIC_GA_ID` kosong) pada interaksi bernilai bisnis: `click_whatsapp_mindoc` (membawa `branchId`/`serviceId`), `click_google_maps` (`branchId`), dan `select_branch_tab` (`branchId`).
   - **Environment Variables Opsional:** `NEXT_PUBLIC_SITE_URL` (domain produksi resmi) dan `NEXT_PUBLIC_GA_ID` (bila GA4 diaktifkan pasca-rilis). Tidak ada API key rahasia pada Fase 1.

---

## 8. Ekspansi Fase 2 (Siap Berkembang, Tidak Dibangun Sekarang)

Struktur data `heygiData.ts` (`slug` unik per cabang dan per kategori layanan) sudah dirancang agar kelak mudah diperluas menjadi rute statis SSG:
- `src/app/lokasi/[slug]/page.tsx` (5 halaman SEO lokal khusus per kota).
- `src/app/layanan/[slug]/page.tsx` (6 halaman SEO khusus per kategori perawatan).
- `sitemap.ts` otomatis mencakup seluruh rute dinamis tersebut via `generateStaticParams()`.
