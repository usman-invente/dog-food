import type { Product } from "@shared/api";

export const products: Product[] = [
  {
    id: "df-royal-1",
    name: "Royal Canin Medium Adult",
    brand: "Royal Canin",
    description:
      "Balanced dry food for medium breed adult dogs to support digestive health and shiny coats.",
    price: 39.99,
    image:
      "https://images.unsplash.com/photo-1543852786-1cf6624b9987?auto=format&fit=crop&w=1200&q=80",
    rating: 4.6,
    reviews: 312,
    weight: "4 kg",
    category: "Dry Food",
    tags: ["adult", "balanced", "digestive"],
  },
  {
    id: "df-orijen-1",
    name: "Orijen Original Grain-Free",
    brand: "Orijen",
    description:
      "High-protein grain-free recipe with free-run chicken and turkey, wild-caught fish.",
    price: 64.99,
    image:
      "https://images.unsplash.com/photo-1517849845537-4d257902454a?auto=format&fit=crop&w=1200&q=80",
    rating: 4.8,
    reviews: 185,
    weight: "2 kg",
    category: "Dry Food",
    tags: ["grain-free", "high-protein"],
  },
  {
    id: "wf-hills-1",
    name: "Hill's Science Diet Chicken Stew",
    brand: "Hill's",
    description:
      "Savory wet food stew with chicken and vegetables, gentle on stomachs.",
    price: 3.49,
    image:
      "https://images.squarespace-cdn.com/content/v1/54822a56e4b0b30bd821480c/45ed8ecf-0bb2-4e34-8fcf-624db47c43c8/Golden+Retrievers+dans+pet+care.jpeg",
    rating: 4.4,
    reviews: 98,
    weight: "354 g can",
    category: "Wet Food",
    tags: ["stew", "sensitive"],
  },
  {
    id: "tr-blue-1",
    name: "Blue Buffalo Wilderness Biscuits",
    brand: "Blue Buffalo",
    description:
      "Crunchy grain-free treats with real chicken, ideal for training and rewards.",
    price: 7.99,
    image:
      "https://images.unsplash.com/photo-1518717758536-85ae29035b6d?auto=format&fit=crop&w=1200&q=80",
    rating: 4.7,
    reviews: 427,
    weight: "340 g",
    category: "Treats",
    tags: ["training", "grain-free"],
  },
  {
    id: "sp-omega-1",
    name: "Omega-3 Skin & Coat Soft Chews",
    brand: "PawVita",
    description:
      "Supplement soft chews supporting skin, coat, and joint health with fish oil.",
    price: 19.99,
    image:
      "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=1200&q=80",
    rating: 4.5,
    reviews: 156,
    weight: "120 chews",
    category: "Supplements",
    tags: ["omega-3", "skin-coat"],
  },
  {
    id: "wf-zoe-1",
    name: "Zoe Gourmet Beef Chunks",
    brand: "Zoe",
    description: "Gourmet wet food with tender beef chunks in gravy, irresistible taste.",
    price: 2.99,
    image:
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=80",
    rating: 4.2,
    reviews: 64,
    weight: "300 g can",
    category: "Wet Food",
    tags: ["gourmet"],
  },
  {
    id: "df-acana-1",
    name: "ACANA Light & Fit",
    brand: "ACANA",
    description:
      "Dry food crafted for weight management with premium animal ingredients and fiber.",
    price: 52.99,
    image:
      "https://images.unsplash.com/photo-1517423440428-a5a00ad493e8?auto=format&fit=crop&w=1200&q=80",
    rating: 4.6,
    reviews: 121,
    weight: "2 kg",
    category: "Dry Food",
    tags: ["light", "fit", "weight"],
  },
  {
    id: "tr-greenies-1",
    name: "Greenies Dental Treats",
    brand: "Greenies",
    description: "Dental treats that clean teeth and freshen breath with a chewy texture.",
    price: 14.99,
    image:
      "https://images.unsplash.com/photo-1518791841217-8f162f1e1131?auto=format&fit=crop&w=1200&q=80",
    rating: 4.9,
    reviews: 982,
    weight: "12 treats",
    category: "Treats",
    tags: ["dental", "fresh-breath"],
  },
];

export const categories = [
  { name: "Dry Food", slug: "dry-food" },
  { name: "Wet Food", slug: "wet-food" },
  { name: "Treats", slug: "treats" },
  { name: "Supplements", slug: "supplements" },
] as const;
