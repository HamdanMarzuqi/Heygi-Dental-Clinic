# rules.md — Disiplin Kerja, Guardrails & Definition of Done

Dokumen ini mengikat cara AI maupun developer mengeksekusi proyek Heygi Dental. Fokus utamanya adalah menjaga kejujuran data, mencegah *AI slop*, menghindari *over-engineering*, dan memastikan hasil terverifikasi sebelum dinyatakan selesai.

## 1. Aturan Baca & Hierarki

- Wajib membaca seluruh spesifikasi mengikuti urutan di [`AGENTS.md`](./AGENTS.md) sebelum mengubah kode.
- Jangan menduplikasi nilai token warna, tipe data, atau daftar cabang di luar file pemiliknya (`design.md`, `schema.md`, `prd.md`). Rujuk file pemiliknya.

## 2. Mode Kerja: Audit vs Eksekusi

- **Permintaan audit / review** ("cek dulu", "audit", "jelaskan", "apakah sudah bagus"): bersifat **read-only**. Laporkan temuan terstruktur beserta bagian yang sudah baik, dan **jangan mengubah file apa pun** sebelum ada persetujuan eksekusi eksplisit.
- **Permintaan implementasi**: kerjakan sesuai ruang lingkup yang disetujui. Jangan mengubah file atau copy di luar cakupan tanpa pemberitahuan.

## 3. Alur Eksekusi *Vertical Slice*

Dilarang membangun seluruh halaman, seluruh data, dan seluruh animasi dalam satu lompatan kode monolitik. Terapkan urutan bertahap:

