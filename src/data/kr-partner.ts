import { krSupplyChain } from "@/data/about";

export { krSupplyChain };

export const krHomeTeaser = {
  eyebrow: "Partner lane",
  headline: "A clear hand-off to KR Supply Chain",
  lead: "HBX owns grading and export packing in India. When your buyer sits in the Americas, the UK, or the UAE, freight moves through KR with tracking you can share.",
  ctaAbout: "Read the full partnership story",
  ctaAboutHint: "Stations, stewardship, and export lanes on About",
  marketsLabel: "Western desks",
  markets: [
    {
      id: "usa",
      label: "USA",
      detail: "Forwarding and bonded storage",
      portImage: "/USAport.jpg",
      portAlt: "United States port and export lane",
    },
    {
      id: "uk",
      label: "UK",
      detail: "Warehousing and customs clearance",
      portImage: "/UKport.jpg",
      portAlt: "United Kingdom port and export lane",
    },
    {
      id: "uae",
      label: "UAE",
      detail: "Gulf desk and re-export lanes",
      portImage: "/UAEport.jpg",
      portAlt: "UAE port and export lane",
    },
  ],
} as const;

export const krAboutExtension = {
  intro:
    "You saw the hand-off on the home page. Here is how HBX and KR divide the work, station by station.",
} as const;

export const krPartnershipFull = {
  eyebrow: "Partner lane",
  headline: "A clear hand-off to KR Supply Chain",
  lead: "HBX owns the crop story through milling and export packing. When your freight needs a western logistics spine, we work with KR Supply Chain, a USA-based operator with thirty years of road, air, and ocean freight plus bonded warehousing.",
  bullets: [
    "Door-to-door forwarding with real-time tracking on international lanes",
    "Warehouse storage and quality-assured handling in the US, UK, and UAE offices",
    "Customs clearance and multimodal coordination so your buyer is not juggling brokers",
  ],
} as const;

export const krPartnerMedia = {
  image: "/Truck.jpg",
  imageAlt: "HBX export lane truck on the road",
} as const;