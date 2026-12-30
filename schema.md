# schema.md — Kontrak Data, Validasi & Nullability: Heygi Dental

Dokumen ini mendefinisikan struktur data tunggal (*single source of truth*) yang wajib diimplementasikan di `src/types/clinic.ts` dan diisi di `src/data/heygiData.ts`.

---

## 1. Sumber Kebenaran Tunggal

- Semua data bisnis berada di **`src/data/heygiData.ts`**.
- Definisi tipe berada di **`src/types/clinic.ts`**.
- Komponen UI hanya menerima dan merender data tersebut — tidak boleh menulis ulang alamat, jam buka, daftar layanan, atau handle sosial secara *hardcoded* di dalam `.tsx`.

---

## 2. Union Types & Enum Tertutup

```ts
export type BranchId =
  | 'haurgeulis'
  | 'arjawinangun'
  | 'jatiwangi'
  | 'karangampel'
  | 'subang';

export type ServiceCategoryId =
  | 'dasar-pencegahan'
  | 'estetika'
  | 'ortodonti'
  | 'bedah-mulut'
  | 'prostodonsia'
  | 'gigi-anak';

export type GalleryGroup = 'clinic' | 'care';

export type PhotoAspect = '4/3' | '4/5' | '16/10';

export type DataStatus = 'verified' | 'tbd' | 'placeholder';
```

---

## 3. Interface TypeScript Eksak

```ts
export interface MediaAsset {
  src: string;
  alt: string;              // Wajib Bahasa Indonesia deskriptif (min. 10 karakter)
  width: number;            // Dimensi intrinsik piksel untuk anti-CLS
  height: number;
  aspect: PhotoAspect;
  isPlaceholder: boolean;   // true = foto stok bebas lisensi sementara, wajib diganti
  creditLabel?: string;     // Catatan sumber stok selama isPlaceholder === true
}

export interface BrandProfile {
  name: string;
  tagline: string;          // 'Nyaman • Profesional • Terjangkau'
  subtitle: string;         // 'Dokter Gigi Pilihan Keluarga'
  patientNickname: string;  // '#SobatHeygi'
  teamNickname: string;     // 'Heygi Squad'
  adminNickname: string;    // 'Mindoc'
  foundedYear: number;      // 2021
  uniformHoursLabel: string;// '09.00–21.00 WIB'
  openDaysLabel: string;    // 'Senin–Minggu (Setiap Hari)'
  socials: {
    instagramHandle: string;// '@heygi.dental'
    instagramUrl: string;
    tiktokHandle: string;   // '@heygi.dental'
    tiktokUrl: string;
  };
  centralWhatsappNumber: string | null; // Format wajib: '628xxxxxxxxxx' atau null (TBD)
}

export interface Branch {
  id: BranchId;
  indexLabel: string;       // '01' .. '05' (ditampilkan font outlier mono)
  slug: BranchId;           // Siap dipakai untuk Fase 2 (/lokasi/[slug])
  name: string;             // Contoh: 'Haurgeulis'
  region: string;           // Contoh: 'Kab. Indramayu'
  streetAddress: string;    // Alamat lengkap resmi
  postalCode: string;       // 5 digit kode pos
  openingHours: {
    days: 'Monday–Sunday';
    opens: '09:00';         // Format 24 jam untuk JSON-LD
    closes: '21:00';
    display: '09.00–21.00 WIB';
  };
  minTreatmentRooms: number;// Fakta klien: >= 2 ruang tindakan per cabang
  whatsappNumber: string | null;        // null -> fallback ke BrandProfile.centralWhatsappNumber
  googleMapsUrl: string | null;         // URL place_id / search?api=1&query=... atau null
  googleMapsEmbedUrl: string | null;    // URL /maps/embed?pb=... atau null (tanpa sandbox)
  coordinates: {
    lat: number;
    lng: number;
  } | null;
  dataStatus: 'verified';
}

export interface ServiceCategory {
  id: ServiceCategoryId;
  indexLabel: string;       // '01' .. '06'
  slug: ServiceCategoryId;
  title: string;            // Maks. 36 karakter agar heading rapi
  summary: string;          // Maks. 140 karakter
  treatments: string[];     // Daftar tindakan resmi (non-empty)
  waPromptLabel: string;    // Nama layanan yang disisipkan ke pesan WA Mindoc
}

export interface DoctorProfile {
  id: string;
  name: string;
  role: string;
  credentials?: string;
  bio: string;              // Maks. 280 karakter agar tidak memicu teks terpotong
  branchIds: BranchId[];
  isFounder?: boolean;
  photo: MediaAsset | null; // null -> tampilkan frame avatar inisial rapi tanpa stok palsu
  status: DataStatus;
}

export interface GalleryPhoto {
  id: string;
  group: GalleryGroup;
  caption: string;          // Maks. 60 karakter
  asset: MediaAsset;
}

export interface MilestoneItem {
  year: string;             // '2021', '2021–2025', 'Oktober 2026'
  title: string;
  description: string;      // Maks. 180 karakter
}

export interface CoreValueItem {
  id: string;
  indexLabel: string;       // '01' .. '05'
  title: string;            // Maks. 32 karakter
  description: string;      // Maks. 95 karakter (1–2 baris)
}

export interface TestimonialItem {
  id: string;
  authorName: string;
  authorRole?: string;      // Contoh: 'Local Guide' jika dari Google Maps asli
  branchId: BranchId;
  rating: 1 | 2 | 3 | 4 | 5;
  quote: string;            // Wajib Bahasa Indonesia asli (bukan hasil auto-translate)
  source: 'google-maps' | 'direct-patient';
  verified: boolean;        // Hanya verified === true yang boleh dirender
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}
```

