import type {
  Branch,
  BrandProfile,
  ServiceCategory,
  DoctorProfile,
  TestimonialItem,
  CoreValueItem,
  MilestoneItem,
  FaqItem,
} from "../types/clinic";

export const nav = ["Home", "Lokasi", "Dokter", "Layanan", "Fasilitas", "FAQ", "Testimoni"];

export const brandProfile: BrandProfile = {
  name: "Heygi Dental",
  tagline: "Nyaman • Profesional • Terjangkau",
  subtitle: "Dokter Gigi Pilihan Keluarga",
  patientNickname: "#SobatHeygi",
  teamNickname: "Heygi Squad",
  adminNickname: "Mindoc",
  foundedYear: 2021,
  uniformHoursLabel: "09.00–21.00 WIB",
  openDaysLabel: "Senin–Minggu (Setiap Hari)",
  socials: {
    instagramHandle: "@heygi.dental",
    instagramUrl: "https://www.instagram.com/heygi.dental/",
    tiktokHandle: "@heygi.dental",
    tiktokUrl: "https://www.tiktok.com/@heygi.dental",
  },
  centralWhatsappNumber: null,
};

export const seo = {
  title: "Heygi Dental | Klinik Gigi Keluarga di Jawa Barat",
  description:
    "Heygi Dental hadir di Haurgeulis, Arjawinangun, Jatiwangi, Karangampel, dan Subang. Klinik gigi keluarga nyaman, profesional, dan terjangkau. Buka setiap hari 09.00–21.00 WIB.",
};

export const hero = {
  eyebrow: "HEYGI DENTAL · JAWA BARAT",
  title: { intro: "Pilih klinik gigi", ending: "terdekat." },
  subtitle:
    "Hai #SobatHeygi, kini akses perawatan gigi tidak perlu jauh ke pusat kota. Temukan layanan lengkap dari Heygi Squad di 5 cabang Jawa Barat dengan gratis konsultasi dan pemeriksaan awal.",
  googleReviews: [
    { name: "Haurgeulis", rating: "4,9", count: 181 },
    { name: "Subang", rating: "5,0", count: 142 },
    { name: "Karangampel", rating: "5,0", count: 202 },
    { name: "Jatiwangi", rating: "4,9", count: 165 },
    { name: "Arjawinangun", rating: "5,0", count: 220 },
  ],
};

const branchDefaults = {
  openingHours: {
    days: "Monday–Sunday",
    opens: "09:00",
    closes: "21:00",
    display: "09.00–21.00 WIB",
  },
  minTreatmentRooms: 2,
  whatsappNumber: null,
  verifiedReviewsUrl: null,
  googleMapsUrl: null,
  googleMapsEmbedUrl: null,
  coordinates: null,
  dataStatus: "verified",
} as const;

export const branches: Branch[] = [
  {
    ...branchDefaults,
    id: "haurgeulis",
    indexLabel: "01",
    slug: "haurgeulis",
    photo: { src: "/images/clinic1.webp", isPlaceholder: true },
    name: "Haurgeulis",
    region: "Kab. Indramayu",
    streetAddress:
      "Jl. Jenderal Sudirman Babakan Jati III No. 80, RT 17/RW 06, Mekarjati, Haurgeulis",
    postalCode: "45264",
  },
  {
    ...branchDefaults,
    id: "arjawinangun",
    indexLabel: "02",
    slug: "arjawinangun",
    photo: { src: "/images/clinic2.webp", isPlaceholder: true },
    name: "Arjawinangun",
    region: "Kab. Cirebon",
    streetAddress: "Jl. Pahlawan No. 98, Arjawinangun",
    postalCode: "45162",
  },
  {
    ...branchDefaults,
    id: "jatiwangi",
    indexLabel: "03",
    slug: "jatiwangi",
    photo: { src: "/images/care1.webp", isPlaceholder: true },
    name: "Jatiwangi",
    region: "Kab. Majalengka",
    streetAddress: "Jl. Lanud Sukani II No. 145, Mekarsari, Jatiwangi",
    postalCode: "45454",
  },
  {
    ...branchDefaults,
    id: "karangampel",
    indexLabel: "04",
    slug: "karangampel",
    photo: { src: "/images/care2.webp", isPlaceholder: true },
    name: "Karangampel",
    region: "Kab. Indramayu",
    streetAddress: "Jl. Karangampel Blok Budiraja, RT 02/RW 01, Pringgacala, Karangampel",
    postalCode: "45283",
  },
  {
    ...branchDefaults,
    id: "subang",
    indexLabel: "05",
    slug: "subang",
    photo: { src: "/images/clinic0.webp", isPlaceholder: true },
    name: "Subang",
    region: "Kab. Subang",
    streetAddress: "Jl. D. Kartawigenda, Gg. Palabuan, Karanganyar, Subang",
    postalCode: "41211",
  },
];

