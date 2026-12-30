<!-- Pre-emit critique target: P5 H5 E5 S5 R4 V4 -->

# design.md — Kontrak Visual & UI/UX: Heygi Dental

Dokumen ini menjadi sumber kebenaran tunggal untuk arah visual, token warna, tipografi, ornamen, urutan *section*, peletakan foto, responsivitas, dan larangan *AI slop* Heygi Dental.

---

## 1. Adaptasi Rujukan (`senyumdentalcare.com`)

Berdasarkan inspeksi *live* `https://senyumdentalcare.com/` (desktop `1265–1280px` & mobile `375×812`), berikut batas apa yang diadaptasi dan apa yang **wajib diperbaiki** pada Heygi Dental:

### Pola Rujukan yang Dipertahankan
1. **7 menu navigasi** yang sama (`Home`, `Lokasi`, `Dokter`, `Layanan`, `Fasilitas`, `FAQ`, `Testimoni`).
2. **Irama *band* bergantian** (tosca sangat lembut ↔ tosca pastel segar ↔ aksen tosca gelap pada area kontras) agar pengunjung terus terdorong melakukan *scroll*.
3. **Split 50/50 foto-teks** pada Hero dan bagian Tim Dokter, serta **split asimetris teks-foto** pada bagian Fasilitas/Keunggulan.
4. **Dua strip galeri foto horizontal** (suasana ruang klinik & aktivitas perawatan) untuk memberi bukti visual yang kuat.
5. **Banner penuh berlapis foto & scrim gelap lembut** untuk bagian Testimoni/Ulasan pasien.
6. **Blok reservasi WhatsApp langsung** dengan identitas admin ramah (`Mindoc`) untuk tiap wilayah/cabang.

### Kelemahan Rujukan yang Wajib Dihindari / Diperbaiki
| Kelemahan di `senyumdentalcare.com` | Perbaikan di Heygi Dental |
|---|---|
| Header `238px` non-sticky tanpa tombol CTA | Header **sticky `72px` desktop / `64px` mobile** dengan 7 link + 1 tombol CTA `Reservasi` |
| Latar putih polos `#FFFFFF` datar tanpa sentuhan ornamen | Spektrum **hijau tosca bertingkat** (tidak putih polos) + gradasi radial sangat halus + ornamen *dental care* tipis |
| Tombol pill raksasa selebar `725px` | Tombol *content-hugging* ringkas (`min-h-[44px]`, padding proporsional) |
| 6 kartu nilai 3×2 berisi paragraf panjang tanpa ikon/hierarki | Poin keunggulan ringkas (1–2 baris) dengan nomor indeks monospace atau ikon garis halus dan tata letak asimetris/bento ringan |
| Strip galeri menampilkan *raw OS scrollbar* & rasio foto acak | Rasio foto terkunci (`aspect-[4/3]` / `aspect-[4/5]`), `scroll-snap` native dengan scrollbar tersembunyi + kontrol panah/dot rapi |
| Layanan, daftar lengkap cabang, dan FAQ tersembunyi di luar homepage | Seluruh 6 kategori layanan, 5 cabang, dan FAQ tampil langsung di landing page |
| Heading rusak (`<h4>` dipakai sebagai judul section) & teks terpotong | Hierarki semantik ketat (`h1` → `h2` → `h3`), tanpa pemotongan kalimat |
| Ulasan Google ter-terjemahkan otomatis ke Inggris | Hanya ulasan Bahasa Indonesia asli (atau *honest empty state* saat masih `TBD`) |
| Bubble chat mengambang menutupi teks footer & popup cookie mengganggu | Padding bawah footer aman (`pb-24`), FAB WhatsApp muncul setelah melewati Hero (`scrollY > innerHeight`), tanpa popup cookie palsu |

---

## 2. Sistem Warna Hijau Tosca 4 Lapis (`oklch()` — Selaras Logo Resmi)

