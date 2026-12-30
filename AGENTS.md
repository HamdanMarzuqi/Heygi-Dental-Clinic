# AGENTS.md — Heygi Dental Landing Page

Dokumen ini adalah *entry-point* wajib bagi setiap agen AI atau developer sebelum membaca, merancang, atau mengubah kode di repositori `heygi_dental_landingpage`.

## Ringkasan Proyek

Website landing page resmi **Heygi Dental** (*Nyaman • Profesional • Terjangkau*) dengan 7 menu utama (`Home`, `Lokasi`, `Dokter`, `Layanan`, `Fasilitas`, `FAQ`, `Testimoni`), menampilkan 5 cabang di Jawa Barat (Haurgeulis, Arjawinangun, Jatiwangi, Karangampel, Subang) dengan jam operasional seragam `09.00–21.00 WIB` setiap hari. Dibangun dengan Next.js App Router (`output: 'export'` / SSG), TypeScript, Tailwind CSS v4, dan `framer-motion` terkendali.

## Urutan Baca Wajib

Sebelum menulis atau memodifikasi kode, baca dokumen berikut sesuai urutan:

1. [`rules.md`](./rules.md) — disiplin kerja, kejujuran data, batas audit vs eksekusi, dan *Definition of Done*.
2. [`prd.md`](./prd.md) — tujuan bisnis, fakta resmi klien, status data `TBD`, Non-Goals, dan Acceptance Criteria.
3. [`design.md`](./design.md) — hasil inspeksi rujukan `senyumdentalcare.com`, sistem warna hijau tosca `oklch()`, tipografi 2+1, ornamen, *macrostructure*, dan aturan mobile.
4. [`architecture.md`](./architecture.md) — stack teknis, pohon folder, *gotcha* Next.js SSG + Tailwind v4, SEO lokal, performa, dan integrasi eksternal.
5. [`schema.md`](./schema.md) — kontrak tipe TypeScript, *single source of truth*, aturan nullability, validasi, dan *seed* data faktual.

## Hierarki Penyelesaian Konflik

Jika ditemukan perbedaan instruksi antar file atau default bawaan model, urutan prioritas dari tertinggi ke terendah adalah:

1. Instruksi langsung terbaru dari pemilik proyek (Tuan).
2. `rules.md` (aturan keras kejujuran data dan keamanan repositori).
3. `schema.md` (bentuk data, nullability, dan nilai `TBD`).
4. `prd.md` (ruang lingkup, Non-Goals, dan fakta bisnis).
5. `design.md` (token visual, layout, dan larangan *AI slop*).
6. `architecture.md` (konvensi teknis dan batas dependensi).

> **Catatan Case-Sensitivity:** Gunakan penulisan persis huruf kecil `architecture.md`, `design.md`, `prd.md`, `rules.md`, `schema.md` dan huruf kapital `AGENTS.md` pada setiap rujukan file agar tautan tetap valid pada sistem operasi berbasis Linux/CI.

## Perintah Verifikasi Standar

Setelah implementasi proyek Next.js diinisialisasi, setiap perubahan kode wajib melewati:

- `npm run lint` — memastikan tidak ada error TypeScript/ESLint.
- `npm run build` — memastikan ekspor statis (`output: 'export'`) berhasil tanpa error.
- Pemeriksaan DOM & visual pada viewport `320px`, `375px`, `414px`, `768px`, dan desktop `1280px`/`1440px` sesuai protokol di `rules.md`.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
