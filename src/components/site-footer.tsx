import Link from "next/link";
import { ArrowUpRightIcon, HeartHandsIcon, SparkIcon, TruckIcon } from "@/components/icons";
import { CATEGORIES, categoryHref } from "@/data/categories";
import { catalogStats } from "@/lib/products";

const FOOTER_CATEGORIES = [
  "dormitorio",
  "cocina",
  "decoracion",
  "organizacion",
  "bano",
  "escolar",
];

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container footer__top">
        <div className="footer__brand">
          <Link href="/" aria-label="Comercializadora Isabella, ir al inicio">
            <img
              src="/logos/logo-comercial-isabella-dark.svg"
              alt="Comercializadora Isabella — Productos para el hogar"
              width={858}
              height={151}
              loading="lazy"
            />
          </Link>
          <p>
            Una selección de productos para hacer de tu casa un lugar más cómodo, bonito y tuyo.
          </p>
          <a
            className="footer__store"
            href="https://comercialisabella.cl/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Visitar tienda oficial
            <ArrowUpRightIcon />
          </a>
        </div>

        <div className="footer__col">
          <h2>Explorar</h2>
          <ul>
            <li>
              <Link href="/">Inicio</Link>
            </li>
            <li>
              <Link href="/catalogo/">Catálogo completo</Link>
            </li>
            <li>
              <Link href="/catalogo/?ofertas=1">Ofertas</Link>
            </li>
            <li>
              <Link href="/catalogo/?categoria=dormitorio">Dormitorio</Link>
            </li>
            <li>
              <Link href="/catalogo/?categoria=cocina">Cocina y menaje</Link>
            </li>
          </ul>
        </div>

        <div className="footer__col">
          <h2>Categorías</h2>
          <ul>
            {FOOTER_CATEGORIES.map((slug) => {
              const category = CATEGORIES.find((item) => item.slug === slug);
              if (!category) return null;
              return (
                <li key={slug}>
                  <Link href={categoryHref(slug)}>{category.label}</Link>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="footer__col footer__promise">
          <h2>La promesa Isabella</h2>
          <div className="footer__promise-item">
            <TruckIcon />
            <div>
              <strong>Despacho a todo Chile</strong>
              <p>Según disponibilidad y destino.</p>
            </div>
          </div>
          <div className="footer__promise-item">
            <HeartHandsIcon />
            <div>
              <strong>Atención cercana</strong>
              <p>Estamos para ayudarte a elegir.</p>
            </div>
          </div>
          <div className="footer__promise-item">
            <SparkIcon />
            <div>
              <strong>{catalogStats.total.toLocaleString("es-CL")} productos</strong>
              <p>Ideas que inspiran tu hogar.</p>
            </div>
          </div>
        </div>
      </div>

      <div className="container footer__bottom">
        <p>© {year} Comercializadora Isabella. Productos para el hogar.</p>
        <p>Precios y disponibilidad sujetos a la tienda oficial.</p>
      </div>
    </footer>
  );
}
