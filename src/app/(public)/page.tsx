import type { Metadata } from "next";
import { RenxtHomepage } from "@/components/renxt-homepage";

export const metadata: Metadata = {
  title: "Renxt | Real estate, in a new form.",
  description: "Explore property opportunities represented through digital tokens. Understand the asset, the interest behind each token and the terms that shape your investment.",
};

export default function HomePage() {
  return <RenxtHomepage />;
}
