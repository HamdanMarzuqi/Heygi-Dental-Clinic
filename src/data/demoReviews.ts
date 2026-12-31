import type { BranchId, TestimonialItem } from "../types/clinic";

// Hanya untuk pratinjau pengembangan. Tidak masuk ke data pasien atau JSON-LD.
export const samples = {
  haurgeulis: [
    { authorName: "AR", quote: "Saya sempat bertanya sebelum pemeriksaan dimulai." },
    {
      authorName: "DN",
      quote: "Anak saya diajak melihat alat periksa dulu. Setelah itu, dia mau duduk sendiri.",
    },
    {
      authorName: "FS",
      quote: "Saya baru tahu bagian mana yang sering terlewat saat menyikat gigi.",
    },
    { authorName: "RT", quote: "Sebelum pulang, saya mencatat kapan perlu datang untuk kontrol." },
  ],
  arjawinangun: [
    {
      authorName: "IM",
      quote: "Saya datang menemani ibu. Kami bergantian bertanya tentang perawatan di rumah.",
    },
    {
      authorName: "NA",
      quote: "Saya membawa catatan keluhan karena sering lupa saat sudah di ruang periksa.",
    },
    {
      authorName: "BW",
      quote: "Sebelum memilih perawatan, saya minta dijelaskan perbedaan pilihannya.",
    },
    {
      authorName: "LS",
      quote: "Anak saya paling ingat saat belajar menyikat gigi dengan model rahang.",
    },
  ],
  jatiwangi: [
    {
      authorName: "RN",
      quote: "Saya sempat ragu karena sudah lama tidak periksa. Saya mulai dengan konsultasi dulu.",
    },
    { authorName: "YP", quote: "Saat kontrol behel, saya bertanya cara membersihkan sela kawat." },
    {
      authorName: "MA",
      quote: "Saya ingin tahu apa yang perlu disiapkan sebelum kunjungan anak berikutnya.",
    },
    {
      authorName: "TK",
      quote: "Saya minta langkah perawatannya diulang agar bisa menjelaskannya lagi di rumah.",
    },
  ],
  karangampel: [
    {
      authorName: "AD",
      quote: "Saya bertanya dulu tentang bagian gigi yang terasa ngilu saat minum dingin.",
    },
    {
      authorName: "VN",
      quote: "Putri saya penasaran dengan cermin kecil yang digunakan untuk memeriksa gigi.",
    },
    { authorName: "RP", quote: "Saya mencatat hal yang perlu diperhatikan setelah penambalan." },
    {
      authorName: "HS",
      quote:
        "Saya ingin menyesuaikan jadwal kontrol dengan jam kerja, jadi saya bertanya sebelum pulang.",
    },
  ],
  subang: [
    {
      authorName: "DW",
      quote: "Saya memilih waktu kunjungan setelah menjemput anak dari sekolah.",
    },
    {
      authorName: "SR",
      quote: "Ini pertama kalinya saya ingin scaling. Saya bertanya apa saja tahapannya.",
    },
    {
      authorName: "FA",
      quote: "Saya membawa sikat gigi dari rumah untuk bertanya apakah ukurannya sesuai.",
    },
    {
      authorName: "PL",
      quote: "Saat menemani adik, saya ikut mendengarkan cara merawat gigi di rumah.",
    },
  ],
} satisfies Record<BranchId, Pick<TestimonialItem, "authorName" | "quote">[]>;