export const serviceCategories: ServiceCategory[] = [
  {
    id: "dasar-pencegahan",
    slug: "dasar-pencegahan",
    indexLabel: "01",
    title: "Perawatan Dasar & Pencegahan",
    waPromptLabel: "Perawatan Dasar & Pencegahan",
    summary: "Pemeriksaan dan perawatan rutin untuk menjaga kesehatan gigi dan gusi.",
    treatments: ["Konsultasi", "Pemeriksaan Gigi", "Scaling (Dental Spa)", "Penambalan Gigi"],
  },
  {
    id: "estetika",
    slug: "estetika",
    indexLabel: "02",
    title: "Estetika Gigi",
    waPromptLabel: "Estetika Gigi",
    summary: "Konsultasikan pilihan perawatan untuk warna dan tampilan gigi.",
    treatments: ["Bleaching (Pemutihan Gigi)", "Veneer"],
  },
  {
    id: "ortodonti",
    slug: "ortodonti",
    indexLabel: "03",
    title: "Ortodonti",
    waPromptLabel: "Ortodonti",
    summary: "Perawatan dengan kawat gigi untuk membantu merapikan susunan gigi.",
    treatments: ["Pemasangan Kawat Gigi (Behel)", "Perawatan Rutin Behel"],
  },
  {
    id: "bedah-mulut",
    slug: "bedah-mulut",
    indexLabel: "04",
    title: "Bedah Mulut",
    waPromptLabel: "Bedah Mulut",
    summary: "Pemeriksaan dan penanganan gigi yang perlu dicabut, termasuk gigi bungsu.",
    treatments: ["Pencabutan Gigi", "Odontektomi (Operasi Gigi Bungsu)"],
  },
  {
    id: "prostodonsia",
    slug: "prostodonsia",
    indexLabel: "05",
    title: "Gigi Tiruan (Prostodonsia)",
    waPromptLabel: "Gigi Tiruan",
    summary: "Pilihan pengganti gigi yang hilang sesuai kondisi dan kebutuhan pasien.",
    treatments: ["Gigi Palsu Lepasan", "Zirconia Bridge", "Dental Implant"],
  },
  {
    id: "gigi-anak",
    slug: "gigi-anak",
    indexLabel: "06",
    title: "Perawatan Gigi Anak",
    waPromptLabel: "Perawatan Gigi Anak",
    summary: "Pemeriksaan dengan pendampingan khusus agar anak merasa nyaman.",
    treatments: ["Pemeriksaan Rutin Anak", "Pendampingan Khusus Anak"],
  },
];

export const doctors: DoctorProfile[] = [
  {
    id: "fina",
    name: "drg. Alfina Subiantoro, MARS",
    role: "Pendiri dan Pemilik Heygi Dental",
    credentials: "Magister Administrasi Rumah Sakit",
    bio: "Akrab disapa drg. Fina, beliau mendirikan Heygi Dental untuk mendekatkan layanan kesehatan gigi kepada keluarga di Jawa Barat.",
    branchIds: [],
    isFounder: true,
    photo: null,
    status: "verified",
  },
];

export const testimonials: TestimonialItem[] = [];

export const coreValues: CoreValueItem[] = [
  {
    id: "gratis-konsultasi",
    indexLabel: "01",
    title: "Gratis Konsultasi",
    description: "Diskusikan keluhan gigi bersama dokter tanpa biaya konsultasi awal.",
  },
  {
    id: "gratis-pemeriksaan-awal",
    indexLabel: "02",
    title: "Gratis Pemeriksaan Awal",
    description: "Pemeriksaan kondisi gigi dilakukan di awal kunjungan tanpa biaya tambahan.",
  },
  {
    id: "gratis-biaya-admin",
    indexLabel: "03",
    title: "Gratis Biaya Admin",
    description: "Pendaftaran pasien lebih transparan tanpa pungutan administrasi.",
  },
  {
    id: "gratis-kontrol-berkala",
    indexLabel: "04",
    title: "Gratis Kontrol Berkala",
    description: "Pendampingan kesehatan gigi berkelanjutan untuk #SobatHeygi.",
  },
  {
    id: "ramah-anak-keluarga",
    indexLabel: "05",
    title: "Ramah Anak & Keluarga",
    description: "Suasana tenang (no worry, no cavity) dan reservasi terjadwal melalui Mindoc.",
  },
];