Palet ini **diperdalam satu tingkat** sehingga web terasa jelas **mayoritas hijau tosca**, bukan putih polos maupun pastel pucat. Seluruh warna diturunkan dari sampling warna asli logo resmi Heygi Dental (gradasi biru-teal gelap `#205060` → teal medium `#208080` → hijau tosca segar `#20A090`/`#20A0A0`). Tidak boleh ada `#FFFFFF` atau `#000000` murni.

| Token CSS | Hex Setara | `oklch()` | Peran Pemakaian |
|---|---|---|---|
| `--color-surface-soft` | `#E2F3EF` | `oklch(95.0% 0.019 180.3)` | Permukaan kartu tipis, kontainer logo sementara, dan teks terang di atas panel gelap |
| `--color-paper` | `#CBE9E3` | `oklch(91.1% 0.033 182.2)` | Latar dasar utama halaman (jelas hijau tosca lembut, bukan putih) |
| `--color-paper-band` | `#A8DCD3` | `oklch(85.6% 0.055 183.2)` | Band selang-seling hijau tosca segar (Hero kanan, Fasilitas, Dokter kanan, FAQ) |
| `--color-paper-deep-tint` | `#8ED1C7` | `oklch(81.3% 0.069 184.3)` | Band aksen tosca kuat (Social strip, highlight badge, tab aktif halus) |
| `--color-tosca-rich` | `#1F8A82` | `oklch(57.4% 0.092 187.3)` | **Hanya** aksen dekoratif, border aktif, garis *accent*, atau ikon besar (**bukan** latar teks terang kecil) |
| `--color-rule` | `#62A89E` | `oklch(68.2% 0.073 184.0)` | Garis batas tipis (*hairline border* `1px`), divider, pola ornamen garis |
| `--color-neutral` | `#2E575A` | `oklch(42.8% 0.046 201.7)` | Ikon dekoratif halus, label sekunder kecil |
| `--color-muted` | `#1F4649` | `oklch(36.7% 0.044 202.1)` | Teks sekunder, caption, deskripsi pendukung |
| `--color-ink` | `#102C36` | `oklch(27.6% 0.038 224.3)` | Teks utama, heading `h1`–`h3` (selaras biru-teal wordmark logo) |
| `--color-accent` | `#0E6B6B` | `oklch(48.0% 0.078 194.9)` | CTA primer, tautan aktif, penekanan kata kunci (1 aksen utama) |
| `--color-accent-hover` | `#0A5054` | `oklch(39.4% 0.063 201.0)` | State hover CTA primer & teks aksen di atas `--color-paper-band` |
| `--color-accent-deep` | `#153C46` | `oklch(33.3% 0.047 217.5)` | Scrim banner Testimoni, footer bawah, band kontras tinggi |
| `--color-accent-soft-text` | `#CBE9E3` | `oklch(91.1% 0.033 182.2)` | Teks sekunder di atas `--color-accent-deep` |
| `--color-wa-fill` | `#106652` | `oklch(45.7% 0.083 172.2)` | Tombol khusus WhatsApp Mindoc (serasi dengan hijau tosca) |

### Verifikasi Rasio Kontras WCAG (Terkalkulasi dengan Node)

