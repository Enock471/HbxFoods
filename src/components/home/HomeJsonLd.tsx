import { contactInfo } from "@/data/contact";

const siteUrl = "https://hbxfoods.com";

export function HomeJsonLd() {
  const payload = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "HBX Foods",
    url: siteUrl,
    description:
      "Premium spices, blends and grains from India for wholesale and export buyers.",
    email: contactInfo.emails[0],
    telephone: contactInfo.whatsapp.display,
    areaServed: "Worldwide",
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(payload) }}
    />
  );
}