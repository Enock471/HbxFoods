export type ExportLaneHub = {
  id: string;
  label: string;
  region: string;
  officeTitle: string;
  addressLines: readonly string[];
  phones?: readonly string[];
  detail: string;
  lat: number;
  lng: number;
};

export const exportLaneHubs = {
  india: {
    id: "india",
    label: "Mohali",
    region: "Punjab, India",
    officeTitle: "India (main office)",
    addressLines: [
      "5th Floor Continental Tower",
      "Sector 74 Mohali, Punjab — 160071",
    ],
    phones: ["+91 90560-03331", "+91 77175-75257"],
    detail: "Sourcing, grading, and export packing from our Mohali floor.",
    lat: 30.7046,
    lng: 76.7179,
  },
  usa: {
    id: "usa",
    label: "USA",
    region: "Salem, Oregon",
    officeTitle: "United States",
    addressLines: ["820 Jackwood St SE", "Salem, OR 97306"],
    phones: ["+1 (541) 395-3999", "+1 (343) 435-7620"],
    detail:
      "North American desk — forwarding and bonded storage with KR Supply Chain.",
    lat: 44.9237,
    lng: -123.0431,
  },
  uae: {
    id: "uae",
    label: "UAE",
    region: "Sharjah",
    officeTitle: "United Arab Emirates",
    addressLines: ["Sharjah Media City", "Sharjah, UAE"],
    detail: "Gulf desk — regional coordination and re-export lanes.",
    lat: 25.3145,
    lng: 55.5192,
  },
  uk: {
    id: "uk",
    label: "UK",
    region: "London",
    officeTitle: "United Kingdom",
    addressLines: ["Stewart Close, Kingsbury", "London NW9 8AJ"],
    detail: "UK desk — warehousing and clearance with KR Supply Chain.",
    lat: 51.5846,
    lng: -0.2806,
  },
} as const satisfies Record<string, ExportLaneHub>;

export const exportLaneHubList = [
  exportLaneHubs.india,
  exportLaneHubs.uk,
  exportLaneHubs.usa,
  exportLaneHubs.uae,
] as const;

export const exportLaneCaption = {
  eyebrow: "Trade lanes",
  title: "From our floor to your market",
  lead: "Satellite map with gold export lanes from Mohali to the UK, USA, and UAE — lanes stay locked on each country when you drag or zoom.",
} as const;

export const exportLaneMapView = {
  center: { lat: 28, lng: 24 },
  zoom: 3,
  minZoom: 2,
  maxZoom: 9,
  restriction: {
    north: 72,
    south: -40,
    west: -130,
    east: 110,
  },
} as const;

/** Default Share → Embed satellite view (no API key). */
export const defaultGoogleMapsEmbedSrc =
  "https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d52132009.22541577!2d-20.340954637495834!3d25.390278341131463!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e1!3m2!1sen!2sin!4v1796248343777!5m2!1sen!2sin";