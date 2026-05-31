import shirtWhite from "@/assets/p-shirt-white.jpg";
import shirtBlue from "@/assets/p-shirt-blue.jpg";
import tshirtBlack from "@/assets/p-tshirt-black.jpg";
import trousersBeige from "@/assets/p-trousers-beige.jpg";
import pantsNavy from "@/assets/p-pants-navy.jpg";
import womenDress from "@/assets/p-women-dress.jpg";
import womenTop from "@/assets/p-women-top.jpg";
import handbagBlack from "@/assets/p-handbag-black.jpg";
import ladiesbagTan from "@/assets/p-ladiesbag-tan.jpg";
import watchGold from "@/assets/p-watch-gold.jpg";
import sunglasses from "@/assets/p-sunglasses.jpg";
import beltBrown from "@/assets/p-belt-brown.jpg";

export type ProductType =
  | "shirts"
  | "tshirts"
  | "trousers"
  | "pants"
  | "bags"
  | "accessories";

export type Gender = "men" | "women" | "unisex";

export type Product = {
  id: string;
  name: string;
  type: ProductType;
  gender: Gender;
  price: number;
  oldPrice?: number;
  image: string;
  images: string[];
  description: string;
  sizes: string[];
  colors: string[];
  stock: number;
  rating: number;
  reviewCount: number;
  featured?: boolean;
  bestSeller?: boolean;
  newArrival?: boolean;
};

const APPAREL_SIZES = ["S", "M", "L", "XL", "XXL"];

