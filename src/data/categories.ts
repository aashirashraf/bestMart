import catMen from "@/assets/cat-men.jpg";
import catWomen from "@/assets/cat-women.jpg";
import catShirts from "@/assets/cat-shirts.jpg";
import catTrousers from "@/assets/cat-trousers.jpg";
import catBags from "@/assets/cat-bags.jpg";
import catAccessories from "@/assets/cat-accessories.jpg";

export type CategoryDef = {
  slug: string;
  name: string;
  tagline: string;
  image: string;
  /** Which product field this tile filters on */
  kind: "gender" | "type";
};

export const categories: CategoryDef[] = [
  { slug: "men", name: "Men", tagline: "Sharp everyday essentials", image: catMen, kind: "gender" },
  { slug: "women", name: "Women", tagline: "Elegant modern staples", image: catWomen, kind: "gender" },
  { slug: "shirts", name: "Shirts", tagline: "Crisp & tailored", image: catShirts, kind: "type" },
  { slug: "trousers", name: "Trousers", tagline: "Refined tailoring", image: catTrousers, kind: "type" },
  { slug: "bags", name: "Bags", tagline: "Carry it in style", image: catBags, kind: "type" },
  { slug: "accessories", name: "Accessories", tagline: "Finishing touches", image: catAccessories, kind: "type" },
];

export function getCategory(slug: string) {
  return categories.find((c) => c.slug === slug);
}