| Pasangan Warna | Rasio | Status |
|---|---|---|
| `--color-ink` di atas `--color-surface-soft` | `12.75:1` | Lolos AAA |
| `--color-muted` di atas `--color-surface-soft` | `9.01:1` | Lolos AAA |
| `--color-ink` di atas `--color-paper` | `11.36:1` | Lolos AAA |
| `--color-muted` di atas `--color-paper` | `8.03:1` | Lolos AAA |
| `--color-ink` di atas `--color-paper-band` | `9.64:1` | Lolos AAA |
| `--color-muted` di atas `--color-paper-band` | `6.82:1` | Lolos AA (AAA teks besar) |
| `--color-ink` di atas `--color-paper-deep-tint` | `8.43:1` | Lolos AAA |
| `--color-accent` di atas `--color-surface-soft` | `5.49:1` | Lolos AA |
| `--color-accent` di atas `--color-paper` | `4.89:1` | Lolos AA |
| `--color-accent-hover` di atas `--color-paper-band` | `6.05:1` | Lolos AA |
| `--color-surface-soft` di atas `--color-accent` | `5.49:1` | Lolos AA |
| `--color-surface-soft` di atas `--color-accent-hover` | `8.00:1` | Lolos AAA |
| `--color-surface-soft` di atas `--color-accent-deep` | `10.36:1` | Lolos AAA |
| `--color-accent-soft-text` di atas `--color-accent-deep` | `9.23:1` | Lolos AAA |
| `--color-surface-soft` di atas `--color-wa-fill` | `6.01:1` | Lolos AA |
| `--color-surface-soft` di atas `--color-tosca-rich` | `3.65:1` | **Gagal AA teks biasa** (hanya untuk aksen/dekorasi/border/ikon) |

### Kebijakan Gradasi (Minimal & Terkendali)
- **Diperbolehkan:** Gradasi lembut satu keluarga warna hijau tosca (3–4 stop) untuk memberi kedalaman atmosfer pada Hero, band Fasilitas, dan banner Testimoni:
  ```css
  .bg-tosca-wash {
    background:
      radial-gradient(
        ellipse 82% 72% at 75% 24%,
        oklch(89.5% 0.048 181.5) 0%,
        oklch(85.6% 0.055 183.2) 48%,
        oklch(81.3% 0.069 184.3) 100%
      );
  }
  .bg-tosca-paper-glow {
    background:
      radial-gradient(
        ellipse 60% 45% at 12% 18%,
        oklch(87.0% 0.050 182.8 / 0.55) 0%,
        transparent 70%
      ),
      var(--color-paper);
  }
  .bg-tosca-deep-gradient {
    background:
      linear-gradient(
        135deg,
        oklch(31.0% 0.046 218.0) 0%,
        oklch(35.5% 0.056 202.0) 55%,
        oklch(39.0% 0.068 192.0) 100%
      );
  }
  ```
- **Dilarang:** Gradien dua warna mencolok pada tombol CTA, gradien ungu/biru/pink-fuchsia, dan `background-clip: text` pada heading.

---

## 3. Ornamen Khas Dental Care (Terstruktur per Section)

Seluruh ornamen bertanda `aria-hidden="true"` dan `pointer-events-none`, tidak pernah menutupi teks maupun menurunkan kontras:

| Section | Jenis Ornamen | Spesifikasi Teknis |
|---|---|---|
| **Hero (panel kanan)** | *Tooth contour line-art* halus + 2–3 *sparkle* klinis | SVG tipis `stroke="var(--color-accent)"` dengan `stroke-opacity="0.12"`, sudut kanan-bawah; *sparkle* 4-sisi `24–32px` dua nada (`--color-tosca-rich` opasitas `0.45` dan `--color-surface-soft` opasitas `0.7`). |
| **Keunggulan & Perjalanan** | Pola titik mikro (*dot grid*) di tepi kiri/kanan | `radial-gradient` titik `1.5px` jarak `24px`, warna `--color-rule`, opasitas `0.28`, terpotong halus dengan CSS `mask-image`. |
| **Transisi Band Utama** | Pembatas *smile-arc wave* | Maksimal 3 transisi SVG tipis (`h-7 sm:h-11`, `preserveAspectRatio="none"`), melengkung lembut seperti siluet senyum pada logo Heygi Dental. |
| **Fasilitas** | Aksen *medical cross* tipis + *sparkle* sudut foto | 1 ikon silang medis garis tipis (`28–36px`, `stroke-opacity="0.22"`) + 2 *sparkle* di luar bingkai foto utama. |
| **Layanan** | Garis aksen *hairline* & nomor indeks mono | Indeks `01`–`06` (`JetBrains Mono`, `--color-accent`) dengan garis pembatas horizontal tipis `--color-rule/70`. |
| **Tim Dokter** | *Tooth-smile arc* watermark sudut kiri bawah | `stroke-opacity="0.10"`, warna `--color-accent-deep`, ukuran tidak memenuhi >30% area panel. |
| **Footer atas** | Pola *curve layer* halus selaras logo | 2 lapis kurva lembut `--color-paper-deep-tint` → `--color-accent-deep` di bagian atas copyright bar. |

