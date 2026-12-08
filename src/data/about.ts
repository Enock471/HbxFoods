export const krSupplyChain = {
  name: "KR Supply Chain",
  url: "https://www.krsupplychain.com/",
  location: "USA",
  tagline: "One-stop logistics & warehousing",
} as const;

export const aboutPrologue = {
  kicker: "Prologue",
  chapter: "00",
  headline: "From farm to your doorstep, not your pantry.",
  aside:
    "HBX works business-to-business only. We source, grade, and pack in India; trusted partners move the freight when your lane runs through the Americas, UK, or UAE.",
} as const;

export const farmToBuyerStations = [
  {
    id: "field",
    mark: "India",
    title: "Named at origin",
    copy: "Growers and growing regions stay attached to the lot. You are not buying an anonymous sack.",
  },
  {
    id: "lot",
    mark: "HBX",
    title: "Graded as one house",
    copy: "Moisture, colour, and cleanliness are decided before storage and mill on one disciplined floor.",
  },
  {
    id: "steel",
    mark: "Export",
    title: "Documented for the box",
    copy: "Bags leave labelled with the paperwork your distributor expects: invoice, packing, and phytosanitary support on request.",
  },
  {
    id: "lane",
    mark: "KR",
    title: "Handed to your lane",
    copy: "When destination is the US, UK, or UAE, KR Supply Chain carries road, air, ocean, and warehouse legs with transparent tracking.",
  },
] as const;

export const spiceStewardship = [
  {
    id: "nose",
    title: "Volatiles protected",
    copy: "Whole seeds and delicate florals are moved quickly through cleaning and milling so aroma is a specification, not a pleasant accident.",
  },
  {
    id: "colour",
    title: "Colour as grade",
    copy: "Turmeric, chilli, and paprika lines are sorted against agreed colour cards. Powder is not blended to hide a weak harvest.",
  },
  {
    id: "moisture",
    title: "Moisture before math",
    copy: "We quote on declared moisture and purity. The numbers you approve are the numbers that ship.",
  },
] as const;