---

## 4. Aturan Validasi & Normalisasi

1. **Nomor WhatsApp:** Jika terisi, wajib hanya digit berawalan `628` (panjang 10–15 digit, tanpa `+`, spasi, atau `-`). Dilarang menggunakan nomor fiktif.
2. **Jam Operasional:** Seluruh 5 cabang wajib bernilai seragam `09:00`–`21:00` (`display: '09.00–21.00 WIB'`) setiap hari (`Monday–Sunday`).
3. **Key Unik:** Setiap `id` dan `slug` dalam array `branches`, `serviceCategories`, `doctors`, `galleryPhotos`, `testimonials`, dan `faqs` wajib unik (tidak boleh duplikat React `key`).
4. **Batas Panjang Copy:** Patuhi batas karakter (`title`, `summary`, `description`, `bio`) untuk mencegah *wall of text* dan pemotongan kalimat seperti pada situs rujukan.
5. **Validasi `alt` Gambar:** Jika `asset.isPlaceholder === true`, tulis deskripsi visual apa adanya (contoh: `"Ruang klinik gigi modern bernuansa bersih — foto ilustrasi sementara"`), jangan menuliskan klaim `"Ruang tindakan Cabang Haurgeulis asli"`.
6. **Validasi Testimoni:** `verified` hanya boleh `true` bila ulasan berasal dari pasien asli / Google Maps resmi Heygi Dental.

---

## 5. Aturan Nullability & Perilaku UI Fallback

| Kondisi Data | Perilaku UI Wajib | Dilarang |
|---|---|---|
| `whatsappNumber === null` (cabang & pusat) | Tampilkan label `"Reservasi via Mindoc"` yang mengarah ke `#lokasi` atau catatan `"Nomor WhatsApp sedang diperbarui"` + link Instagram `@heygi.dental` | Membuat tautan `wa.me/6281234567890` fiktif |
| `googleMapsUrl === null` | Bangun fallback URL resmi `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(fullAddress)}` | Menggunakan URL `/maps/embed?pb=...` sebagai `href` |
| `googleMapsEmbedUrl === null` | Render kartu peta statis bertema tosca berisi alamat lengkap + tombol `"Buka di Google Maps"` | Menampilkan `<iframe>` kosong/rusak atau error |
| `doctors` hanya berisi `drg. Fina` | Render profil lengkap `drg. Alfina Subiantoro, MARS` + 1 catatan tenang untuk menanyakan jadwal tim dokter per cabang via Mindoc | Mengarang nama dokter lain |
| `testimonials` kosong (`[]`) | Render *state* jujur di banner Testimoni: ajakan membaca aktivitas pasien di `@heygi.dental` (IG/TikTok) tanpa bintang/angka | Menampilkan `5.0`, `537 Ulasan`, atau testimoni fiktif |
| Tidak ada harga tindakan | Fokus pada 4 biaya dasar yang resmi gratis + CTA `"Tanya Estimasi via Mindoc"` | Menulis `"Mulai Rp 0"` atau daftar harga fiktif |
| `asset.isPlaceholder === true` | Render normal untuk pratinjau layout; sertakan dokumentasi daftar file sementara pada laporan build agar wajib diganti sebelum rilis | Menyebut foto stok sebagai foto asli cabang |