- **Dilarang:** *Glow blob* raksasa `blur-3xl` yang mencolok, ilustrasi kartun 3D generik, atau dekorasi berukuran `< 24px` yang hilang di layar.

---

## 3.1 Panduan Aset Brand (Logo, Favicon, OG Image)

- **Logo Resmi Tersedia:** Berkas unggahan awal berukuran **`180×180 px`** berlatar belakang putih (menampilkan 3 figur keluarga membentuk siluet gigi + senyum dengan gradasi biru-teal → teal → tosca, teks `HEYGI DENTAL / Dokter Gigi Pilihan Keluarga / EST. 2021`).
  - **Aturan Penggunaan Sementara:** Karena berlatar putih dan resolusi kecil, **jangan** ditempel langsung tanpa bingkai di atas latar hijau tosca (akan tampak kotak putih kasar). Letakkan simbol/logo di dalam pill/kotak lembut `bg-[var(--color-surface-soft)]` ber-radius `rounded-xl`, atau pasangkan ikon logo yang sudah disiapkan dengan teks *wordmark* HTML (`Bricolage Grotesque`) di header desktop agar tetap tajam pada layar retina.
  - **Kebutuhan Sebelum Rilis:** Wajib mengganti dengan file master **SVG / PNG transparan resolusi tinggi** (minimal lebar `600px`) dari klien.
- **Favicon & App Icon:** `favicon.ico` / `icon.png` (`32×32`, `180×180` apple-touch-icon) berbasis simbol gigi keluarga Heygi Dental.
- **OG Image (`/og/og-image.jpg`):** Dimensi wajib **`1200×630 px`**, latar `.bg-tosca-deep-gradient`, logo Heygi Dental + tagline *Nyaman • Profesional • Terjangkau* + daftar 5 kota Jawa Barat.

---

## 4. Sistem Tipografi (Aturan 2+1)

Maksimal 3 keluarga font melalui `next/font/google`:

- `--font-display`: **`Bricolage Grotesque`** (weight `500`, `600`, `700`) — ramah keluarga, modern, berkarakter jelas, bukan Inter/Poppins/Roboto.
- `--font-body`: **`Plus Jakarta Sans`** (weight `400`, `500`, `600`) — sangat terbaca di layar Indonesia, seimbang dan netral-hangat.
- `--font-outlier`: **`JetBrains Mono`** (weight `400`, `500`) — hanya untuk indeks nomor cabang (`01`–`05`), label tahun (`2021`, `2026`), dan jam operasional (`09.00–21.00 WIB`).

### Skala & Aturan Tipografi
- `h1` (Hero): `clamp(2rem, 4vw, 3.25rem)`, `line-height: 1.1`, `letter-spacing: -0.02em`, weight `700`, selalu roman (`font-style: normal`).
- `h2` (Judul section): `clamp(1.625rem, 2.8vw, 2.375rem)`, `line-height: 1.18`, `letter-spacing: -0.015em`, weight `600`, selalu roman.
- `h3` (Sub-judul kartu/item): `1.125rem–1.375rem`, `line-height: 1.3`, weight `600`.
- Body: `1rem` (`16px`), `line-height: 1.6`, maksimal lebar baris `max-width: 65ch`.
- Input/filter form (jika ada): minimal `16px` agar iOS Safari tidak melakukan auto-zoom.
- Dilarang menggunakan *italic* di dalam heading (`h1`–`h4`). Beri penekanan kata cukup dengan warna `--color-accent` solid atau ketebalan font.

