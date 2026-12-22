import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Renxt | Property Investment Marketplace",
    template: "%s | Renxt",
  },
  description:
    "Explore property opportunities and review the asset, contractual interest, financial information and documents made available for each listing.",
  applicationName: "Renxt",
  openGraph: {
    title: "Renxt | Property Investment Marketplace",
    description:
      "Explore property opportunities and review the asset, contractual interest, financial information and documents made available for each listing.",
    siteName: "Renxt",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Renxt | Property Investment Marketplace",
    description:
      "Explore property opportunities and review the asset, contractual interest, financial information and documents made available for each listing.",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#F5F3EC",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
