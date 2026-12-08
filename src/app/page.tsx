import type { Metadata } from "next";
import { CalledByName } from "@/components/home/CalledByName";
import { KrPartnerHandoff } from "@/components/home/KrPartnerHandoff";
import { ExportTrust } from "@/components/home/ExportTrust";
import { HarvestPath } from "@/components/home/HarvestPath";
import { HeroPreloadLinks } from "@/components/home/HeroPreloadLinks";
import { HeroSlideshow } from "@/components/home/HeroSlideshow";
import { HomeJsonLd } from "@/components/home/HomeJsonLd";
import { ProductRange } from "@/components/home/ProductRange";
import { QuoteBand } from "@/components/home/QuoteBand";

const siteDescription =
  "Premium spices, blends and grains from India. Traceable lots, export documentation, and wholesale supply for distributors and food businesses.";

export const metadata: Metadata = {
  title: { absolute: "HBX Foods · Spices & grains from India" },
  description: siteDescription,
  openGraph: {
    title: "HBX Foods",
    description: siteDescription,
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "HBX Foods",
    description: siteDescription,
  },
};

export default function HomePage() {
  return (
    <>
      <HeroPreloadLinks />
      <HomeJsonLd />
      <main className="flex-1">
        <HeroSlideshow />
        <KrPartnerHandoff />
        <ExportTrust />
        <HarvestPath />
        <ProductRange />
        <CalledByName />
        <QuoteBand />
      </main>
    </>
  );
}