### Radius & Elevation
Berbeda dari `senyumdentalcare.com` yang kaku (`0px` semua elemen), Heygi Dental memakai sistem lembut yang konsisten:
- Foto utama & kartu konten: `rounded-2xl` (`16px`) atau `rounded-xl` (`12px`) — **hindari *card-in-card***.
- Split banner *full-bleed*: foto menempel tepi luar atau menggunakan bingkai bersih `rounded-2xl` di dalam kontainer dengan *padding* terukur.
- Tombol & badge kecil: `rounded-full` (pill) atau `rounded-xl` (`12px`) dengan ukuran *content-hugging*.
- Elevation: mengutamakan *surface contrast* + `border border-[var(--color-rule)]/70` tipis, bukan *drop shadow* tebal.

---

## 5. *Macrostructure* & Peletakan Foto (Top → Bottom)

Semua section memiliki `scroll-margin-top` sesuai tinggi header sticky (`scroll-mt-20`).

| Urutan & ID | Background | Pola Layout & Peletakan Foto | Interaksi Utama |
|---|---|---|---|
| **Header** | `--color-paper`/95 + border bawah tipis + `backdrop-blur-sm` | Sticky `72px` desktop (`64px` mobile). Kiri: Logo Heygi Dental; Tengah: 7 menu (`Home`, `Lokasi`, `Dokter`, `Layanan`, `Fasilitas`, `FAQ`, `Testimoni`); Kanan: 1 tombol pill ringkas `Reservasi` (`--color-accent`). | Highlight anchor aktif, drawer menu mobile bersih. |
| **1. Hero (`#home`)** | Split: foto kiri + `.bg-tosca-wash` kanan | **50/50 *full-bleed* split** (merujuk Hero `senyumdentalcare.com`): kiri foto landscape/4:3 klinik/pasien tersenyum (`priority`, LCP); kanan tagline *Nyaman • Profesional • Terjangkau*, `<h1>`, ringkasan 5 cabang Jawa Barat + sapaan `#SobatHeygi`, 2 tombol compact (`Lihat 5 Lokasi` primer & `Tanya Mindoc` sekunder). | CTA scroll ke `#lokasi` atau tautan WhatsApp Mindoc. |
| **2. Keunggulan & Perjalanan** | `--color-paper` (dengan pola titik tipis) | **Asimetris 2 kolom (Bukan 3×2 kartu panjang!)**: kiri ringkasan perjalanan **2021 → 2026** (timeline vertikal 3 titik: 2021 Indramayu/Cirebon, Ekspansi 5 Cabang min. 2 ruang tindakan, Oktober 2026 5th Anniversary & `HeygiDate`); kanan daftar editorial padat 4 **Gratis Biaya Dasar** + pendekatan *no worry, no cavity* dengan garis pemisah tipis (`divide-y`), tanpa card-in-card. | Interaksi hover ringan, fokus scannability. |
| **3. Strip Galeri Suasana #1** | `--color-paper-band` (pembatas kurva halus atas) | **Horizontal *scroll-snap* strip** (merujuk Strip #1 `senyumdentalcare.com` tanpa scrollbar mentah): 4–5 foto suasana ruang tunggu, ruang tindakan, dan sudut ramah anak berasio seragam `aspect-[4/3]`. | Swipe mobile + tombol panah & indikator dot deskriptif (`min-h-11`). |
| **4. Fasilitas (`#fasilitas`)** | `--color-paper-band` | **Split 50/50 teks kiri – foto kanan** (merujuk section *Mengapa Harus...*): kiri `<h2>`, penekanan minimal **2 ruang tindakan per cabang**, suasana nyaman ramah anak, dan CTA compact ke `#lokasi`; kanan foto utama ruang tindakan (`aspect-[4/3]`, `rounded-2xl`) dengan aksen sparkle klinis halus di sudut luar. | CTA scroll ke `#lokasi`. |
| **5. Strip Galeri Perawatan #2** | `--color-paper` | **Horizontal *scroll-snap* strip** (merujuk Strip #2 `senyumdentalcare.com`): foto aktivitas konsultasi & perawatan berasio seragam `aspect-[4/5]` / `aspect-[4/3]` yang memberi *preview* visual yang bikin penasaran sebelum katalog layanan. | Swipe mobile + tombol panah terstruktur. |
| **6. Layanan (`#layanan`)** | `--color-paper` | **Daftar / Bento Asimetris 6 Kategori Layanan** (tidak tersembunyi di halaman lain): 2 kolom desktop dengan hierarki tegas (label kategori, daftar tindakan spesifik, tanpa harga fiktif/Rp 0), 1 tautan compact `Tanya Mindoc` per kategori. | Klik/hover menyorot kategori; tombol WA membawa teks nama layanan. |
| **7. Tim Dokter (`#dokter`)** | Split: foto kiri + `--color-paper-band` kanan | **50/50 split** (merujuk section Dokter `senyumdentalcare.com`): kiri foto `drg. Alfina Subiantoro, MARS` / `Heygi Squad` (`aspect-[4/5]` atau `aspect-[4/3]`, `object-top`); kanan `<h2>`, profil lengkap drg. Fina (MARS, visi keluarga, `HeygiDate`). Jika dokter lain masih `TBD`, tampilkan catatan jujur bahwa jadwal lengkap tiap cabang dapat ditanyakan melalui Mindoc — tanpa nama fiktif. | CTA compact `Tanya Jadwal Dokter`. |
| **8. Testimoni (`#testimoni`)** | `--color-accent-deep` + foto resepsionis/suasana ber-scrim gelap | **Banner penuh berlapis foto & scrim** (merujuk section Review `senyumdentalcare.com`): `<h2>` terang (`--color-surface-soft`). Saat `testimonials` masih kosong (`TBD`), tampilkan *state* jujur elegan (bukan rating `5.0` atau review palsu) dengan ajakan melihat aktivitas pasien di Instagram/TikTok `@heygi.dental`. Saat data Google asli diisi, tampilkan **scroll-snap carousel** 3 kolom desktop / 1 kartu *peek* `85%` mobile. | Swipe carousel (bila data terisi) atau tautan sosial resmi. |
| **9. Lokasi 5 Cabang (`#lokasi`)** | `--color-paper` | **Layout Interaktif Switcher 5 Cabang**: deretan 5 tab pill cabang (01 Haurgeulis s.d. 05 Subang) + panel detail 2 kolom (kiri: alamat lengkap, jam seragam `09.00–21.00 WIB` setiap hari, tombol `Buka Google Maps` & `Reservasi Mindoc`; kanan: embed Google Maps interaktif tanpa `sandbox` atau kartu peta fallback rapi). Semua 5 cabang tetap tercantum ringkas di bawah/dalam DOM untuk SEO lokal! | Tab switcher cabang (JS ringan, seluruh 5 alamat tetap hadir di DOM agar terindeks Google). |
| **10. FAQ (`#faq`)** | `--color-paper-band` | **2 kolom asimetris**: kiri judul + ringkasan singkat ajakan tanya Mindoc; kanan daftar `<details>`/`<summary>` native (border-b tipis, ikon `+`/`−` CSS) menjawab biaya dasar gratis, cara reservasi, jam buka, lokasi 5 cabang, dan perawatan anak. | Accordion native (keyboard & aksesibel, 0 KB JS). |
| **Footer & Social Strip** | Band `--color-paper-deep-tint` + Bar bawah `--color-accent-deep` | Atas: tautan cepat 7 menu, handle Instagram & TikTok `@heygi.dental`, ringkasan 5 kota cabang. Bawah: hak cipta dinamis (`© 2026 Heygi Dental`), **dengan `pb-24` agar aman dari FAB WhatsApp**. | Tautan sosial & anchor navigasi. |
| **FAB WhatsApp** | `--color-wa-fill` | Muncul hanya setelah `scrollY > window.innerHeight` (tidak menutupi Hero di `320/375px`), posisi `fixed right-4 bottom-4`, ukuran `min-h-12 min-w-12`, ikon + teks opsional pada `sm+`. | Membuka tautan Mindoc (atau scroll ke `#lokasi` bila nomor WA masih `TBD`). |

