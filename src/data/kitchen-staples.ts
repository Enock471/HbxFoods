import { heroSlides } from "@/data/heroSlides";
import { productCategories } from "@/data/product-categories";
import { productImageLayout } from "@/data/product-images";

export type KitchenStaple = {
  id: string;
  name: string;
  latin: string;
  forms: readonly string[];
  note: string;
  categorySlug: string;
  coverSrc: string;
  fallbackSrc: string;
};

function stapleImagery(slug: string, fallbackIndex: number) {
  const category = productCategories.find((item) => item.slug === slug);
  return {
    coverSrc: category?.image ?? productImageLayout.categoryCover(slug),
    fallbackSrc: heroSlides[fallbackIndex % heroSlides.length].src,
  };
}

export const kitchenStaples: KitchenStaple[] = [
  {
    id: "turmeric",
    name: "Turmeric",
    latin: "Curcuma longa",
    forms: ["Fingers", "Powder", "Ground"],
    note: "The colour most kitchens reach for first — earthy, warm, and graded for bulk.",
    categorySlug: "roots-and-flowers",
    ...stapleImagery("roots-and-flowers", 0),
  },
  {
    id: "cumin",
    name: "Cumin",
    latin: "Cuminum cyminum",
    forms: ["Whole", "Ground"],
    note: "A seed with a low, toasted voice. Asked for whole, or already opened on the mill.",
    categorySlug: "seeds",
    ...stapleImagery("seeds", 3),
  },
  {
    id: "black-pepper",
    name: "Black pepper",
    latin: "Piper nigrum",
    forms: ["Whole", "Crushed", "Powder"],
    note: "The berry that finishes a plate. Bold, clean heat — never dusty.",
    categorySlug: "berries-and-pods",
    ...stapleImagery("berries-and-pods", 1),
  },
  {
    id: "cardamom",
    name: "Green cardamom",
    latin: "Elettaria cardamomum",
    forms: ["Pods", "Seeds", "Powder"],
    note: "Small pods, a long memory. The perfume buyers specify by name.",
    categorySlug: "berries-and-pods",
    ...stapleImagery("berries-and-pods", 4),
  },
  {
    id: "coriander",
    name: "Coriander",
    latin: "Coriandrum sativum",
    forms: ["Whole", "Split", "Powder"],
    note: "Citrus in a seed. A quiet staple that still has to be right.",
    categorySlug: "seeds",
    ...stapleImagery("seeds", 2),
  },
  {
    id: "basmati",
    name: "Basmati rice",
    latin: "Oryza sativa",
    forms: ["Extra long", "Steam", "Sella"],
    note: "Grain with a lineage. Length, aroma and a clean cook — the three things asked for.",
    categorySlug: "cereals",
    ...stapleImagery("cereals", 4),
  },
  {
    id: "masalas",
    name: "House masalas",
    latin: "Blended to the kitchen",
    forms: ["Garam", "Kitchen", "Finishing"],
    note: "Our own hand on the mill — blends that arrive ready for the pot.",
    categorySlug: "spice-blends",
    ...stapleImagery("spice-blends", 2),
  },
];