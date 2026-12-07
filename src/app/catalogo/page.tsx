import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { CatalogExplorer } from "@/components/catalog-explorer";
import { ArrowUpRightIcon, SunIcon, TruckIcon } from "@/components/icons";
import { catalogStats } from "@/lib/products";

export const metadata: Metadata = {
  title: "Catálogo",
  description:
    "Explora dormitorio, cocina y menaje, decoración, organización, baño y más. Busca por nombre, filtra por categoría y descubre ofertas.",
};

export default function CatalogoPage() {
  return (
    <>
      <section className="catalog-hero">
        <div className="container catalog-hero__inner">
          <nav className="breadcrumb" aria-label="Ruta de navegación">
            <Link href="/">Inicio</Link>
            <span aria-hidden="true">/</span>
            <span>Catálogo</span>
          </nav>

          <div className="catalog-hero__grid">
            <div>
              <p className="eyebrow eyebrow--light">
                <span className="eyebrow__line" />
                Encuentra tu próximo favorito
              </p>
              <h1>
                Todo para tu <em>hogar.</em>
              </h1>
              <p>
                Busca, filtra y descubre entre cientos de productos para cada rincón de tu casa.
                Los precios y la compra se completan en nuestra tienda oficial.
              </p>
            </div>

            <div className="catalog-hero__stats">
              <div>
                <strong>{catalogStats.total.toLocaleString("es-CL")}</strong>
                <span>productos</span>
              </div>
              <div>
                <strong>{catalogStats.categories}</strong>
                <span>categorías</span>
              </div>
              <div>
                <strong>Hasta -{catalogStats.maxDiscount}%</strong>
                <span>en ofertas</span>
              </div>
              <div className="catalog-hero__stats-note">
                <TruckIcon />
                <span>Despacho a todo Chile</span>
              </div>
            </div>
          </div>

          <div className="catalog-hero__actions">
            <Link className="button button--primary" href="#catalogo">
              Buscar productos
              <ArrowUpRightIcon />
            </Link>
            <Link className="button button--ghost" href="/catalogo/?ofertas=1">
              <SunIcon />
              Ver solo ofertas
            </Link>
          </div>
        </div>
      </section>

      <section className="section section--cream catalog-section" id="catalogo">
        <div className="container">
          <Suspense fallback={null}>
            <CatalogExplorer />
          </Suspense>
        </div>
      </section>
    </>
  );
}
