import type { Metadata } from "next";
import { Suspense } from "react";
import { ContactDesk } from "@/components/contact/ContactDesk";
import { ContactDeskLoader } from "@/components/contact/ContactDeskLoader";

export const metadata: Metadata = {
  title: "Open an enquiry",
  description:
    "Contact HBX Foods for wholesale spices, blends, and grains. Email, WhatsApp, or message with product, form, volume, and destination.",
};

export default function ContactPage() {
  return (
    <Suspense fallback={<ContactDesk />}>
      <ContactDeskLoader />
    </Suspense>
  );
}