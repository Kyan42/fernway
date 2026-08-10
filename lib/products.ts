export interface Product {
  id: string;
  name: string;
  latin: string;
  priceCents: number;
  emoji: string;
}

export const products: Product[] = [
  {
    id: "monstera",
    name: "Monstera",
    latin: "Monstera deliciosa",
    priceCents: 3800,
    emoji: "🪴",
  },
  {
    id: "snake-plant",
    name: "Snake Plant",
    latin: "Dracaena trifasciata",
    priceCents: 2400,
    emoji: "🌱",
  },
  {
    id: "fiddle-leaf",
    name: "Fiddle Leaf Fig",
    latin: "Ficus lyrata",
    priceCents: 5200,
    emoji: "🌳",
  },
  {
    id: "pothos",
    name: "Golden Pothos",
    latin: "Epipremnum aureum",
    priceCents: 1800,
    emoji: "🍃",
  },
  {
    id: "boston-fern",
    name: "Boston Fern",
    latin: "Nephrolepis exaltata",
    priceCents: 2200,
    emoji: "🌿",
  },
  {
    id: "zz-plant",
    name: "ZZ Plant",
    latin: "Zamioculcas zamiifolia",
    priceCents: 2900,
    emoji: "🪴",
  },
  {
    id: "calathea",
    name: "Calathea",
    latin: "Calathea orbifolia",
    priceCents: 3400,
    emoji: "🌱",
  },
  {
    id: "string-of-pearls",
    name: "String of Pearls",
    latin: "Curio rowleyanus",
    priceCents: 1600,
    emoji: "🫛",
  },
];

export function getProduct(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}
