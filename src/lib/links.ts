import { brandProfile } from "../data/heygiData";
import type { Branch, ServiceCategory } from "../types/clinic";

export function buildGoogleMapsUrl(branch: Branch): string {
  if (
    branch.googleMapsUrl?.startsWith(
      "https://www.google.com/maps/search/?api=1&query=",
    )
  ) {
    return branch.googleMapsUrl;
  }
  const address = `${branch.streetAddress}, ${branch.region}, Jawa Barat ${branch.postalCode}`;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
}

export function buildWhatsAppUrl(
  branch?: Branch,
  service?: ServiceCategory,
): string | null {
  const number = branch?.whatsappNumber ?? brandProfile.centralWhatsappNumber;
  if (!number || !/^628\d{7,12}$/.test(number)) return null;

  const treatment = service ? ` untuk ${service.waPromptLabel}` : "";
  const location = branch ? ` di cabang ${branch.name}` : "";
  const message = `Halo Mindoc, saya ingin menanyakan jadwal reservasi${treatment}${location}. Terima kasih.`;
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}
