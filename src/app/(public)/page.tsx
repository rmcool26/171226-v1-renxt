import type { Metadata } from "next";
import { RenxtHomepage } from "@/components/renxt-homepage";

export const metadata: Metadata = {
  title: "Renxt | Property Investment Marketplace",
  description: "Explore tokenized-property opportunities and review the asset, contractual interest, available information and risks before deciding what to do next.",
};

export default function HomePage() {
  return <RenxtHomepage />;
}