---

## 5.1 Skala Spasi, Lebar Kontainer & Lapisan `z-index`

- **Kontainer Utama:** `max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8` (split banner *full-bleed* boleh menembus kontainer hingga tepi layar).
- **Padding Vertikal Section:** `py-14 sm:py-20 lg:py-24`.
- **Jarak Internal Kartu:** `p-5 sm:p-6`.
- **Urutan `z-index` Baku (jangan menebak angka acak):**
  - `z-0`: Lapisan shimmer & ornamen latar belakang (`pointer-events-none`).
  - `z-10`: Gambar utama, konten section, dan tombol interaktif.
  - `z-20`: Caption/overlay di atas gambar `fill`/`absolute` serta kontrol panah galeri.
  - `z-40`: Header sticky & FAB WhatsApp.
  - `z-50`: Drawer menu mobile & modal `<dialog>` (jika ada).

## 5.2 *Interactive States* & *Micro-Copy* UI

- **Tombol Primer (`--color-accent`):** `hover` → `--color-accent-hover` + `translate-y-[-1px]`; `active` → `scale-[0.99]`; `focus-visible` → `outline-2 outline-offset-2 outline-[var(--color-accent-deep)]`.
- **Tombol Sekunder (`border-[var(--color-accent)]`):** `hover` → `bg-[var(--color-surface-soft)]`; `disabled` → `opacity-50 cursor-not-allowed`.
- **Tab Cabang Aktif (`#lokasi`):** Latar `--color-accent` dengan teks `--color-surface-soft` (transisi `layoutId` dari `framer-motion`). Tab non-aktif: latar `--color-surface-soft` dengan border `--color-rule` dan teks `--color-ink`.
- **State Kosong / `TBD`:** Gunakan bahasa tenang dan profesional (contoh untuk WhatsApp `TBD`: `"Nomor Mindoc segera diperbarui"`, untuk Testimoni kosong: `"Ulasan pasien terverifikasi sedang kami kumpulkan. Lihat cerita keseharian #SobatHeygi di @heygi.dental."`).

