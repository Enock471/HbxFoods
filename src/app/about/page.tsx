import type { Metadata } from "next";
import { AboutPrologue } from "@/components/about/AboutPrologue";

export const metadata: Metadata = {
  title: "About · Prologue",
  description:
    "HBX Foods — B2B spices and grains from India. Farm-to-buyer traceability, careful milling, and KR Supply Chain logistics to the US, UK, and UAE.",
};

export default function AboutPage() {
  return <AboutPrologue />;
}
