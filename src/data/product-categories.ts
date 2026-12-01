import { productImageLayout } from "@/data/product-images";

export type ProductCategory = {
  slug: string;
  label: string;
  shortDescription: string;
  /** Expected path: `public/products/categories/{slug}/cover.jpg` */
  image: string;
};

export const productCategories: ProductCategory[] = [
  {
    slug: "seeds",
    label: "Seeds",
    shortDescription: "Coriander, cumin, fennel, and whole seed aromatics.",
    image: productImageLayout.categoryCover("seeds"),
  },
  {
    slug: "roots-and-flowers",
    label: "Roots & Flowers",
    shortDescription: "Turmeric, ginger, saffron, and delicate florals.",
    image: productImageLayout.categoryCover("roots-and-flowers"),
  },
  {
    slug: "fruit",
    label: "Fruit",
    shortDescription: "Citrus peel, tamarind, and sun-dried fruit notes.",
    image: productImageLayout.categoryCover("fruit"),
  },
  {
    slug: "berries-and-pods",
    label: "Berries & Pods",
    shortDescription: "Peppercorns, cardamom, vanilla, and aromatic pods.",
    image: productImageLayout.categoryCover("berries-and-pods"),
  },
  {
    slug: "spice-blends",
    label: "Spice Blends",
    shortDescription: "House-crafted masalas and finishing blends.",
    image: productImageLayout.categoryCover("spice-blends"),
  },
  {
    slug: "flours",
    label: "Flours",
    shortDescription: "Rice, wheat, millet, multigrain and chickpea flours.",
    image: productImageLayout.categoryCover("flours"),
  },
  {
    slug: "cereals",
    label: "Cereals",
    shortDescription: "Basmati, black and brown rice, ragi, bajra and whole grains.",
    image: productImageLayout.categoryCover("cereals"),
  },
];

export const productCategorySlugs = productCategories.map((c) => c.slug);

export function getCategoryBySlug(slug: string): ProductCategory | undefined {
  return productCategories.find((c) => c.slug === slug);
}