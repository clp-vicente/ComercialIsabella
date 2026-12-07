import { readFile, writeFile, mkdir } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const CSV_PATH = resolve(root, "scrap.csv");
const OUT_PATH = resolve(root, "src/data/products.json");

function parseCsv(text) {
  const rows = [];
  let row = [];
  let field = "";
  let quoted = false;

  for (let i = 0; i < text.length; i += 1) {
    const char = text[i];

    if (quoted) {
      if (char === '"') {
        if (text[i + 1] === '"') {
          field += '"';
          i += 1;
        } else {
          quoted = false;
        }
      } else {
        field += char;
      }
      continue;
    }

    if (char === '"') {
      quoted = true;
    } else if (char === ",") {
      row.push(field);
      field = "";
    } else if (char === "\n") {
      row.push(field.replace(/\r$/, ""));
      rows.push(row);
      row = [];
      field = "";
    } else {
      field += char;
    }
  }

  if (field.length > 0 || row.length > 0) {
    row.push(field.replace(/\r$/, ""));
    rows.push(row);
  }

  return rows;
}

function normalize(value) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function parsePrice(value) {
  const digits = String(value ?? "").replace(/\D/g, "");
  return digits ? Number.parseInt(digits, 10) : 0;
}

function sizedImage(url, size = 600) {
  if (!url) return "";
  return url.replace(/resize=\d+%2C\d+/i, `resize=${size}%2C${size}`);
}

