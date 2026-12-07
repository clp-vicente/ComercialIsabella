import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRightIcon, TruckIcon } from "@/components/icons";
import { ProductCard } from "@/components/product-card";
import { categoryLabel } from "@/data/categories";
import { formatPrice, products, sizedImage } from "@/lib/products";

type ProductPageProps = {
  params: Promise<{ id: string }>;
};

export function generateStaticParams() {
  return products.map((product) => ({ id: product.id }));
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { id } = await params;
  const product = products.find((item) => item.id === id);

  if (!product) {
    return { title: "Producto no encontrado" };
  }

  return {
    title: product.name,
    description:
      product.description?.slice(0, 155) ??
      `${product.name} a ${formatPrice(product.price)} en Comercializadora Isabella.`,
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params;
  const product = products.find((item) => item.id === id);

  if (!product) {
    notFound();
  }

  const related = products
    .filter((item) => item.category === product.category && item.id !== product.id)
    .slice(0, 4);

  return (
    <>
      <section className="section section--cream">
        <div className="container">
          <nav className="breadcrumb" aria-label="Ruta de navegación" style={{ marginBottom: "2rem" }}>
            <Link href="/">Inicio</Link>
            <span aria-hidden="true">/</span>
            <Link href="/catalogo/">Catálogo</Link>
            <span aria-hidden="true">/</span>
            <Link href={`/catalogo/?categoria=${product.category}`}>
              {categoryLabel(product.category)}
            </Link>
            <span aria-hidden="true">/</span>
            <span>{product.name}</span>
          </nav>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: "2.5rem",
              alignItems: "start",
            }}
          >
            <div
              style={{
                position: "relative",
                background: "#fff",
                borderRadius: "1rem",
                overflow: "hidden",
                border: "1px solid rgba(0, 0, 0, 0.08)",
              }}
            >
              {product.discount > 0 && (
                <span className="product-card__badge" style={{ top: "1rem", left: "1rem" }}>
                  -{product.discount}%
                </span>
              )}
              <img
                src={sizedImage(product.image, 900)}
                alt={product.name}
                width={900}
                height={900}
                style={{ width: "100%", height: "auto", display: "block", objectFit: "cover" }}
              />
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
              <span className="product-card__category">{categoryLabel(product.category)}</span>
              <h1 style={{ fontSize: "clamp(1.75rem, 3vw, 2.5rem)", lineHeight: 1.15, margin: 0 }}>
                {product.name}
              </h1>

              <div className="product-card__prices" style={{ fontSize: "1.5rem", gap: "0.75rem" }}>
                <strong>{formatPrice(product.price)}</strong>
                {product.discount > 0 && (
                  <span style={{ fontSize: "1.1rem" }}>{formatPrice(product.oldPrice)}</span>
                )}
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", opacity: 0.85 }}>
                <TruckIcon width={20} height={20} style={{ flexShrink: 0 }} />
                <span>Despacho a todo Chile</span>
              </div>

              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", marginTop: "0.5rem" }}>
                <a
                  className="button button--primary"
                  href={product.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Comprar producto
                  <ArrowUpRightIcon />
                </a>
                <Link className="button button--ghost" href="/catalogo/">
                  Volver al catálogo
                </Link>
              </div>

              {product.description && (
                <div
                  style={{
                    marginTop: "1rem",
                    paddingTop: "1.25rem",
                    borderTop: "1px solid rgba(0, 0, 0, 0.1)",
                    lineHeight: 1.65,
                  }}
                >
                  <h2 style={{ fontSize: "1.1rem", marginBottom: "0.5rem" }}>Descripción</h2>
                  <p style={{ margin: 0, whiteSpace: "pre-line" }}>{product.description}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section">
          <div className="container">
            <h2 style={{ marginBottom: "1.5rem" }}>Productos relacionados</h2>
            <div className="product-grid">
              {related.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
