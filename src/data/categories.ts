export type Category = {
  slug: string;
  label: string;
  shortLabel: string;
  description: string;
};

export const CATEGORIES: Category[] = [
  {
    slug: "dormitorio",
    label: "Dormitorio",
    shortLabel: "Dormitorio",
    description: "Sábanas, cojines y texturas para descansar mejor.",
  },
  {
    slug: "cocina",
    label: "Cocina y menaje",
    shortLabel: "Cocina",
    description: "Lo que necesitas para cocinar, servir y compartir.",
  },
  {
    slug: "decoracion",
    label: "Decoración",
    shortLabel: "Decoración",
    description: "Detalles que cambian la energía de cada espacio.",
  },
  {
    slug: "organizacion",
    label: "Organización",
    shortLabel: "Organización",
    description: "Orden que se ve bien y hace la vida más simple.",
  },
  {
    slug: "bano",
    label: "Baño",
    shortLabel: "Baño",
    description: "Toallas y accesorios para tu ritual de cada día.",
  },
  {
    slug: "escolar",
    label: "Escolar y oficina",
    shortLabel: "Escolar",
    description: "Todo listo para aprender, crear y trabajar.",
  },
  {
    slug: "electrohogar",
    label: "Electrohogar",
    shortLabel: "Electrohogar",
    description: "Tecnología cotidiana que te facilita la vida.",
  },
  {
    slug: "aire-libre",
    label: "Aire libre",
    shortLabel: "Aire libre",
    description: "Botellas, termos y accesorios para salir.",
  },
  {
    slug: "tecnologia",
    label: "Tecnología",
    shortLabel: "Tecnología",
    description: "Cables, soportes y audio para estar conectado.",
  },
  {
    slug: "fiestas",
    label: "Fiestas y Navidad",
    shortLabel: "Fiestas",
    description: "Celebra con adornos y detalles para cada ocasión.",
  },
  {
    slug: "juguetes",
    label: "Juguetes",
    shortLabel: "Juguetes",
    description: "Juego, imaginación y regalos que se disfrutan.",
  },
  {
    slug: "mascotas",
    label: "Mascotas",
    shortLabel: "Mascotas",
    description: "Pequeños cuidados para los que también son familia.",
  },
  {
    slug: "accesorios",
    label: "Accesorios",
    shortLabel: "Accesorios",
    description: "Complementos para tu día a día.",
  },
  {
    slug: "limpieza",
    label: "Limpieza",
    shortLabel: "Limpieza",
    description: "Todo para mantener tu hogar fresco y ordenado.",
  },
  {
    slug: "belleza",
    label: "Belleza y cuidado",
    shortLabel: "Belleza",
    description: "Rutinas y cuidados para sentirte bien.",
  },
  {
    slug: "otros",
    label: "Otros",
    shortLabel: "Otros",
    description: "Más favoritos para tu hogar.",
  },
];

export const CATEGORY_MAP = new Map(CATEGORIES.map((category) => [category.slug, category]));

export const NAV_CATEGORIES = ["dormitorio", "cocina", "decoracion", "organizacion"] as const;

export const HOME_CATEGORIES = [
  "dormitorio",
  "cocina",
  "decoracion",
  "organizacion",
  "bano",
  "escolar",
] as const;

export function categoryLabel(slug: string): string {
  return CATEGORY_MAP.get(slug)?.label ?? "Otros";
}

export function categoryHref(slug?: string): string {
  return slug ? `/catalogo/?categoria=${encodeURIComponent(slug)}` : "/catalogo/";
}
