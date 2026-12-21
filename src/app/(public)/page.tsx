import type { Metadata } from "next";
import { InvestmentAtlasHome } from "@/components/investment-atlas-home";

export const metadata: Metadata = {
  title: "Renxt | Explore Property. Understand the Interest.",
  description:
    "Explore UAE property opportunities and examine the asset, contractual interest, terms and supporting documents before deciding whether to proceed.",
};

export default function HomePage() {
  return <InvestmentAtlasHome />;
}