---

## 6. Motion Budget (`framer-motion` Terkendali)

Library **`framer-motion`** diizinkan secara selektif untuk meningkatkan rasa interaktif dan modern tanpa mengorbankan kecepatan maupun visibilitas konten:

1. **Wajib Bungkus Root dengan `<MotionConfig reducedMotion="user">`** agar pengguna sensitif gerak terlindungi otomatis.
2. **Hero LCP Wajib Langsung Terlihat (`opacity: 1`):** Tidak boleh menyembunyikan judul `<h1>`, gambar Hero, atau CTA utama pada frame awal. Animasi halus pada Hero cukup berupa transisi *transform* ringan (`y: 12 → 0`, durasi `<= 0.45s`).
3. **Aturan `whileInView` Anti-Invisible Trap:** Setiap `motion.*` di bawah lipatan layar wajib menggunakan `viewport={{ once: true, amount: "some" }}` (bukan angka ambang seperti `0.4` yang bisa menahan elemen tinggi tetap `opacity: 0` di mobile).
4. **Area Penggunaan yang Diizinkan:**
   - Transisi indikator aktif **tab 5 cabang** (`layoutId="activeBranchTab"`).
   - *Smooth crossfade* panel detail cabang aktif (`AnimatePresence mode="wait"`, durasi `0.2s`).
   - *Scroll reveal* lembut antar section (bergeser `y: 16 → 0`, `<= 0.4s`, `easeOut`).
   - Micro-interaction `whileHover` / `whileTap` ringan pada tombol CTA dan kartu layanan.
   - Transisi kemunculan `WhatsAppFab` saat `scrollY > window.innerHeight`.
