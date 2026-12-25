import type { Metadata, Viewport } from "next";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://bloomgard.co"),
  // Ink icon for light browser chrome, white icon for dark; ink is the default where media is ignored.
  icons: {
    icon: [
      { url: "/icon-light.png", type: "image/png", sizes: "512x512" },
      { url: "/icon-light.png", type: "image/png", sizes: "512x512", media: "(prefers-color-scheme: light)" },
      { url: "/icon-dark.png", type: "image/png", sizes: "512x512", media: "(prefers-color-scheme: dark)" },
    ],
    apple: "/apple-icon.png",
  },
  title: {
    default: "Bloomgard",
    template: "%s · Bloomgard",
  },
  description:
    "Bloomgard is a Mumbai-based AI company building AI systems for the infrastructure economies run on: enterprise, energy, data, quantum and finance.",
  openGraph: {
    title: "Bloomgard",
    description: "AI for the systems that run the world. Built in Mumbai.",
    url: "https://bloomgard.co",
    siteName: "Bloomgard",
    images: [
      {
        url: "https://bloomgard.co/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Bloomgard",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#1a1a1a" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-sans">
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
