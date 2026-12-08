export type CategoryLot = {
  id: string;
  name: string;
  forms: readonly string[];
  note: string;
  latin?: string;
};

export type CategoryLotBook = {
  formsLine: string;
  lots: readonly CategoryLot[];
};

export const categoryLotBooks: Partial<Record<string, CategoryLotBook>> = {
  "roots-and-flowers": {
    formsLine: "Whole · Sliced · Powder · Oleoresin on request",
    lots: [
      {
        id: "turmeric",
        name: "Turmeric",
        latin: "Curcuma longa",
        forms: ["Fingers", "Powder", "Ground"],
        note: "Colour and curcumin specified to your card — not blended to hide a weak harvest.",
      },
      {
        id: "ginger",
        name: "Ginger",
        latin: "Zingiber officinale",
        forms: ["Whole", "Sliced", "Powder"],
        note: "Fibrous heat with clean dryness for food and beverage lines.",
      },
      {
        id: "garlic",
        name: "Garlic",
        latin: "Allium sativum",
        forms: ["Flakes", "Granules", "Powder"],
        note: "Dehydrated forms with moisture declared before quote.",
      },
      {
        id: "saffron",
        name: "Saffron",
        latin: "Crocus sativus",
        forms: ["Threads", "Powder"],
        note: "Florals graded by colour and stigma length for premium buyers.",
      },
      {
        id: "mace",
        name: "Mace",
        latin: "Myristica fragrans",
        forms: ["Whole blade", "Ground"],
        note: "Warm, sweet lace around nutmeg — specified whole or milled.",
      },
    ],
  },
  fruit: {
    formsLine: "Whole · Sliced · Powder · Paste",
    lots: [
      {
        id: "tamarind",
        name: "Tamarind",
        latin: "Tamarindus indica",
        forms: ["Block", "Paste", "Powder"],
        note: "Sour backbone for sauces and chutneys — seed content agreed up front.",
      },
      {
        id: "amchur",
        name: "Amchur (dried mango)",
        latin: "Mangifera indica",
        forms: ["Powder", "Slices"],
        note: "Bright acid without liquid — popular in snack and masala lines.",
      },
      {
        id: "citrus-peel",
        name: "Citrus peel",
        forms: ["Orange", "Lemon", "Dried zest"],
        note: "Oils protected through careful drying for bakery and beverage use.",
      },
      {
        id: "raisins",
        name: "Raisins & dried fruit",
        forms: ["Golden", "Sultana", "Custom"],
        note: "Sun-dried fruit notes for confectionery and cereal inclusions.",
      },
    ],
  },
  "berries-and-pods": {
    formsLine: "Whole · Crushed · Ground",
    lots: [
      {
        id: "black-pepper",
        name: "Black pepper",
        latin: "Piper nigrum",
        forms: ["Whole", "Crushed", "Powder"],
        note: "Bold, clean heat — density and volatile oil quoted per lot.",
      },
      {
        id: "green-cardamom",
        name: "Green cardamom",
        latin: "Elettaria cardamomum",
        forms: ["Pods", "Seeds", "Powder"],
        note: "Small pods with a long memory — buyers specify by calibre.",
      },
      {
        id: "black-cardamom",
        name: "Black cardamom",
        latin: "Amomum subulatum",
        forms: ["Pods", "Powder"],
        note: "Smoky depth for braises and garam blends.",
      },
      {
        id: "cloves",
        name: "Cloves",
        latin: "Syzygium aromaticum",
        forms: ["Whole", "Ground"],
        note: "High eugenol lots sorted for pharma and food grade.",
      },
      {
        id: "nutmeg",
        name: "Nutmeg",
        latin: "Myristica fragrans",
        forms: ["Whole", "Broken", "Powder"],
        note: "Warm spice with oil content declared on the COA.",
      },
    ],
  },
  "spice-blends": {
    formsLine: "Retail · Food service · Bulk totes",
    lots: [
      {
        id: "garam-masala",
        name: "Garam masala",
        forms: ["Fine grind", "Coarse", "Custom heat"],
        note: "House toast profile — recipe sheet shared under NDA when needed.",
      },
      {
        id: "kitchen-masala",
        name: "Kitchen masala",
        forms: ["Medium", "Hot", "Mild"],
        note: "Everyday base for manufacturing and QSR lines.",
      },
      {
        id: "tandoori",
        name: "Tandoori blend",
        forms: ["Marinade", "Rub", "Salt-reduced"],
        note: "Colour and chilli level matched to your market.",
      },
      {
        id: "curry-powder",
        name: "Curry powder",
        forms: ["Madras", "Mild", "Custom"],
        note: "Turmeric-forward or aromatic — specified on enquiry.",
      },
      {
        id: "custom-blend",
        name: "Custom blend",
        forms: ["Recipe match", "Clean label"],
        note: "Send your target flavour or incumbent spec — we mill to match.",
      },
    ],
  },
  flours: {
    formsLine: "Bagged · Bulk · Container loads",
    lots: [
      {
        id: "wheat-flour",
        name: "Wheat flour",
        forms: ["Atta", "Maida", "Semolina"],
        note: "Protein and ash declared for noodle and bakery mills.",
      },
      {
        id: "rice-flour",
        name: "Rice flour",
        forms: ["Fine", "Coarse", "Glutinous"],
        note: "Grind size matched to extrusion or confectionery use.",
      },
      {
        id: "besan",
        name: "Besan (chickpea flour)",
        forms: ["Fine", "Coarse"],
        note: "Stable colour and low fibre for snack coatings.",
      },
      {
        id: "millet-flour",
        name: "Millet flour",
        forms: ["Bajra", "Ragi", "Jowar"],
        note: "Ancient grains milled to agreed moisture.",
      },
      {
        id: "multigrain",
        name: "Multigrain flour",
        forms: ["7-grain", "Custom mix"],
        note: "Blend sheets with origins available for export docs.",
      },
    ],
  },
  cereals: {
    formsLine: "Raw · Parboiled · Steam · Sella",
    lots: [
      {
        id: "basmati",
        name: "Basmati rice",
        latin: "Oryza sativa",
        forms: ["Extra long", "Steam", "Sella"],
        note: "Length, aroma, and cook integrity — the three things buyers ask for.",
      },
      {
        id: "brown-rice",
        name: "Brown rice",
        forms: ["Long grain", "Medium"],
        note: "Bran intact with agreed brokens percentage.",
      },
      {
        id: "black-rice",
        name: "Black rice",
        forms: ["Whole", "Broken sorted"],
        note: "Anthocyanin-rich lots for premium retail packs.",
      },
      {
        id: "ragi",
        name: "Ragi (finger millet)",
        forms: ["Whole", "Flour"],
        note: "Millet for wellness and infant food programmes.",
      },
      {
        id: "bajra",
        name: "Bajra (pearl millet)",
        forms: ["Whole", "Dehulled"],
        note: "Clean grain for flour mills and bird feed specs.",
      },
    ],
  },
  seeds: {
    formsLine: "Whole · Split · Ground",
    lots: [
      {
        id: "coriander",
        name: "Coriander",
        latin: "Coriandrum sativum",
        forms: ["Whole", "Split", "Ground"],
        note: "Citrus lift in a seed. A common opening enquiry for milling and food-manufacturing lines.",
      },
      {
        id: "cumin",
        name: "Cumin",
        latin: "Cuminum cyminum",
        forms: ["Whole", "Ground"],
        note: "Low, toasted bass note. Asked for whole for tempering or already on the mill.",
      },
      {
        id: "fennel",
        name: "Fennel",
        latin: "Foeniculum vulgare",
        forms: ["Whole", "Ground"],
        note: "Sweet anise without loud perfume. Clean for tea and bakery lines.",
      },
      {
        id: "mustard",
        name: "Mustard",
        latin: "Brassica juncea",
        forms: ["Whole", "Yellow", "Black"],
        note: "Sharp heat in small size. Picked by colour and oil content.",
      },
      {
        id: "fenugreek",
        name: "Fenugreek",
        latin: "Trigonella foenum-graecum",
        forms: ["Whole", "Ground"],
        note: "Bitter-sweet backbone for masalas. Lots specified by moisture and bitterness.",
      },
    ],
  },
};

export function getCategoryLotBook(slug: string): CategoryLotBook {
  const book = categoryLotBooks[slug];
  if (book) return book;

  return {
    formsLine: "Whole · Ground · Custom",
    lots: [
      {
        id: "range",
        name: "Category range",
        forms: ["Bulk", "Bagged"],
        note: "Lot lines for this chapter are being added. Send your enquiry and we will share grades and forms.",
      },
    ],
  };
}