5. **Dilarang:** *Parallax* berat berbasis scroll di seluruh halaman, animasi loop bergetar/memantul tanpa henti, dan autoplay carousel.
6. **Fallback CSS Mikro:** Hover warna, rotasi ikon `+`/`−` FAQ `<details>`, dan transisi border tetap memakai CSS `120–180ms ease-out`.

---

## 7. Kontrak Mobile Wajib (`320` / `375` / `414` / `768 px`)

- `overflow-x: clip` pada `html` dan `body` (bukan `hidden`, agar `position: sticky` tetap berfungsi).
- Track grid yang memuat gambar wajib menggunakan `minmax(0, 1fr)`, bukan `1fr`.
- Heading display panjang memakai `overflow-wrap: anywhere; min-width: 0`.
- Teks tombol primer, nav, dan tab pendek tidak boleh patah menjadi dua baris yang merusak tampilan bar.
- Target sentuh minimum **`44×44px`** (termasuk tombol dot galeri/carousel melalui pembungkus transparan `w-11 h-11`).
- Strip galeri mobile memakai `w-[85%] shrink-0 snap-center`, dan setiap class mobile wajib di-*undo* pada breakpoint `md:` (`md:w-auto md:shrink md:snap-align-none md:overflow-visible` bila berubah menjadi grid).

---

## 8. Daftar Anti-Patterns (Dilarang Keras)

- Latar `#FFFFFF` polos atau teks `#000000` murni.
- Gradien hero ungu/biru atau tombol gradien pink-fuchsia-ungu.
- `background-clip: text` pada heading.
- Kata *italic* di dalam heading (`h1`–`h4`).
- Menggunakan Inter, Roboto, Poppins, atau Open Sans sebagai font display.
- Grid 3 kolom kartu simetris dengan paragraf panjang dan ikon generik seragam.
- *Card-in-card* tanpa alasan semantik.
- *Fake browser bar*, *phone frame* CSS, atau badge `Trusted by`.
- Menaruh scrollbar horizontal bawaan OS yang terlihat kasar pada galeri.
- Menampilkan angka rating/review fiktif, teks `"Mulai Rp 0"`, atau promo Fase 1.

---

## 9. Pre-Emit Self-Critique (Skala 1–5)

Sebelum menyerahkan implementasi HTML/CSS/TSX ke Tuan, beri skor pada 6 sumbu berikut (skor `< 3` wajib revisi) dan cantumkan sebagai komentar di bagian atas `src/app/globals.css`:

1. **Philosophy** — Apakah alasan desain (hangat, ramah keluarga, tosca klinis lembut) terbaca jelas?
2. **Hierarchy** — Apakah mata langsung menangkap tagline, CTA, dan lokasi dalam 2 detik pertama?
3. **Execution** — Apakah token `oklch()`, rasio gambar, kontras WCAG, focus ring, dan padding footer presisi?
4. **Specificity** — Apakah halaman jelas terasa milik **Heygi Dental** (5 cabang Jawa Barat), bukan template generik?
5. **Restraint** — Apakah seluruh ornamen, gradasi, dan animasi benar-benar minimal dan berfungsi?
6. **Variety** — Apakah irama section bervariasi (split 50/50, timeline, strip galeri, daftar layanan, tab lokasi, accordion)?