1. Setup fondasi Next.js (`output: 'export'`), Tailwind CSS v4 (`@theme` di `globals.css`), font, dan token hijau tosca dari `design.md`.
2. Buat tipe dan data tunggal di `src/types/clinic.ts` serta `src/data/heygiData.ts` mengikuti `schema.md`.
3. Bangun layout inti (`Header` sticky + `Footer` + slot aman `WhatsAppFab`) lalu `Hero`.
4. Bangun section secara berurutan (Keunggulan & Perjalanan → Galeri #1 & Fasilitas → Galeri #2 & Layanan → Tim Dokter → Testimoni → Lokasi 5 Cabang → FAQ).
5. Terapkan metadata SEO, JSON-LD tanpa data fiktif, `robots.ts`, `sitemap.ts`, dan optimasi gambar.
6. Jalankan audit responsif (`320/375/414/768px`), aksesibilitas, dan build akhir.

## 4. Protokol Kejujuran Data Klien (Aturan Keras)

- **Dilarang mengarang** nomor telepon/WhatsApp, tautan Google Maps, koordinat, daftar dokter tambahan, nama staf, harga layanan, promo, testimoni pasien, jumlah review, atau persentase bisnis.
- **Dilarang menyalin data situs rujukan** (`senyumdentalcare.com`), termasuk nilai rating `5.0`, angka `537 Ulasan`, teks ulasan, teks `S-E-N-Y-U-M`, atau nomor kontak mereka.
- **Nilai belum tersedia (`TBD`):** Tampilkan status yang jujur dan bersih atau sembunyikan elemen terkait (lihat aturan *nullability* di `schema.md`). Jangan menggunakan string palsu seperti `"Rp 0"`, `"0812-xxxx-xxxx"` yang diklaim aktif, atau `"4.9/5 (500+ review)"`.
- **Kebijakan Foto Sementara:** Selama foto asli klinik belum tersedia, gunakan foto sementara **bebas lisensi** (misalnya Unsplash/Pexels) yang ditandai eksplisit `isPlaceholder: true` di `schema.md` — **bukan** mengambil acak gambar berhak cipta dari Google Images untuk produksi. Jangan menyajikan foto stok sebagai foto ruang/dokter asli Heygi Dental, dan tampilkan daftar foto yang wajib diganti sebelum *go-live*.

## 5. Guardrails Anti-*AI Slop* & Kode Minimalis (YAGNI)

- Patuhi seluruh larangan visual di [`design.md`](./design.md) (mayoritas hijau tosca tanpa latar putih polos, tanpa gradien ungu/pink-neon, tanpa `background-clip: text`, tanpa *italic* di heading, tanpa kartu 3 kolom seragam berisi teks panjang, tanpa *fake browser chrome*, tanpa *card-in-card*).
- Utamakan HTML native dan CSS murni sebelum menambah dependensi npm:
  - FAQ accordion → `<details>` & `<summary>`.
  - Galeri geser horizontal → CSS `scroll-snap-type: x mandatory` (tanpa Swiper/Embla).
  - Modal (jika dibutuhkan) → `<dialog>`.
- **`framer-motion` diizinkan secara terkendali** (lihat [`design.md`](./design.md) bagian 6): wajib membungkus aplikasi dengan `<MotionConfig reducedMotion="user">`, dilarang menahan elemen Hero pada `opacity: 0`, dan setiap animasi `whileInView` wajib memakai `viewport={{ once: true, amount: "some" }}`.
- Dilarang meninggalkan file boilerplate mati (`App.css`, aset template bawaan Next.js yang tidak terpakai), `console.log` sisa debugging, atau komentar *dead code*.

## 6. Protokol Verifikasi (*Definition of Done*)

Pekerjaan **tidak boleh** dinyatakan selesai sebelum seluruh pemeriksaan berikut lolos dan hasilnya dilaporkan:

1. **Build & Lint:** `npm run lint` dan `npm run build` keluar dengan kode `0` (tanpa error TypeScript atau ekspor statis).
2. **Pemeriksaan DOM Nyata:** Verifikasi nilai `getComputedStyle()` pada elemen kunci (`backgroundColor`, `fontFamily`, `color`, `overflowX`) — jangan hanya mengandalkan kesan screenshot.
3. **Pemeriksaan Gambar:** Pastikan seluruh elemen `<img>` memiliki `alt` deskriptif Bahasa Indonesia, `width`/`height` atau `aspect-*` eksplisit, dan status `complete && naturalWidth > 0`.
4. **Pemeriksaan Mobile:** Verifikasi `document.documentElement.scrollWidth <= window.innerWidth` pada `320px`, `375px`, `414px`, dan `768px`, tidak ada tombol/navigasi patah menjadi dua baris yang merusak tinggi bar, dan FAB WhatsApp tidak menutupi CTA utama atau teks footer.
5. **Pemeriksaan Semantik & A11y:** Hanya satu `<h1>` per halaman, urutan heading berjenjang (`h1` → `h2` → `h3`), label form memiliki `htmlFor`/`id`, seluruh elemen interaktif dapat diakses via keyboard dengan *focus ring* terlihat, dan seluruh tautan eksternal memakai `rel="noopener noreferrer"`.
6. **Cek Konsistensi Data:** Pastikan seluruh jam cabang tampil `09.00–21.00 WIB` setiap hari dan tidak ada teks promo pada Fase 1.
7. **Cek Animasi & Anti-Invisible:** Pastikan seluruh section di bawah lipatan layar benar-benar mencapai `opacity: 1` saat di-scroll pada desktop maupun mobile `375×667`, dan tidak ada `EvalError` / error CSP di console.

## 7. Batas Percobaan Ulang (*Stop Condition*)

- Jika suatu pendekatan perbaikan atau otomatisasi gagal **2 kali berturut-turut**, hentikan percobaan ulang yang sama, laporkan penyebab teknis dan batasannya secara jujur, lalu beralih ke strategi alternatif.

## 8. Disiplin Git & Kebersihan Repositori

- File/folder yang **dilarang** di-commit: `.env`, `.env.local`, `node_modules/`, `.next/`, `out/`, file presentasi klien (`.pptx`/`.docx`), screenshot audit sementara, atau folder clone referensi.
- Gunakan `git add <path-eksplisit>` — dilarang memakai `git add -A`.
- Untuk memastikan repositori lokal sinkron dengan GitHub, jalankan 4 pemeriksaan:
  1. `git rev-parse --short HEAD`
  2. `git ls-remote origin -h refs/heads/main`
  3. `git diff HEAD origin/main --stat`
  4. `git status --short`
