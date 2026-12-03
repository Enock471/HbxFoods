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