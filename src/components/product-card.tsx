import Link from "next/link";
import { formatPrice, type Product } from "@/lib/products";
import { ArrowUpRightIcon } from "@/components/icons";
import { categoryLabel } from "@/data/categories";

type ProductCardProps = {
  product: Product;
  compact?: boolean;
};

export function ProductCard({ product, compact = false }: ProductCardProps) {
  return (
    <Link
      className={`product-card${compact ? " product-card--compact" : ""}`}
      href={`/producto/${product.id}/`}
    >
      <div className="product-card__media">
        {product.discount > 0 && <span className="product-card__badge">-{product.discount}%</span>}
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          decoding="async"
          width={600}
          height={600}
        />
        <span className="product-card__view">
          Ver producto
          <ArrowUpRightIcon />
        </span>
      </div>
      <div className="product-card__body">
        <span className="product-card__category">{categoryLabel(product.category)}</span>
        <h3>{product.name}</h3>
        <div className="product-card__prices">
          <strong>{formatPrice(product.price)}</strong>
          {product.discount > 0 && <span>{formatPrice(product.oldPrice)}</span>}
        </div>
      </div>
    </Link>
  );
}
