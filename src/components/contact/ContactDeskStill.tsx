"use client";

import Image from "next/image";
import { useState } from "react";
import { ContactImagePlaceholder } from "@/components/contact/ContactImagePlaceholder";
import { cn } from "@/lib/cn";

const deskImageSrc = "/contact/desk-still.jpg";

type ContactDeskStillProps = {
  className?: string;
};

export function ContactDeskStill({ className }: ContactDeskStillProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <ContactImagePlaceholder
        suggestedPath="contact/desk-still.jpg"
        label="Sample seal & scale"
        className={className}
      />
    );
  }

  return (
    <div
      className={cn(
        "clip-arch relative aspect-4/5 overflow-hidden bg-ink",
        className,
      )}
    >
      <Image
        src={deskImageSrc}
        alt="Spice samples and grading at the export desk"
        fill
        sizes="8rem"
        className="object-cover"
        onError={() => setFailed(true)}
      />
    </div>
  );
}