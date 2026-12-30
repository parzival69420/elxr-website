import type { Metadata, Viewport } from "next";
import { meta } from "@/lib/content";
import "./globals.css";
import "./theme.css";
import "./cyber.css";
import "./after-hours.css";


export const metadata: Metadata = {
  metadataBase: new URL("https://www.elxrnetwork.com"),
  title: meta.title,
  description: meta.description,
  openGraph: {
    title: meta.title,
    description: meta.ogDescription,
    type: "website",
    images: [{url: "/elxr-share.png", width:1200, height:630, alt:"ELXR Creative | New York & New Jersey"}],
    siteName: "ELXR Creative",
  },
  twitter: {
    card: "summary_large_image",
    images: ["/elxr-share.png"],
    title: meta.title,
    description: meta.ogDescription,
  },
};

export const viewport: Viewport = {
  themeColor: "#030508",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head><link rel="preload" href="/elxr.svg" as="image" /><link rel="preload" href="/fonts/Satoshi-Variable.woff2" as="font" type="font/woff2" crossOrigin="anonymous" /></head>
      <body>{children}</body>
    </html>
  );
}
