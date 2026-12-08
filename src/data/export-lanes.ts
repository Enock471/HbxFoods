export type ExportLaneHub = {
  id: string;
  label: string;
  region: string;
  officeTitle: string;
  addressLines: readonly string[];
  phones?: readonly string[];
  detail: string;
  /** WGS84 — matches `mapQuery` geocode for markers and pan. */
  lat: number;
  lng: number;
  /** Full address string for Google embed red pin (no API key). */
  mapQuery: string;
  mapZoom: number;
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
    lat: 30.711306,
    lng: 76.688869,
    mapQuery:
      "Continental Tower, E-237AA, Phase 8B, Industrial Area, Sector 74, Mohali, Punjab 160071, India",
    mapZoom: 17,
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
    lat: 44.8784367,
    lng: -123.0399361,
    mapQuery: "820 Jackwood St SE, Salem, OR 97306, USA",
    mapZoom: 17,
  },
  uae: {
    id: "uae",
    label: "UAE",
    region: "Sharjah",
    officeTitle: "United Arab Emirates",
    addressLines: ["Sharjah Media City", "Sharjah, UAE"],
    detail: "Gulf desk — regional coordination and re-export lanes.",
    lat: 25.2784456,
    lng: 55.6782898,
    mapQuery: "Sharjah Media City, Sharjah, United Arab Emirates",
    mapZoom: 16,
  },
  uk: {
    id: "uk",
    label: "UK",
    region: "London",
    officeTitle: "United Kingdom",
    addressLines: ["Stewart Close, Kingsbury", "London NW9 8AJ"],
    detail: "UK desk — warehousing and clearance with KR Supply Chain.",
    lat: 51.579977,
    lng: -0.26508,
    mapQuery: "Stewart Close, Kingsbury, London NW9 8AJ, United Kingdom",
    mapZoom: 17,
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