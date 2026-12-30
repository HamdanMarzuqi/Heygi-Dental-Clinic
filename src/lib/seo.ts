import { brandProfile, branches, doctors } from "../data/heygiData";

function productionRoot() {
  const value = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!value || !URL.canParse(value)) return undefined;
  const url = new URL(value);
  if (
    url.protocol !== "https:" ||
    !url.hostname.includes(".") ||
    url.username ||
    url.password
  ) {
    return undefined;
  }
  return `${url.origin}/`;
}

export const siteUrl = productionRoot();

export function clinicGraph() {
  const organizationId = `${siteUrl ?? ""}#organization`;
  const founder = doctors.find(
    (doctor) => doctor.isFounder && doctor.status === "verified",
  );
  const { name, foundedYear, socials } = brandProfile;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": organizationId,
        name,
        url: siteUrl,
        foundingDate: String(foundedYear),
        founder: founder
          ? { "@type": "Person", name: founder.name }
          : undefined,
        sameAs: [socials.instagramUrl, socials.tiktokUrl],
      },
      ...branches.map((branch) => ({
        "@type": "Dentist",
        "@id": `${siteUrl ?? ""}#${branch.slug}`,
        name: `${name} ${branch.name}`,
        parentOrganization: { "@id": organizationId },
        address: {
          "@type": "PostalAddress",
          streetAddress: branch.streetAddress,
          addressLocality: branch.region,
          addressRegion: "Jawa Barat",
          postalCode: branch.postalCode,
          addressCountry: "ID",
        },
        openingHoursSpecification: {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
            "Sunday",
          ],
          opens: branch.openingHours.opens,
          closes: branch.openingHours.closes,
        },
      })),
    ],
  };
}
