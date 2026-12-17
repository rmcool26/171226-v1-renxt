import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Renxt | Property Marketplace",
    template: "%s | Renxt",
  },
  description:
    "Explore property listings reviewed by Renxt, review the information available for each property and check a public transaction record by Transaction ID.",
  applicationName: "Renxt",
  robots: {
    index: false,
    follow: false,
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