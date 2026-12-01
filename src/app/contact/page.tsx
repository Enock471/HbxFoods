import type { Metadata } from "next";
import { Suspense } from "react";
import { ContactDesk } from "@/components/contact/ContactDesk";
import { ContactDeskLoader } from "@/components/contact/ContactDeskLoader";

export const metadata: Metadata = {
  title: "Send a quote brief",
  description:
    "Request a written quote from HBX Foods for wholesale spices, seeds, flours, and grains. Send product, quantity, and destination — or reach the desk by email or WhatsApp.",
};

export default function ContactPage() {
  return (
    <Suspense fallback={<ContactDesk />}>
      <ContactDeskLoader />
    </Suspense>
  );
}