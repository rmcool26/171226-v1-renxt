import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Renxt | UAE Property Marketplace",
    template: "%s | Renxt",
  },
  description:
    "Explore UAE property categories and understand the contractual interest, documents, costs and risks behind each opportunity.",
  applicationName: "Renxt",
  openGraph: {
    title: "Renxt | UAE Property Marketplace",
    description:
      "Explore property listings reviewed by Renxt, review the information available for each property and check a public transaction record by Transaction ID.",
    siteName: "Renxt",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Renxt | Property Marketplace",
    description:
      "Explore property listings reviewed by Renxt, review the information available for each property and check a public transaction record by Transaction ID.",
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