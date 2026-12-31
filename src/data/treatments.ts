import { serviceCategories } from "./heygiData";

// Seluruh gambar di sini adalah simulasi, bukan dokumentasi pasien.
const examples: Record<string, [string, string, string, string?, string?]> = {
  Konsultasi: [
    "konsultasi",
    "Meja penerimaan pasien",
    "Pasien berdiskusi dengan dokter",
    "Kedatangan",
    "Konsultasi",
  ],
  "Pemeriksaan Gigi": [
    "periksa",
    "Kursi pemeriksaan gigi",
    "Cermin dan instrumen pemeriksaan",
    "Ruang periksa",
    "Instrumen",
  ],
  "Scaling (Dental Spa)": [
    "scaling",
    "Endapan di dekat garis gusi",
    "Garis gusi setelah ilustrasi pembersihan",
  ],
  "Penambalan Gigi": [
    "tambal",
    "Lubang pada permukaan geraham",
    "Geraham dengan tambalan sewarna gigi",
  ],
  "Bleaching (Pemutihan Gigi)": ["bleaching", "Warna awal gigi", "Warna gigi yang lebih cerah"],
  Veneer: ["veneer", "Celah di antara gigi depan", "Gigi depan dengan veneer"],
  "Pemasangan Kawat Gigi (Behel)": ["behel", "Susunan gigi depan", "Gigi dengan kawat dan braket"],
  "Perawatan Rutin Behel": [
    "kontrol",
    "Behel dengan karet ungu",
    "Behel setelah penggantian karet warna tosca",
  ],
  "Pencabutan Gigi": [
    "cabut",
    "Model gigi yang perlu dicabut",
    "Ruang pada model setelah pencabutan",
  ],
  "Odontektomi (Operasi Gigi Bungsu)": [
    "bungsu",
    "Model gigi bungsu tumbuh miring",
    "Model rahang tanpa gigi bungsu",
  ],
  "Gigi Palsu Lepasan": ["lepasan", "Beberapa gigi atas hilang", "Gigi tiruan lepasan terpasang"],
  "Zirconia Bridge": ["bridge", "Satu gigi depan hilang", "Celah terisi jembatan gigi"],
  "Dental Implant": ["implant", "Model rahang dengan celah gigi", "Model implan dan mahkota gigi"],
  "Pemeriksaan Rutin Anak": [
    "anak",
    "Anak bersiap di kursi dokter",
    "Pemeriksaan dengan cermin gigi",
    "Persiapan",
    "Pemeriksaan",
  ],
  "Pendampingan Khusus Anak": [
    "damping",
    "Anak berkenalan dengan dokter",
    "Anak berlatih menyikat gigi dengan model",
    "Perkenalan",
    "Latihan",
  ],
};
export const categories = serviceCategories.map((service) => ({
  service,
  items: service.treatments.map((name) => {
    const [id, before, after, first = "Sebelum", second = "Sesudah"] = examples[name];
    return {
      id,
      name,
      isPlaceholder: true,
      photos: [before, after].map((alt, i) => ({
        src: `/images/treatments/${id}-${i}.webp`,
        alt,
        label: i ? second : first,
      })),
    };
  }),
}));