export const products: Product[] = [
  {
    id: "exp-001",
    name: "Classic White Oxford Shirt",
    type: "shirts",
    gender: "men",
    price: 3490,
    oldPrice: 4290,
    image: shirtWhite,
    images: [shirtWhite, shirtBlue],
    description:
      "A timeless white Oxford shirt cut from breathable premium cotton. Tailored fit with a structured collar — effortless from desk to dinner.",
    sizes: APPAREL_SIZES,
    colors: ["White", "Sky Blue"],
    stock: 24,
    rating: 4.7,
    reviewCount: 128,
    featured: true,
    bestSeller: true,
  },
  {
    id: "exp-002",
    name: "Sky Blue Casual Shirt",
    type: "shirts",
    gender: "men",
    price: 2990,
    image: shirtBlue,
    images: [shirtBlue, shirtWhite],
    description:
      "Lightweight short-sleeve shirt in soft sky blue. Button-down collar and a relaxed everyday fit for warm days.",
    sizes: APPAREL_SIZES,
    colors: ["Sky Blue", "White"],
    stock: 18,
    rating: 4.5,
    reviewCount: 86,
    newArrival: true,
  },
  {
    id: "exp-003",
    name: "Essential Black Crew Tee",
    type: "tshirts",
    gender: "men",
    price: 1490,
    oldPrice: 1990,
    image: tshirtBlack,
    images: [tshirtBlack],
    description:
      "The everyday black t-shirt, upgraded. Heavyweight combed cotton with a clean crew neck that keeps its shape wash after wash.",
    sizes: APPAREL_SIZES,
    colors: ["Black", "White", "Grey"],
    stock: 60,
    rating: 4.8,
    reviewCount: 240,
    featured: true,
    bestSeller: true,
  },
  {
    id: "exp-004",
    name: "Tailored Beige Chinos",
    type: "trousers",
    gender: "men",
    price: 3990,
    image: trousersBeige,
    images: [trousersBeige, pantsNavy],
    description:
      "Smart beige chinos in a slim-straight cut. Stretch cotton twill that moves with you and keeps a sharp line.",
    sizes: ["30", "32", "34", "36", "38"],
    colors: ["Beige", "Navy", "Grey"],
    stock: 22,
    rating: 4.6,
    reviewCount: 74,
    featured: true,
  },
  {
    id: "exp-005",
    name: "Navy Formal Trousers",
    type: "pants",
    gender: "men",
    price: 4290,
    oldPrice: 4990,
    image: pantsNavy,
    images: [pantsNavy, trousersBeige],
    description:
      "Pleated navy formal trousers with a tailored drape. The dependable choice for office and occasion alike.",
    sizes: ["30", "32", "34", "36", "38"],
    colors: ["Navy", "Black"],
    stock: 16,
    rating: 4.5,
    reviewCount: 52,
    bestSeller: true,
  },
  {
    id: "exp-006",
    name: "Midnight Black Midi Dress",
    type: "shirts",
    gender: "women",
    price: 5490,
    oldPrice: 6990,
    image: womenDress,
    images: [womenDress, womenTop],
    description:
      "A sleek black midi dress with a flattering A-line silhouette. Fluid jersey that drapes beautifully day to night.",
    sizes: APPAREL_SIZES,
    colors: ["Black"],
    stock: 14,
    rating: 4.9,
    reviewCount: 165,
    featured: true,
    bestSeller: true,
    newArrival: true,
  },
  {
    id: "exp-007",
    name: "Cream Silk Blouse",
    type: "shirts",
    gender: "women",
    price: 3790,
    image: womenTop,
    images: [womenTop, womenDress],
    description:
      "A soft cream blouse with a subtle sheen. Cap sleeves and a neat collar make it endlessly versatile.",
    sizes: APPAREL_SIZES,
    colors: ["Cream", "White"],
    stock: 20,
    rating: 4.6,
    reviewCount: 91,
    newArrival: true,
  },
  {
    id: "exp-008",
    name: "Structured Black Tote",
    type: "bags",
    gender: "women",
    price: 6490,
    oldPrice: 7990,
    image: handbagBlack,
    images: [handbagBlack, ladiesbagTan],
    description:
      "A roomy black leather tote with clean lines. Fits your laptop, planner and the essentials — built to last.",
    sizes: ["One Size"],
    colors: ["Black", "Tan"],
    stock: 12,
    rating: 4.8,
    reviewCount: 143,
    featured: true,
    bestSeller: true,
  },
  {
    id: "exp-009",
    name: "Tan Crossbody Bag",
    type: "bags",
    gender: "women",
    price: 4990,
    image: ladiesbagTan,
    images: [ladiesbagTan, handbagBlack],
    description:
      "A compact tan crossbody with warm gold hardware and an adjustable strap. Light, elegant, go-anywhere.",
    sizes: ["One Size"],
    colors: ["Tan", "Black"],
    stock: 17,
    rating: 4.7,
    reviewCount: 98,
    newArrival: true,
  },
  {
    id: "exp-010",
    name: "Gold Classic Wristwatch",
    type: "accessories",
    gender: "unisex",
    price: 7990,
    oldPrice: 9990,
    image: watchGold,
    images: [watchGold, sunglasses],
    description:
      "A gold-tone wristwatch with a deep black dial. Quietly luxurious — the finishing touch to any look.",
    sizes: ["One Size"],
    colors: ["Gold"],
    stock: 9,
    rating: 4.9,
    reviewCount: 210,
    featured: true,
    bestSeller: true,
  },
  {
    id: "exp-011",
    name: "Matte Black Sunglasses",
    type: "accessories",
    gender: "unisex",
    price: 2490,
    image: sunglasses,
    images: [sunglasses, watchGold],
    description:
      "Lightweight acetate frames with UV400 lenses. A clean, classic shape that suits everyone.",
    sizes: ["One Size"],
    colors: ["Black"],
    stock: 30,
    rating: 4.4,
    reviewCount: 64,
    newArrival: true,
  },
  {
    id: "exp-012",
    name: "Brown Leather Belt",
    type: "accessories",
    gender: "men",
    price: 1990,
    oldPrice: 2490,
    image: beltBrown,
    images: [beltBrown],
    description:
      "Full-grain brown leather belt with a brushed buckle. Ages beautifully and pairs with everything.",
    sizes: ["32", "34", "36", "38", "40"],
    colors: ["Brown", "Black"],
    stock: 26,
    rating: 4.5,
    reviewCount: 57,
  },
  {
    id: "exp-013",
    name: "Slim Fit Grey Shirt",
    type: "shirts",
    gender: "men",
    price: 3290,
    image: shirtWhite,
    images: [shirtWhite],
    description:
      "A versatile slim-fit shirt in soft grey-touched cotton. Sharp enough for meetings, easy enough for weekends.",
    sizes: APPAREL_SIZES,
    colors: ["Grey", "White"],
    stock: 0,
    rating: 4.3,
    reviewCount: 41,
  },
  {
    id: "exp-014",
    name: "Premium White Tee",
    type: "tshirts",
    gender: "women",
    price: 1290,
    image: tshirtBlack,
    images: [tshirtBlack],
    description:
      "An everyday essential tee in a soft, breathable knit. Relaxed fit that layers perfectly.",
    sizes: APPAREL_SIZES,
    colors: ["White", "Black"],
    stock: 44,
    rating: 4.6,
    reviewCount: 119,
    newArrival: true,
  },
  {
    id: "exp-015",
    name: "Grey Wool Trousers",
    type: "trousers",
    gender: "men",
    price: 4490,
    image: trousersBeige,
    images: [trousersBeige],
    description:
      "Mid-grey wool-blend trousers with a tailored taper. A wardrobe foundation that elevates any outfit.",
    sizes: ["30", "32", "34", "36", "38"],
    colors: ["Grey", "Charcoal"],
    stock: 13,
    rating: 4.5,
    reviewCount: 38,
  },
  {
    id: "exp-016",
    name: "Black Slim Pants",
    type: "pants",
    gender: "women",
    price: 3690,
    oldPrice: 4290,
    image: pantsNavy,
    images: [pantsNavy],
    description:
      "Sleek black slim-fit pants with a touch of stretch. Polished comfort from morning to evening.",
    sizes: APPAREL_SIZES,
    colors: ["Black"],
    stock: 19,
    rating: 4.6,
    reviewCount: 72,
    bestSeller: true,
  },
  {
    id: "exp-017",
    name: "Everyday Black Handbag",
    type: "bags",
    gender: "women",
    price: 5490,
    image: handbagBlack,
    images: [handbagBlack],
    description:
      "A refined black handbag with a clean silhouette and soft-touch leather. The one you reach for daily.",
    sizes: ["One Size"],
    colors: ["Black"],
    stock: 15,
    rating: 4.7,
    reviewCount: 88,
  },
  {
    id: "exp-018",
    name: "Gold-Tone Dress Watch",
    type: "accessories",
    gender: "women",
    price: 6990,
    image: watchGold,
    images: [watchGold],
    description:
      "An elegant gold-tone watch with a slim case. Understated shine for everyday wear.",
    sizes: ["One Size"],
    colors: ["Gold"],
    stock: 11,
    rating: 4.8,
    reviewCount: 76,
  },
];

export function getProduct(id: string) {
  return products.find((p) => p.id === id);
}

export function getRelated(product: Product, count = 4) {
  return products
    .filter((p) => p.id !== product.id && (p.type === product.type || p.gender === product.gender))
    .slice(0, count);
}

export const featuredProducts = products.filter((p) => p.featured);
export const bestSellers = products.filter((p) => p.bestSeller);
export const newArrivals = products.filter((p) => p.newArrival);

export const allColors = Array.from(new Set(products.flatMap((p) => p.colors))).sort();
export const allSizes = Array.from(new Set(products.flatMap((p) => p.sizes))).sort();
