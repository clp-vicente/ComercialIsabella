import Link from "next/link";
import {
  ArrowUpRightIcon,
  SparkIcon,
  StarIcon,
  SunIcon,
} from "@/components/icons";
import { categoryHref } from "@/data/categories";
import { formatPrice, sizedImage, type Product } from "@/lib/products";

type HomeHeroSlideProps = {
  product: Product;
  total: number;
};

type ProductSlideProps = {
  products: Product[];
};

export function HomeHeroSlide({ product, total }: HomeHeroSlideProps) {
  return (
    <section className="hero-slide hero-slide--home">
      <div className="container hero__grid">
        <div className="hero__copy">
          <p className="eyebrow eyebrow--light">
            <span className="eyebrow__line" />
            Tu hogar, tu lugar favorito
          </p>
          <h1>
            Los detalles que
            <br />
            <em>hacen hogar.</em>
          </h1>
          <p className="hero__text">
            Descubre esos pequeños y grandes favoritos que hacen tu día a día más bonito:
            texturas, aromas, utensilios y rincones pensados para ti.
          </p>
          <div className="hero__actions">
            <Link className="button button--primary" href="/catalogo/">
              Explorar productos
              <ArrowUpRightIcon />
            </Link>
            <Link className="button button--ghost" href="/catalogo/?ofertas=1">
              Ver ofertas
              <SunIcon />
            </Link>
          </div>
          <div className="hero__meta">
            <span>
              <strong>{total.toLocaleString("es-CL")}</strong> productos
            </span>
            <span className="hero__meta-dot" aria-hidden="true" />
            <span>Despacho a todo Chile</span>
          </div>
        </div>

        <div className="hero__media">
          <div className="hero__image-wrap">
            <img
              className="hero__image"
              src={sizedImage(product.image, 1200)}
              alt={`${product.name} — inspiración para tu living`}
              width={1200}
              height={1200}
              fetchPriority="high"
            />
          </div>

          <div className="hero__badge" aria-hidden="true">
            <span>HECHO PARA</span>
            <strong>sentirte</strong>
            <span>EN CASA</span>
            <SunIcon />
          </div>

          <div className="hero__note">
            <span className="hero__note-icon">
              <SparkIcon />
            </span>
            <div>
              <span>Inspiración para ti</span>
              <strong>Haz espacio para lo bonito</strong>
            </div>
            <Link
              href={categoryHref(product.category)}
              aria-label="Ver productos de decoración"
              className="hero__note-link"
            >
              <ArrowUpRightIcon />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ChristmasHeroSlide({ products }: ProductSlideProps) {
  return (
    <section className="hero-slide hero-slide--navidad">
      <div className="xmas-glow" aria-hidden="true" />
      <div className="container navidad">
        <div className="navidad__copy">
          <p className="eyebrow eyebrow--xmas">
            <StarIcon />
            Especial de Navidad
          </p>
          <span className="xmas-ribbon">
            <SparkIcon />
            Regalos que se sienten en casa
          </span>
          <h2>
            Esta Navidad, encuentra el <em>regalo perfecto.</em>
          </h2>
          <p className="navidad__text">
            Una selección de detalles para sorprender, compartir y llenar de magia cada rincón.
            Porque los mejores regalos son los que se disfrutan en casa.
          </p>
          <div className="navidad__actions">
            <Link className="button button--xmas" href="/catalogo/?ofertas=1">
              Encuentra tu regalo
              <ArrowUpRightIcon />
            </Link>
            <Link className="button button--xmas-ghost" href={categoryHref("fiestas")}>
              Decoración navideña
              <SparkIcon />
            </Link>
          </div>
          <p className="navidad__note">
            Despachos a todo Chile · Según disponibilidad y destino.
          </p>
        </div>

        <div className="navidad__gallery">
          <div className="navidad__seal" aria-hidden="true">
            <span>HECHO PARA</span>
            <strong>celebrar</strong>
            <span>EN CASA</span>
            <StarIcon />
          </div>
          <div className="navidad__grid">
            {products.slice(0, 4).map((product) => (
              <MiniProductCard product={product} key={product.id} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function OffersHeroSlide({ products }: ProductSlideProps) {
  return (
    <section className="hero-slide hero-slide--ofertas">
      <div className="container ofertas">
        <div className="ofertas__copy">
          <p className="eyebrow">
            <span className="eyebrow__line" />
            Ofertas de la semana
          </p>
          <h2>
            Tus favoritos, <em>a otro precio.</em>
          </h2>
          <p className="ofertas__text">
            Esos productos que tienes en mente, con un precio que te va a encantar.
            Renueva, regala o date un gusto por menos.
          </p>
          <div className="ofertas__actions">
            <Link className="button button--dark" href="/catalogo/?ofertas=1">
              Ver todas las ofertas
              <ArrowUpRightIcon />
            </Link>
          </div>
          <p className="ofertas__note">Ofertas por tiempo limitado o hasta agotar stock.</p>
        </div>

        <div className="ofertas__gallery">
          {products.slice(0, 3).map((product, index) => (
            <OfferSpotlightCard product={product} index={index} key={product.id} />
          ))}
        </div>
      </div>
    </section>
  );
}

function MiniProductCard({ product }: { product: Product }) {
  return (
    <a
      className="mini-product"
      href={product.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Ver ${product.name} en la tienda oficial`}
    >
      <div className="mini-product__media">
        {product.discount > 0 && (
          <span className="mini-product__badge">-{product.discount}%</span>
        )}
        <img
          src={sizedImage(product.image, 480)}
          alt={product.name}
          width={480}
          height={480}
          loading="eager"
          decoding="async"
        />
      </div>
      <div className="mini-product__body">
        <span className="mini-product__cat">{product.categoryLabel}</span>
        <strong>{product.name}</strong>
        <div className="mini-product__prices">
          <b>{formatPrice(product.price)}</b>
          {product.discount > 0 && <s>{formatPrice(product.oldPrice)}</s>}
        </div>
      </div>
      <span className="mini-product__arrow" aria-hidden="true">
        <ArrowUpRightIcon />
      </span>
    </a>
  );
}

function OfferSpotlightCard({ product, index }: { product: Product; index: number }) {
  return (
    <a
      className={`offer-spotlight offer-spotlight--${index + 1}`}
      href={product.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Ver oferta de ${product.name} en la tienda oficial`}
    >
      <span className="offer-spotlight__discount">-{product.discount}%</span>
      <div className="offer-spotlight__media">
        <img
          src={sizedImage(product.image, 520)}
          alt={product.name}
          width={520}
          height={520}
          loading="eager"
          decoding="async"
        />
      </div>
      <span className="offer-spotlight__cat">{product.categoryLabel}</span>
      <strong>{product.name}</strong>
      <div className="offer-spotlight__prices">
        <b>{formatPrice(product.price)}</b>
        {product.discount > 0 && <s>{formatPrice(product.oldPrice)}</s>}
      </div>
      <span className="offer-spotlight__link">
        Ver oferta
        <ArrowUpRightIcon />
      </span>
    </a>
  );
}