---

## 6. *Seed* Data Faktual Awal (Siap Disalin ke `src/data/heygiData.ts`)

### `brandProfile`
- `name`: `'Heygi Dental'`
- `tagline`: `'Nyaman • Profesional • Terjangkau'`
- `subtitle`: `'Dokter Gigi Pilihan Keluarga'`
- `patientNickname`: `'#SobatHeygi'`
- `teamNickname`: `'Heygi Squad'`
- `adminNickname`: `'Mindoc'`
- `foundedYear`: `2021`
- `uniformHoursLabel`: `'09.00–21.00 WIB'`
- `openDaysLabel`: `'Senin–Minggu (Setiap Hari)'`
- `socials.instagramUrl`: `'https://www.instagram.com/heygi.dental/'`
- `socials.tiktokUrl`: `'https://www.tiktok.com/@heygi.dental'`
- `centralWhatsappNumber`: `null` *(menunggu konfirmasi klien)*

### Draf Copy Inti & Metadata SEO Final
- **Meta `<title>`:** `'Heygi Dental | Klinik Gigi Keluarga di Jawa Barat'`
- **Meta `description`:** `'Heygi Dental hadir di Haurgeulis, Arjawinangun, Jatiwangi, Karangampel, dan Subang. Klinik gigi keluarga nyaman, profesional, dan terjangkau. Buka setiap hari 09.00–21.00 WIB.'`
- **Hero Eyebrow:** `'DOKTER GIGI PILIHAN KELUARGA · SEJAK 2021'`
- **Hero `<h1>`:** `'Perawatan gigi keluarga yang nyaman, profesional, dan terjangkau.'`
- **Hero Subheadline:** `'Hai #SobatHeygi, kini akses perawatan gigi tidak perlu jauh ke pusat kota. Temukan layanan lengkap dari Heygi Squad di 5 cabang Jawa Barat dengan gratis konsultasi dan pemeriksaan awal.'`
- **Hero CTA Primer:** `'Lihat 5 Lokasi'` · **Hero CTA Sekunder:** `'Tanya Mindoc'`
- **Aset Logo Sementara:** Sumber file unggahan `180×180 px` (berlatar putih); salin ke `public/images/brand/heygi-logo-temp.png` dengan `isPlaceholder: false` namun tandai catatan *"ganti dengan SVG/PNG transparan resolusi tinggi sebelum rilis"*.

### `branches` (5 Cabang Resmi)
1. `01` `haurgeulis` — **Haurgeulis** (`Kab. Indramayu`): `Jl. Jenderal Sudirman Babakan Jati III No. 80, RT 17/RW 06, Mekarjati, Haurgeulis` · `45264` · `09.00–21.00 WIB` · `minTreatmentRooms: 2`
2. `02` `arjawinangun` — **Arjawinangun** (`Kab. Cirebon`): `Jl. Pahlawan No. 98, Arjawinangun` · `45162` · `09.00–21.00 WIB` · `minTreatmentRooms: 2`
3. `03` `jatiwangi` — **Jatiwangi** (`Kab. Majalengka`): `Jl. Lanud Sukani II No. 145, Mekarsari, Jatiwangi` · `45454` · `09.00–21.00 WIB` · `minTreatmentRooms: 2`
4. `04` `karangampel` — **Karangampel** (`Kab. Indramayu`): `Jl. Karangampel Blok Budiraja, RT 02/RW 01, Pringgacala, Karangampel` · `45283` · `09.00–21.00 WIB` · `minTreatmentRooms: 2`
5. `05` `subang` — **Subang** (`Kab. Subang`): `Jl. D. Kartawigenda, Gg. Palabuan, Karanganyar, Subang` · `41211` · `09.00–21.00 WIB` · `minTreatmentRooms: 2`

*(Catatan: `whatsappNumber`, `googleMapsUrl`, `googleMapsEmbedUrl`, dan `coordinates` seluruhnya `null` pada seed awal hingga klien mengirimkan data asli.)*

