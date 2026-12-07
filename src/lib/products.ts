import rawProducts from "@/data/products.json";
import { CATEGORIES } from "@/data/categories";

export type Product = {
  id: string;
  name: string;
  price: number;
  oldPrice: number;
  discount: number;
  category: string;
  categoryLabel: string;
  image: string;
  url: string;
  description?: string;
};

export const products = rawProducts as Product[];

const priceFormatter = new Intl.NumberFormat("es-CL", {
  style: "currency",
  currency: "CLP",
  maximumFractionDigits: 0,
});

export function formatPrice(value: number): string {
  return priceFormatter.format(value).replace(/\s/g, "");
}

export function normalizeText(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim();
}

export function sizedImage(url: string, size: number): string {
  return url.replace(/resize=\d+%2C\d+/i, `resize=${size}%2C${size}`);
}

export const searchIndex = products.map((product) => ({
  product,
  haystack: normalizeText(`${product.name} ${product.categoryLabel}`),
}));

const CATEGORY_IMAGE_TERMS: Record<string, string[]> = {
  dormitorio: ["aterciopeladas", "compose", "2 plazas", "verde"],
  cocina: ["cafetera electrica", "telefunken"],
  decoracion: ["aroma home gift set"],
  organizacion: ["especiero giratorio"],
  bano: ["set de toallas", "catalina"],
  escolar: ["cuaderno universitario", "marvel"],
};

const HERO_TERMS = ["alfombra tomisa", "140"];
const EDITORIAL_TERMS = ["aterciopeladas", "compose", "2 plazas", "verde"];

function findByTerms(terms: string[]): Product | undefined {
  const normalized = terms.map(normalizeText);
  return products.find((product) => {
    const haystack = normalizeText(product.name);
    return normalized.every((term) => haystack.includes(term));
  });
}

export const heroProduct = findByTerms(HERO_TERMS) ?? products[0];
export const editorialProduct = findByTerms(EDITORIAL_TERMS) ?? products[1];

const CHRISTMAS_PRODUCT_TERMS = [
  ["batidora", "black"],
  ["cafetera", "telefunken"],
  ["tostador", "doral"],
  ["aroma", "gift"],
];

export const christmasProducts: Product[] = (() => {
  const picked: Product[] = [];
  const used = new Set<string>();

  for (const terms of CHRISTMAS_PRODUCT_TERMS) {
    const product = findByTerms(terms);
    if (product && !used.has(product.id)) {
      picked.push(product);
      used.add(product.id);
    }
  }

  if (picked.length < 4) {
    const fallback = products
      .filter((product) => !used.has(product.id) && product.category !== "otros")
      .sort((a, b) => b.discount - a.discount || a.name.localeCompare(b.name, "es"));

    for (const product of fallback) {
      if (picked.length >= 4) break;
      picked.push(product);
      used.add(product.id);
    }
  }

  return picked.slice(0, 4);
})();

export const categoryImages: Record<string, Product | undefined> = Object.fromEntries(
  Object.entries(CATEGORY_IMAGE_TERMS).map(([slug, terms]) => [slug, findByTerms(terms)]),
);

const FEATURED_CATEGORIES = [
  "dormitorio",
  "cocina",
  "decoracion",
  "bano",
  "organizacion",
  "escolar",
  "aire-libre",
  "tecnologia",
];

export function getFeaturedProducts(limit = 8): Product[] {
  const picked: Product[] = [];
  const used = new Set<string>();

  for (const category of FEATURED_CATEGORIES) {
    const candidates = products
      .filter((product) => product.category === category && !used.has(product.id))
      .sort((a, b) => b.discount - a.discount || a.name.localeCompare(b.name, "es"));
    const product = candidates[0];
    if (product) {
      picked.push(product);
      used.add(product.id);
    }
    if (picked.length >= limit) break;
  }

  if (picked.length < limit) {
    for (const product of products) {
      if (picked.length >= limit) break;
      if (!used.has(product.id) && product.discount > 0) {
        picked.push(product);
        used.add(product.id);
      }
    }
  }

  return picked.slice(0, limit);
}

export function getOfferProducts(limit = 8, excludeIds: string[] = []): Product[] {
  const blocked = new Set(excludeIds);
  const discounted = products
    .filter((product) => product.discount >= 10 && !blocked.has(product.id))
    .sort((a, b) => b.discount - a.discount || a.price - b.price);

  const picked: Product[] = [];
  const used = new Set<string>();
  const categories = new Set<string>();

  for (const product of discounted) {
    if (categories.has(product.category)) continue;
    picked.push(product);
    used.add(product.id);
    categories.add(product.category);
    if (picked.length >= Math.min(limit, 6)) break;
  }

  for (const product of discounted) {
    if (picked.length >= limit) break;
    if (!used.has(product.id)) {
      picked.push(product);
      used.add(product.id);
    }
  }

  return picked.slice(0, limit);
}

export const categoryCounts = products.reduce<Record<string, number>>((counts, product) => {
  counts[product.category] = (counts[product.category] ?? 0) + 1;
  return counts;
}, {});

export const visibleCategories = CATEGORIES.filter((category) => (categoryCounts[category.slug] ?? 0) > 0);

export const catalogStats = {
  total: products.length,
  categories: visibleCategories.length,
  maxDiscount: products.reduce((max, product) => Math.max(max, product.discount), 0),
};
