export type BranchId =
  "haurgeulis" | "arjawinangun" | "jatiwangi" | "karangampel" | "subang";

export type ServiceCategoryId =
  | "dasar-pencegahan"
  | "estetika"
  | "ortodonti"
  | "bedah-mulut"
  | "prostodonsia"
  | "gigi-anak";

export type GalleryGroup = "clinic" | "care";

export type PhotoAspect = "4/3" | "4/5" | "16/10";

export type DataStatus = "verified" | "tbd" | "placeholder";

export interface MediaAsset {
  src: string;
  alt: string;
  width: number;
  height: number;
  aspect: PhotoAspect;
  isPlaceholder: boolean;
  creditLabel?: string;
}

export interface BrandProfile {
  name: string;
  tagline: string;
  subtitle: string;
  patientNickname: string;
  teamNickname: string;
  adminNickname: string;
  foundedYear: number;
  uniformHoursLabel: string; // '09.00–21.00 WIB'
  openDaysLabel: string;
  socials: {
    instagramHandle: string; // '@heygi.dental'
    instagramUrl: string;
    tiktokHandle: string;
    tiktokUrl: string;
  };
  centralWhatsappNumber: string | null;
}

export interface Branch {
  id: BranchId;
  indexLabel: string;
  slug: BranchId;
  name: string;
  region: string;
  streetAddress: string;
  postalCode: string;
  openingHours: {
    days: "Monday–Sunday";
    opens: "09:00";
    closes: "21:00";
    display: "09.00–21.00 WIB";
  };
  minTreatmentRooms: number; // Fakta klien: >= 2 ruang tindakan per cabang
  whatsappNumber: string | null;
  photo: { src: string; isPlaceholder: boolean };
  verifiedReviewsUrl: string | null;
  googleMapsUrl: string | null;
  googleMapsEmbedUrl: string | null;
  coordinates: {
    lat: number;
    lng: number;
  } | null;
  dataStatus: "verified";
}

export interface ServiceCategory {
  id: ServiceCategoryId;
  indexLabel: string;
  slug: ServiceCategoryId;
  title: string;
  summary: string;
  treatments: string[];
  waPromptLabel: string;
}

export interface DoctorProfile {
  id: string;
  name: string;
  role: string;
  credentials?: string;
  bio: string;
  branchIds: BranchId[];
  isFounder?: boolean;
  photo: MediaAsset | null;
  status: DataStatus;
}

export interface GalleryPhoto {
  id: string;
  group: GalleryGroup;
  caption: string;
  asset: MediaAsset;
}

export interface MilestoneItem {
  year: string;
  title: string;
  description: string;
}

export interface CoreValueItem {
  id: string;
  indexLabel: string;
  title: string;
  description: string;
}

export interface TestimonialItem {
  id: string;
  authorName: string;
  authorRole?: string;
  branchId: BranchId;
  rating: 1 | 2 | 3 | 4 | 5;
  quote: string;
  source: "google-maps" | "direct-patient";
  verified: boolean;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}
