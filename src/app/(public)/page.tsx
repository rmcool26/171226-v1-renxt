import type { Metadata } from "next";
import { RenxtHomepage } from "@/components/renxt-homepage";

export const metadata: Metadata = {
  title: "Renxt | Know the asset. Understand the interest.",
  description: "Explore property listings and review the property information, contractual interest, supporting documents and risks behind each opportunity.",
};

export default function HomePage() {
  return <RenxtHomepage />;
}