const CATEGORY_RULES = [
  {
    slug: "fiestas",
    label: "Fiestas y Navidad",
    keywords: [
      "navidad",
      "navideno",
      "navidena",
      "fiestas patrias",
      "halloween",
      "cumpleanos",
      "globos",
      "guirnalda",
      "pesebre",
      "arbol de navidad",
      "adorno colgante",
      "disfraz",
      "cotillon",
      "cascanueces",
    ],
  },
  {
    slug: "juguetes",
    label: "Juguetes",
    keywords: [
      "juguete",
      "peluche",
      "muneca",
      "lego",
      "rompecabezas",
      "puzzle",
      "didactico",
      "bloques",
      "auto a control",
      "set de juego",
      "jugueteria",
    ],
  },
  {
    slug: "mascotas",
    label: "Mascotas",
    keywords: [
      "mascota",
      "perro",
      "gato",
      "arenero",
      "comedero para",
      "correa para",
      "cama para mascota",
      "juguete para perro",
      "juguete para gato",
    ],
  },
  {
    slug: "dormitorio",
    label: "Dormitorio",
    keywords: [
      "sabana",
      "sabanas",
      "funda",
      "almohada",
      "cojin",
      "quilt",
      "cubrecama",
      "colcha",
      "frazada",
      "manta",
      "edredon",
      "colchon",
      "plumon",
      "bajera",
      "cubre",
      "cama",
      "velador",
      "respaldo",
      "somier",
      "ropa de cama",
      "protector de colchon",
      "cubrecolchon",
      "cubrecolchones",
      "cortina blackout",
    ],
  },
  {
    slug: "bano",
    label: "Baño",
    keywords: [
      "toalla",
      "bano",
      "ducha",
      "jabonera",
      "dispensador",
      "cepillo de dientes",
      "bata",
      "tapete de bano",
      "set de bano",
      "escobilla",
      "portacepillo",
      "cortina de bano",
      "organizador de bano",
    ],
  },
  {
    slug: "tecnologia",
    label: "Tecnología",
    keywords: [
      "audifonos",
      "altavoz",
      "bluetooth",
      "cable",
      "cargador",
      "adaptador",
      "soporte de celular",
      "parlante",
      "mouse",
      "teclado",
      "usb",
      "power bank",
      "memoria",
      "hub",
      "tablet",
      "funda de celular",
      "reloj inteligente",
      "smartwatch",
      "gamer",
      "consola",
      "control inalambrico",
      "lampara de escritorio usb",
      "soporte de pared",
      "soporte para tv",
      "soporte para celular",
      "soporte magnetico",
      "foco",
    ],
  },
  {
    slug: "decoracion",
    label: "Decoración",
    keywords: [
      "lampara",
      "alfombra",
      "vela",
      "difusor",
      "florero",
      "maceta",
      "planta",
      "espejo",
      "reloj",
      "cuadro",
      "poster",
      "adorno",
      "figura",
      "cortina",
      "tapiz",
      "letrero",
      "luz led",
      "luces",
      "bandera",
      "velo",
      "bombilla",
      "cenicero",
      "portarretrato",
      "centro de mesa",
      "aroma",
      "home decor",
    ],
  },
  {
    slug: "organizacion",
    label: "Organización",
    keywords: [
      "organizador",
      "cesto",
      "canasto",
      "caja organizadora",
      "caja de almacenamiento",
      "gancho",
      "repisa",
      "estante",
      "perchero",
      "zapatera",
      "colgante organizador",
      "bolsa organizadora",
      "closet",
      "hermetico",
      "frasco",
    ],
  },
  {
    slug: "escolar",
    label: "Escolar y oficina",
    keywords: [
      "cuaderno",
      "lapiz",
      "lapices",
      "mochila",
      "papel",
      "pegamento",
      "tijera",
      "agenda",
      "libro",
      "marcador",
      "goma",
      "regla",
      "estuche",
      "block",
      "cartulina",
      "tempera",
      "acuarela",
      "crayon",
      "calculadora",
      "escritorio",
      "silla",
      "archivador",
      "carpeta",
      "sacapunta",
      "sacapuntas",
      "destacador",
      "plumon",
      "utiles",
      "set escolar",
      "lonchera",
      "plasticina",
      "manualidades",
      "hojas",
      "boligrafo",
      "pincel",
      "kit geometrico",
      "compas",
      "portaminas",
    ],
  },
  {
    slug: "cocina",
    label: "Cocina y menaje",
    keywords: [
      "olla",
      "sarten",
      "cacerola",
      "vaso",
      "copas",
      "copa",
      "taza",
      "plato",
      "bowl",
      "cubierto",
      "cuchillo",
      "tenedor",
      "cuchara",
      "tabla",
      "jarra",
      "hervidor",
      "batidora",
      "tostador",
      "licuadora",
      "cafetera",
      "freidora",
      "air fryer",
      "microondas",
      "horno",
      "utensilio",
      "espatula",
      "colador",
      "rallador",
      "abrelatas",
      "sacacorchos",
      "mantel",
      "servilleta",
      "recipiente",
      "hermetico",
      "contenedor",
      "conservadora",
      "especiero",
      "cocina",
      "menaje",
      "fuente",
      "bateria de cocina",
      "molde",
      "budinera",
      "tetera",
      "exprimidor",
      "picadora",
      "balanza de cocina",
      "delantal",
      "mug",
      "tazon",
      "shaker",
      "pincho",
      "decantador",
      "individual",
      "sandwichera",
      "arrocera",
      "wok",
      "paila",
      "molinillo",
      "porta fruta",
      "portafruta",
      "desayuno",
      "cupcake",
      "cuchilleria",
      "vajilla",
      "loza",
      "cazo",
      "parrillero",
      "parrilla",
      "donas",
      "porta snack",
      "snack",
    ],
  },
  {
    slug: "electrohogar",
    label: "Electrohogar",
    keywords: [
      "aspiradora",
      "aspirador",
      "robot barredor",
      "barredor",
      "ventilador",
      "calefactor",
      "purificador",
      "humidificador",
      "humificador",
      "secadora",
      "plancha",
      "maquina de coser",
      "calefaccion",
      "estufa",
      "freidora de aire",
      "olla electrica",
      "parrilla electrica",
      "dispensador de agua",
      "hidrolavadora",
      "termoventilador",
      "calentador",
    ],
  },
  {
    slug: "aire-libre",
    label: "Aire libre",
    keywords: [
      "botella",
      "termo",
      "camping",
      "carpa",
      "linterna",
      "cooler",
      "hielera",
      "paraguas",
      "bicicleta",
      "deporte",
      "yoga",
      "gimnasio",
      "mate",
      "neceser",
      "bolso",
      "mochila de viaje",
      "organizador de viaje",
      "maleta",
      "banano",
      "flotador",
      "piscina",
      "playa",
    ],
  },
  {
    slug: "belleza",
    label: "Belleza y cuidado",
    keywords: [
      "crema",
      "shampoo",
      "acondicionador",
      "jabon",
      "perfume",
      "maquillaje",
      "cepillo de pelo",
      "masajeador",
      "afeitadora",
      "secador de pelo",
      "cuidado personal",
      "espejo de aumento",
      "alisadora",
      "planchita",
      "depiladora",
      "cortadora de cabello",
      "recortadora",
    ],
  },
  {
    slug: "limpieza",
    label: "Limpieza",
    keywords: [
      "detergente",
      "limpiador",
      "cloro",
      "escoba",
      "trapero",
      "basura",
      "lavaloza",
      "suavizante",
      "esponja",
      "pano",
      "plumero",
      "desinfectante",
      "quitamanchas",
      "lavandina",
      "mopa",
      "trapeador",
    ],
  },
  {
    slug: "accesorios",
    label: "Accesorios",
    keywords: [
      "calcetin",
      "calcetines",
      "gorro",
      "billetera",
      "cinturon",
      "bufanda",
      "guante",
      "pantufla",
      "pantuflas",
      "bolsa reutilizable",
      "billetera",
      "corbata",
      "sombrero",
      "sandalia",
      "chalas",
      "crossbag",
      "bananero",
      "jockey",
      "gorra",
      "pasador",
    ],
  },
];