export const milestones: MilestoneItem[] = [
  {
    year: "2021",
    title: "Awal Berdiri di Indramayu & Cirebon",
    description:
      "Dimulai sebagai praktik dokter gigi bersama untuk memudahkan akses perawatan gigi berkualitas tanpa harus pergi ke pusat kota besar.",
  },
  {
    year: "Jawa Barat",
    title: "Berkembang menjadi 5 cabang",
    description:
      "Berkembang ke Haurgeulis, Arjawinangun, Jatiwangi, Karangampel, dan Subang dengan peningkatan menjadi minimal 2 ruang tindakan per cabang.",
  },
  {
    year: "Oktober 2026",
    title: "5th Anniversary & HeygiDate",
    description:
      "Perayaan hari jadi ke-5 di Cirebon sekaligus pelaksanaan study club internal (HeygiDate) untuk menjaga mutu klinis Heygi Squad.",
  },
];

export const faqs: FaqItem[] = [
  {
    id: "biaya-dasar",
    question: "Apa saja biaya dasar yang gratis di Heygi Dental?",
    answer:
      "Heygi Dental menggratiskan biaya konsultasi, pemeriksaan awal, biaya administrasi, dan kontrol berkala agar #SobatHeygi dapat memeriksa kesehatan gigi dengan tenang.",
  },
  {
    id: "reservasi",
    question: "Bagaimana cara melakukan reservasi agar tidak mengantre lama?",
    answer:
      "Pilih cabang terdekat dan tanyakan jadwal kepada Mindoc. Jika nomor WhatsApp belum tersedia di halaman ini, hubungi @heygi.dental melalui Instagram untuk meminta kontak cabang.",
  },
  {
    id: "jam-buka",
    question: "Jam berapa saja seluruh cabang Heygi Dental beroperasi?",
    answer:
      "Seluruh 5 cabang Heygi Dental buka setiap hari, Senin sampai Minggu, pukul 09.00–21.00 WIB.",
  },
  {
    id: "lokasi",
    question: "Di mana saja lokasi cabang Heygi Dental di Jawa Barat?",
    answer:
      "Kami hadir di 5 wilayah: Haurgeulis (Kab. Indramayu), Arjawinangun (Kab. Cirebon), Jatiwangi (Kab. Majalengka), Karangampel (Kab. Indramayu), dan Subang (Kab. Subang).",
  },
  {
    id: "anak",
    question: "Apakah Heygi Dental ramah untuk anak-anak?",
    answer:
      "Ya. Kami mengusung pendekatan ramah anak dan keluarga (no worry, no cavity) dengan pendampingan khusus agar anak merasa nyaman selama pemeriksaan maupun perawatan.",
  },
  {
    id: "estimasi",
    question: "Bagaimana cara mengetahui estimasi biaya tindakan tertentu?",
    answer:
      "Silakan konsultasikan kebutuhan gigi Anda langsung bersama dokter atau melalui Mindoc (WhatsApp) karena rencana tindakan disesuaikan dengan kondisi masing-masing pasien.",
  },
];

export const heroPhoto = {
  src: "/images/hero.webp",
  alt: "Ilustrasi dokter gigi tersenyum bersama pasien anak",
  width: 1152,
  height: 864,
  isPlaceholder: true,
};

export const galleryPhotos = {
  clinic: ["Ruang tindakan", "Meja penerimaan", "Ruang tunggu"],
  care: ["Cara menyikat gigi", "Konsultasi gigi", "Alat pemeriksaan gigi"],
};
export function galleryAssets(group: keyof typeof galleryPhotos) {
  return galleryPhotos[group].map((caption, index) => ({
    src: `/images/${group}${index}.webp`,
    alt: `Ilustrasi: ${caption}`,
    width: 408,
    height: 408,
    isPlaceholder: true,
  }));
}
