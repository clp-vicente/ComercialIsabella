import Link from "next/link";
import { ProductCard } from "@/components/product-card";
import { HeroCarousel } from "@/components/hero-carousel";
import {
  ChristmasHeroSlide,
  HomeHeroSlide,
  OffersHeroSlide,
} from "@/components/home-slides";
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  HeartHandsIcon,
  SparkIcon,
  SunIcon,
  TruckIcon,
} from "@/components/icons";
import { CATEGORY_MAP, HOME_CATEGORIES, categoryHref } from "@/data/categories";
import {
  catalogStats,
  categoryCounts,
  categoryImages,
  christmasProducts,
  editorialProduct,
  getFeaturedProducts,
  getOfferProducts,
  heroProduct,
  sizedImage,
} from "@/lib/products";

export default function HomePage() {
  const offers = getOfferProducts(8);
  const carouselOffers = getOfferProducts(3, christmasProducts.map((product) => product.id));
  const featured = getFeaturedProducts(8);
  const total = catalogStats.total.toLocaleString("es-CL");

  return (
    <>
      <section className="hero-stage">
        <HeroCarousel labels={["Hogar", "Navidad", "Ofertas"]}>
          <HomeHeroSlide product={heroProduct} total={catalogStats.total} />
          <ChristmasHeroSlide products={christmasProducts} />
          <OffersHeroSlide products={carouselOffers} />
        </HeroCarousel>

        <div className="container trust">
          <article className="trust__item">
            <span className="trust__icon">
              <SparkIcon />
            </span>
            <div>
              <h2>Encuentra tus favoritos</h2>
              <p>Todo para tu hogar en un solo lugar.</p>
            </div>
          </article>
          <article className="trust__item">
            <span className="trust__icon">
              <TruckIcon />
            </span>
            <div>
              <h2>Despachos a todo Chile</h2>
              <p>Según disponibilidad y destino.</p>
            </div>
          </article>
          <article className="trust__item">
            <span className="trust__icon">
              <HeartHandsIcon />
            </span>
            <div>
              <h2>Atención cercana</h2>
              <p>Estamos para ayudarte a elegir.</p>
            </div>
          </article>
          <article className="trust__item">
            <span className="trust__icon">
              <SunIcon />
            </span>
            <div>
              <h2>Ideas que inspiran</h2>
              <p>Renueva cada espacio a tu manera.</p>
            </div>
          </article>
        </div>
      </section>

      <section className="section section--cream" id="categorias">
        <div className="container">
          <header className="section-head">
            <div className="section-head__title">
              <p className="eyebrow">Explora tu casa</p>
              <h2>
                Un lugar para cada <em>detalle.</em>
              </h2>
            </div>
            <p className="section-head__text">
              Desde la cocina hasta el dormitorio: una selección pensada para que cada espacio
              se sienta más tuyo.
            </p>
            <Link className="text-link" href="/catalogo/">
              Ver todo el catálogo
              <ArrowUpRightIcon />
            </Link>
          </header>

          <div className="category-grid">
            {HOME_CATEGORIES.map((slug) => {
              const category = CATEGORY_MAP.get(slug);
              if (!category) return null;
              const product = categoryImages[slug];

              return (
                <Link className="category-card" href={categoryHref(slug)} key={slug}>
                  <div className="category-card__media">
                    {product ? (
                      <img
                        src={sizedImage(product.image, 800)}
                        alt=""
                        loading="lazy"
                        decoding="async"
                        width={800}
                        height={800}
                      />
                    ) : null}
                    <span className="category-card__count">
                      {(categoryCounts[slug] ?? 0).toLocaleString("es-CL")} productos
                    </span>
                  </div>
                  <div className="category-card__body">
                    <div>
                      <span>{category.description}</span>
                      <h3>{category.label}</h3>
                    </div>
                    <span className="category-card__arrow">
                      <ArrowUpRightIcon />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section section--cream rails-section">
        <div className="container">
          <header className="section-head">
            <div className="section-head__title">
              <p className="eyebrow">Precios que se sienten en casa</p>
              <h2>
                Ofertas para <em>renovar.</em>
              </h2>
            </div>
            <p className="section-head__text">
              Favoritos con precio especial para que ese cambio que tienes en mente suceda hoy.
            </p>
            <Link className="text-link" href="/catalogo/?ofertas=1">
              Ver todas las ofertas
              <ArrowUpRightIcon />
            </Link>
          </header>

          <div className="product-rail">
            {offers.map((product) => (
              <ProductCard product={product} key={product.id} />
            ))}
          </div>
          <p className="rail-hint">
            Desliza para descubrir más
            <ArrowRightIcon />
          </p>
        </div>
      </section>

      <section className="editorial">
        <div className="container editorial__grid">
          <div className="editorial__media">
            <div className="editorial__image-wrap">
              <img
                src={sizedImage(editorialProduct.image, 1100)}
                alt={`${editorialProduct.name} — inspiración de dormitorio`}
                loading="lazy"
                decoding="async"
                width={1100}
                height={1100}
              />
            </div>
            <div className="editorial__quote">
              <SparkIcon />
              <p>Hecho para sentirte en casa</p>
            </div>
          </div>

          <div className="editorial__copy">
            <p className="eyebrow eyebrow--light">
              <span className="eyebrow__line" />
              Inspiración para ti
            </p>
            <h2>
              Haz espacio para <em>lo bonito.</em>
            </h2>
            <p className="editorial__text">
              Un hogar no se trata de tener más, sino de elegir mejor. Texturas suaves, luz
              cálida y detalles que te reciben al final del día.
            </p>

            <ol className="principles">
              <li>
                <span>01</span>
                <div>
                  <h3>Menos cosas, mejor elegidas</h3>
                  <p>Prioriza piezas que uses y disfrutes todos los días.</p>
                </div>
              </li>
              <li>
                <span>02</span>
                <div>
                  <h3>Texturas que invitan a quedarse</h3>
                  <p>Algodón, lino y lana para sumar calidez sin esfuerzo.</p>
                </div>
              </li>
              <li>
                <span>03</span>
                <div>
                  <h3>Pequeños gestos, gran diferencia</h3>
                  <p>Una vela, una planta o un cojín cambian toda la energía.</p>
                </div>
              </li>
            </ol>

            <Link className="button button--primary" href={categoryHref("dormitorio")}>
              Descubrir dormitorio
              <ArrowUpRightIcon />
            </Link>
          </div>
        </div>
      </section>

      <section className="section section--cream">
        <div className="container">
          <header className="section-head">
            <div className="section-head__title">
              <p className="eyebrow">Favoritos de la casa</p>
              <h2>
                Para tu <em>día a día.</em>
              </h2>
            </div>
            <p className="section-head__text">
              Una mezcla de básicos que funcionan, detalles que enamoran y precios que se
              agradecen.
            </p>
            <Link className="text-link" href="/catalogo/">
              Explorar más productos
              <ArrowUpRightIcon />
            </Link>
          </header>

          <div className="product-grid">
            {featured.map((product) => (
              <ProductCard product={product} key={product.id} />
            ))}
          </div>
        </div>
      </section>

      <section className="cta">
        <div className="container cta__inner">
          <div className="cta__copy">
            <p className="eyebrow">Tu hogar, tu lugar favorito</p>
            <h2>
              Los detalles que hacen <em>hogar</em> están a un clic.
            </h2>
          </div>
          <div className="cta__action">
            <Link className="button button--dark" href="/catalogo/">
              Explorar catálogo
              <ArrowUpRightIcon />
            </Link>
            <p>Más de {total} productos para inspirarte.</p>
          </div>
        </div>
      </section>
    </>
  );
}