const CATEGORY_ORDER = [
  "dormitorio",
  "cocina",
  "decoracion",
  "organizacion",
  "bano",
  "escolar",
  "electrohogar",
  "aire-libre",
  "tecnologia",
  "juguetes",
  "fiestas",
  "mascotas",
  "belleza",
  "limpieza",
  "accesorios",
  "otros",
];

const OTHER_CATEGORY = { slug: "otros", label: "Otros" };

const matchers = new Map();

function keywordMatcher(keyword) {
  let matcher = matchers.get(keyword);
  if (!matcher) {
    const escaped = keyword.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    matcher = new RegExp(`(?:^|\\s)${escaped}(?:s|es)?(?=\\s|$)`);
    matchers.set(keyword, matcher);
  }
  return matcher;
}

function classify(name) {
  const text = ` ${normalize(name)} `;
  for (const rule of CATEGORY_RULES) {
    for (const keyword of rule.keywords) {
      if (keywordMatcher(keyword).test(text)) {
        return { slug: rule.slug, label: rule.label };
      }
    }
  }
  return OTHER_CATEGORY;
}

function cleanName(name) {
  return String(name ?? "")
    .replace(/\s+/g, " ")
    .replace(/\s*[|–-]\s*$/g, "")
    .trim();
}

async function main() {
  const raw = await readFile(CSV_PATH, "utf8");
  const rows = parseCsv(raw);

  const header = rows.shift()?.map((cell) => cell.replace(/^\uFEFF/, "").trim()) ?? [];
  const findIndex = (...names) => {
    for (const name of names) {
      const i = header.indexOf(name);
      if (i !== -1) return i;
    }
    return -1;
  };
  const index = {
    id: findIndex("id"),
    nombre: findIndex("nombre"),
    precio: findIndex("precio", "precio_normal"),
    precio_oferta: findIndex("precio_oferta", "precio_actual"),
    descripcion: findIndex("descripcion", "description"),
    url: findIndex("url"),
    imagen: findIndex("imagen"),
  };
  const missing = ["nombre", "precio", "url"].filter((column) => index[column] === -1);

  if (missing.length > 0) {
    throw new Error(`El CSV no incluye las columnas: ${missing.join(", ")}`);
  }

  const products = [];
  const seen = new Set();
  const categoryCounts = new Map();

  for (const row of rows) {
    if (!row || row.every((cell) => !cell.trim())) continue;

    const value = (column) => (index[column] === -1 ? "" : String(row[index[column]] ?? "").trim());
    const name = cleanName(value("nombre"));
    const regularPrice = parsePrice(value("precio"));
    const offerPrice = parsePrice(value("precio_oferta")) || regularPrice;
    const price = offerPrice || regularPrice;
    const oldPrice = regularPrice > price ? regularPrice : price;
    const description = value("descripcion");
    const url = value("url");
    const image = value("imagen");
    const csvId = value("id");

    if (!name || !url || !price || seen.has(url)) continue;
    if (normalize(name) === "producto de prueba") continue;
    if (image.includes("woocommerce-placeholder")) continue;
    seen.add(url);

    const category = classify(name);
    const comparePrice = oldPrice > price ? oldPrice : price;
    const discount = comparePrice > price ? Math.round((1 - price / comparePrice) * 100) : 0;

    categoryCounts.set(category.slug, (categoryCounts.get(category.slug) ?? 0) + 1);

    products.push({
      id: csvId || `p-${String(products.length + 1).padStart(4, "0")}`,
      name,
      price,
      oldPrice: comparePrice,
      discount,
      category: category.slug,
      categoryLabel: category.label,
      image: sizedImage(image, 600),
      url,
      ...(description ? { description } : {}),
    });
  }

  if (products.length === 0) {
    throw new Error("No se generaron productos desde el CSV.");
  }

  products.sort((a, b) => a.name.localeCompare(b.name, "es"));

  await mkdir(dirname(OUT_PATH), { recursive: true });
  const json = `[\n${products.map((product) => JSON.stringify(product)).join(",\n")}\n]\n`;
  await writeFile(OUT_PATH, json, "utf8");

  const summary = CATEGORY_ORDER.filter((slug) => categoryCounts.has(slug))
    .map((slug) => `${slug}: ${categoryCounts.get(slug)}`)
    .join(", ");

  console.log(`Catálogo generado: ${products.length} productos`);
  console.log(summary);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
