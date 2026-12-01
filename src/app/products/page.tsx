import type { Metadata } from "next";
import { LotBookIndex } from "@/components/products/LotBookIndex";

export const metadata: Metadata = {
  title: "The lot book",
  description:
    "Seven HBX chapters — seeds, roots, fruit, pods, blends, flours, and cereals. Open a folio for lots and forms.",
};

export default function ProductsPage() {
  return <LotBookIndex />;
}