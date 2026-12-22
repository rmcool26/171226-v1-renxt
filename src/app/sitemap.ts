import type { MetadataRoute } from "next";

const publicRoutes = [
  "/",
  "/properties",
  "/how-it-works",
  "/investment-model",
  "/trust",
  "/faqs",
  "/contact",
  "/list-your-property",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;
  if (!siteUrl) return [];

  return publicRoutes.map((route) => ({
    url: new URL(route, siteUrl).toString(),
    changeFrequency: "monthly",
    priority: route === "/" ? 1 : route === "/properties" ? 0.9 : 0.6,
  }));
}
