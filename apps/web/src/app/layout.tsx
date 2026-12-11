import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { siteUrl } from "@/lib/config";
import "../styles/fonts.css";
import "../styles/reset.css";
import "../styles/storefront.css";
import "../styles/ribbon.css";
import "../styles/assortment.css";
import "../styles/why-makhana.css";
import "../styles/instagram.css";
import "../styles/wholesale.css";
import "../styles/wholesale-partners.css";
import "../styles/why-zirut.css";
import "../styles/dialogs.css";
import "../styles/quote-dialog.css";
import "../styles/site.css";

const description =
  "Explore Zirut Harvest makhana and makhana products from Bihar. Choose your pack, browse marketplaces and enquire about wholesale supply.";
export const metadata: Metadata = {
  metadataBase: siteUrl(),
  title: {
    default: "Zirut Harvest | Makhana from Bihar",
    template: "%s | Zirut Harvest",
  },
  description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    title: "Zirut Harvest | Makhana from Bihar",
    description,
    url: "/",
    siteName: "Zirut Harvest",
    locale: "en_IN",
    images: [
      {
        url: "/images/hero-packet.webp",
        alt: "Zirut Harvest Makhana 100 g packet",
      },
    ],
  },
  icons: { icon: "/images/brand.webp" },
};
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};
const theme =
  "try{var theme=JSON.parse(localStorage.getItem('zirut-theme'));if(theme==='light'||theme==='dark')document.documentElement.dataset.theme=theme}catch{}";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-IN" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: theme }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
