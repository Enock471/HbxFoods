import type { Metadata } from "next";
import { Suspense } from "react";
import { AboutPrologue } from "@/components/about/AboutPrologue";

export const metadata: Metadata = {
  title: "About · Prologue",
  description:
    "HBX Foods — B2B spices and grains from India. Farm-to-buyer traceability, careful milling, KR Supply Chain logistics, and a structured quote brief.",
};

export default function AboutPage() {
  return (
    <Suspense fallback={null}>
      <AboutPrologue />
    </Suspense>
  );
}