### `serviceCategories` (6 Kategori Resmi)
1. `01` `dasar-pencegahan` — **Perawatan Dasar & Pencegahan**: `['Konsultasi', 'Pemeriksaan Gigi', 'Scaling (Dental Spa)', 'Penambalan Gigi']`
2. `02` `estetika` — **Estetika Gigi**: `['Bleaching (Pemutihan Gigi)', 'Veneer']`
3. `03` `ortodonti` — **Ortodonti**: `['Pemasangan Kawat Gigi (Behel)', 'Perawatan Rutin Behel']`
4. `04` `bedah-mulut` — **Bedah Mulut**: `['Pencabutan Gigi', 'Odontektomi (Operasi Gigi Bungsu)']`
5. `05` `prostodonsia` — **Gigi Tiruan (Prostodonsia)**: `['Gigi Palsu Lepasan', 'Zirconia Bridge', 'Dental Implant']`
6. `06` `gigi-anak` — **Perawatan Gigi Anak**: `['Pemeriksaan Rutin Anak', 'Pendampingan Khusus Anak']`

### `doctors`
- **drg. Alfina Subiantoro, MARS** (`isFounder: true`, sapaan `drg. Fina`, gelar *Magister Administrasi Rumah Sakit*, `status: 'verified'`, `photo: null` sampai foto asli diberikan).

### `coreValues` (Fakta Keunggulan Resmi)
1. `01` **Gratis Konsultasi** — Diskusikan keluhan gigi bersama dokter tanpa biaya konsultasi awal.
2. `02` **Gratis Pemeriksaan Awal** — Pemeriksaan kondisi gigi dilakukan di awal kunjungan tanpa biaya tambahan.
3. `03` **Gratis Biaya Admin** — Pendaftaran pasien lebih transparan tanpa pungutan administrasi.
4. `04` **Gratis Kontrol Berkala** — Pendampingan kesehatan gigi berkelanjutan untuk `#SobatHeygi`.
5. `05` **Ramah Anak & Keluarga** — Suasana tenang (*no worry, no cavity*) dan reservasi terjadwal melalui Mindoc.

### `milestones` (Tonggak Perjalanan)
1. `2021` — **Awal Berdiri di Indramayu & Cirebon**: Dimulai sebagai praktik dokter gigi bersama untuk memudahkan akses perawatan gigi berkualitas tanpa harus pergi ke pusat kota besar.
2. `2021–2025` — **Ekspansi 5 Cabang Jawa Barat**: Berkembang ke Haurgeulis, Arjawinangun, Jatiwangi, Karangampel, dan Subang dengan peningkatan menjadi minimal 2 ruang tindakan per cabang.
3. `Oktober 2026` — **5th Anniversary & HeygiDate**: Perayaan hari jadi ke-5 di Cirebon sekaligus pelaksanaan study club internal (`HeygiDate`) untuk menjaga mutu klinis `Heygi Squad`.

### `testimonials`
- `[]` *(Array kosong pada seed awal sampai ulasan Google Maps asli Heygi Dental diverifikasi dalam Bahasa Indonesia.)*

### `faqs` (6 Pertanyaan & Draf Jawaban Faktual Final)
1. **Apa saja biaya dasar yang gratis di Heygi Dental?**
   `"Heygi Dental menggratiskan biaya konsultasi, pemeriksaan awal, biaya administrasi, dan kontrol berkala agar #SobatHeygi dapat memeriksa kesehatan gigi dengan tenang."`
2. **Bagaimana cara melakukan reservasi agar tidak mengantre lama?**
   `"Kami mengutamakan reservasi online melalui Mindoc (WhatsApp). Cukup pilih cabang terdekat dan layanan yang ingin dikonsultasikan agar jadwal kedatangan lebih pasti."`
3. **Jam berapa saja seluruh cabang Heygi Dental beroperasi?**
   `"Seluruh 5 cabang Heygi Dental buka setiap hari, Senin sampai Minggu, pukul 09.00–21.00 WIB."`
4. **Di mana saja lokasi cabang Heygi Dental di Jawa Barat?**
   `"Kami hadir di 5 wilayah: Haurgeulis (Kab. Indramayu), Arjawinangun (Kab. Cirebon), Jatiwangi (Kab. Majalengka), Karangampel (Kab. Indramayu), dan Subang (Kab. Subang)."`
5. **Apakah Heygi Dental ramah untuk anak-anak?**
   `"Ya. Kami mengusung pendekatan ramah anak dan keluarga (no worry, no cavity) dengan pendampingan khusus agar anak merasa nyaman selama pemeriksaan maupun perawatan."`
6. **Bagaimana cara mengetahui estimasi biaya tindakan tertentu?**
   `"Silakan konsultasikan kebutuhan gigi Anda langsung bersama dokter atau melalui Mindoc (WhatsApp) karena rencana tindakan disesuaikan dengan kondisi masing-masing pasien."`
