"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { CloseIcon, GridIcon, SearchIcon, SunIcon } from "@/components/icons";
import { ProductCard } from "@/components/product-card";
import { CATEGORY_MAP } from "@/data/categories";
import {
  categoryCounts,
  catalogStats,
  normalizeText,
  searchIndex,
  visibleCategories,
} from "@/lib/products";

const PAGE_SIZE = 24;

type SortOption = "relevance" | "price-asc" | "price-desc" | "discount";

const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: "relevance", label: "Nombre A–Z" },
  { value: "price-asc", label: "Menor precio" },
  { value: "price-desc", label: "Mayor precio" },
  { value: "discount", label: "Mayor descuento" },
];

export function CatalogExplorer() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>("todas");
  const [onlyOffers, setOnlyOffers] = useState(false);
  const [sort, setSort] = useState<SortOption>("relevance");
  const searchParams = useSearchParams();
  const [visible, setVisible] = useState(PAGE_SIZE);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const nextQuery = searchParams.get("q") ?? "";
    const nextCategory = searchParams.get("categoria") ?? "todas";
    const nextOffers = searchParams.get("ofertas") === "1";

    setQuery(nextQuery);
    setCategory(
      nextCategory !== "todas" && CATEGORY_MAP.has(nextCategory) ? nextCategory : "todas",
    );
    setOnlyOffers(nextOffers);
    setHydrated(true);
  }, [searchParams]);

  useEffect(() => {
    setVisible(PAGE_SIZE);
  }, [query, category, onlyOffers, sort]);

  const filtered = useMemo(() => {
    const tokens = normalizeText(query).split(" ").filter(Boolean);

    const matches = searchIndex
      .filter(({ product, haystack }) => {
        if (category !== "todas" && product.category !== category) return false;
        if (onlyOffers && product.discount < 10) return false;
        return tokens.every((token) => haystack.includes(token));
      })
      .map(({ product }) => product);

    const sorted = [...matches];
    switch (sort) {
      case "price-asc":
        sorted.sort((a, b) => a.price - b.price || a.name.localeCompare(b.name, "es"));
        break;
      case "price-desc":
        sorted.sort((a, b) => b.price - a.price || a.name.localeCompare(b.name, "es"));
        break;
      case "discount":
        sorted.sort((a, b) => b.discount - a.discount || a.name.localeCompare(b.name, "es"));
        break;
      default:
        sorted.sort((a, b) => a.name.localeCompare(b.name, "es"));
    }

    return sorted;
  }, [query, category, onlyOffers, sort]);

  const shown = filtered.slice(0, visible);
  const activeCategory = category !== "todas" ? CATEGORY_MAP.get(category) : undefined;
  const hasFilters = query.trim() !== "" || category !== "todas" || onlyOffers;

  function resetFilters() {
    setQuery("");
    setCategory("todas");
    setOnlyOffers(false);
    setSort("relevance");
  }

  return (
    <div className="catalog-explorer">
      <div className="catalog-search-row">
        <div className="catalog-search">
          <SearchIcon className="catalog-search__icon" />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Busca por nombre, producto o categoría..."
            aria-label="Buscar en el catálogo"
          />
          {query && (
            <button
              type="button"
              className="catalog-search__clear"
              onClick={() => setQuery("")}
              aria-label="Limpiar búsqueda"
            >
              <CloseIcon />
            </button>
          )}
        </div>
        <p className="catalog-search-row__hint">
          {catalogStats.total.toLocaleString("es-CL")} productos en {catalogStats.categories} categorías
        </p>
      </div>

      <div className="catalog-filters">
        <div className="filter-chips" role="group" aria-label="Filtrar por categoría">
          <button
            type="button"
            className={`filter-chip${category === "todas" ? " is-active" : ""}`}
            aria-pressed={category === "todas"}
            onClick={() => setCategory("todas")}
          >
            Todas
            <span>{catalogStats.total.toLocaleString("es-CL")}</span>
          </button>
          {visibleCategories.map((item) => (
            <button
              key={item.slug}
              type="button"
              className={`filter-chip${category === item.slug ? " is-active" : ""}`}
              aria-pressed={category === item.slug}
              onClick={() => setCategory(item.slug)}
            >
              {item.shortLabel}
              <span>{(categoryCounts[item.slug] ?? 0).toLocaleString("es-CL")}</span>
            </button>
          ))}
        </div>

        <div className="catalog-toolbar">
          <button
            type="button"
            className={`offers-toggle${onlyOffers ? " is-active" : ""}`}
            aria-pressed={onlyOffers}
            onClick={() => setOnlyOffers((value) => !value)}
          >
            <SunIcon />
            Solo ofertas
          </button>

          <label className="catalog-sort">
            <span>Ordenar por</span>
            <select
              value={sort}
              onChange={(event) => setSort(event.target.value as SortOption)}
              aria-label="Ordenar productos"
            >
              {SORT_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>

          {hasFilters && (
            <button type="button" className="clear-filters" onClick={resetFilters}>
              Limpiar filtros
              <CloseIcon />
            </button>
          )}
        </div>
      </div>

      <div className="catalog-results-head">
        <p aria-live="polite">
          <strong>{filtered.length.toLocaleString("es-CL")}</strong>{" "}
          {filtered.length === 1 ? "producto" : "productos"}
          {activeCategory ? (
            <>
              {" "}
              en <span>{activeCategory.label}</span>
            </>
          ) : null}
          {onlyOffers ? " con descuento" : ""}
          {query.trim() ? ` para “${query.trim()}”` : ""}
        </p>
        <p>
          Mostrando {shown.length.toLocaleString("es-CL")} de{" "}
          {filtered.length.toLocaleString("es-CL")}
        </p>
      </div>

      {shown.length > 0 ? (
        <>
          <div className="product-grid catalog-grid">
            {shown.map((product) => (
              <ProductCard product={product} key={product.id} />
            ))}
          </div>

          {visible < filtered.length && (
            <div className="catalog-load">
              <button
                type="button"
                className="button button--outline"
                onClick={() => setVisible((value) => value + PAGE_SIZE)}
              >
                Cargar más productos
              </button>
              <p>
                Quedan {(filtered.length - shown.length).toLocaleString("es-CL")} por descubrir
              </p>
            </div>
          )}
        </>
      ) : (
        <div className="catalog-empty">
          <span className="catalog-empty__icon">
            <GridIcon />
          </span>
          <h2>No encontramos productos con estos filtros.</h2>
          <p>Prueba con otra palabra, revisa la ortografía o explora todo el catálogo.</p>
          <button type="button" className="button button--dark" onClick={resetFilters}>
            Ver todo el catálogo
          </button>
        </div>
      )}
    </div>
  );
}
