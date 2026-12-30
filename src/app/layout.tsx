import type { Metadata } from "next";
import "@fontsource-variable/bricolage-grotesque/index.css";
import "@fontsource-variable/plus-jakarta-sans/index.css";
import "@fontsource-variable/jetbrains-mono/index.css";
import "./globals.css";
import { seo } from "../data/heygiData";
import { siteUrl } from "../lib/seo";
import { Shell } from "./interactive";

export const metadata: Metadata = {
  ...seo,
  robots: siteUrl ? undefined : { index: false, follow: false },
  ...(siteUrl && {
    metadataBase: new URL(siteUrl),
    alternates: { canonical: siteUrl },
    openGraph: {
      ...seo,
      url: siteUrl,
      locale: "id_ID",
      images: [{ url: "/og/og-image.jpg", width: 1200, height: 630 }],
    },
  }),
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body>
        <Shell>{children}</Shell>
      </body>
    </html>
  );
}

