"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { CATEGORIES, NAV_CATEGORIES, categoryHref, categoryLabel } from "@/data/categories";
import {
  ArrowUpRightIcon,
  ChevronDownIcon,
  CloseIcon,
  MenuIcon,
  SearchIcon,
  ShoppingBagIcon,
  SparkIcon,
  SunIcon,
} from "@/components/icons";

export function SiteHeader() {
  const [categoryOpen, setCategoryOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const categoryRef = useRef<HTMLDivElement>(null);
  const mobileRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onPointerDown(event: PointerEvent) {
      const target = event.target as Node;
      if (categoryRef.current && !categoryRef.current.contains(target)) {
        setCategoryOpen(false);
      }
      if (
        mobileOpen &&
        mobileRef.current &&
        !mobileRef.current.contains(target) &&
        !(target instanceof Element && target.closest(".menu-toggle"))
      ) {
        setMobileOpen(false);
      }
    }

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setCategoryOpen(false);
        setMobileOpen(false);
      }
    }

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  function closeMenus() {
    setCategoryOpen(false);
    setMobileOpen(false);
  }

  return (
    <header className="site-header" ref={mobileRef}>
      <div className="topbar">
        <div className="container topbar__inner">
          <p>
            <SparkIcon className="topbar__icon" />
            Un hogar más lindo comienza aquí
          </p>
          <Link href="/catalogo/?ofertas=1" className="topbar__link" onClick={closeMenus}>
            Descubre nuestras novedades
            <span>Ver más</span>
            <ArrowUpRightIcon className="topbar__arrow" />
          </Link>
        </div>
      </div>

      <div className="header-main">
        <div className="container header-main__inner">
          <Link href="/" className="brand" aria-label="Comercializadora Isabella, ir al inicio" onClick={closeMenus}>
            <img
              src="/logos/logo-comercial-isabella-dark.svg"
              alt="Comercializadora Isabella — Productos para el hogar"
              width={858}
              height={151}
            />
          </Link>

          <form className="search" action="/catalogo/" method="get" role="search">
            <SearchIcon className="search__icon" />
            <input
              className="search__input"
              type="search"
              name="q"
              placeholder="Busca sábanas, sartenes, lámparas..."
              aria-label="Buscar productos en el catálogo"
              autoComplete="off"
            />
            <button className="search__button" type="submit">
              Buscar
            </button>
          </form>

          <a
            className="store-link"
            href="https://comercialisabella.cl/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Ir a la tienda oficial de Comercializadora Isabella"
          >
            <span className="store-link__icon">
              <ShoppingBagIcon />
              <span className="store-link__dot" aria-hidden="true" />
            </span>
            <span className="store-link__text">
              <small>Compra online</small>
              <strong>Tienda oficial</strong>
            </span>
          </a>

          <button
            className="menu-toggle"
            type="button"
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMobileOpen((open) => !open)}
          >
            {mobileOpen ? <CloseIcon /> : <MenuIcon />}
            <span className="sr-only">{mobileOpen ? "Cerrar menú" : "Abrir menú"}</span>
          </button>
        </div>
      </div>

      <nav className="main-nav" aria-label="Navegación principal">
        <div className="container main-nav__inner">
          <div className="category-menu" ref={categoryRef}>
            <button
              className={`category-menu__toggle${categoryOpen ? " is-open" : ""}`}
              type="button"
              aria-expanded={categoryOpen}
              aria-controls="category-panel"
              onClick={() => setCategoryOpen((open) => !open)}
            >
              <MenuIcon className="category-menu__icon" />
              Todas las categorías
              <ChevronDownIcon className="category-menu__chevron" />
            </button>

            {categoryOpen && (
              <div className="category-panel" id="category-panel">
                <div className="category-panel__head">
                  <p className="eyebrow">Explora por categoría</p>
                  <Link href="/catalogo/" className="text-link" onClick={closeMenus}>
                    Ver todo
                    <ArrowUpRightIcon />
                  </Link>
                </div>
                <div className="category-panel__grid">
                  {CATEGORIES.map((category) => (
                    <Link
                      key={category.slug}
                      href={categoryHref(category.slug)}
                      className="category-panel__link"
                      onClick={closeMenus}
                    >
                      <span>{category.label}</span>
                      <ArrowUpRightIcon />
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="main-nav__links">
            {NAV_CATEGORIES.map((slug) => (
              <Link key={slug} href={categoryHref(slug)} className="main-nav__link">
                {categoryLabel(slug)}
              </Link>
            ))}
            <Link href="/catalogo/?ofertas=1" className="main-nav__link main-nav__link--offers">
              <SunIcon />
              Ofertas
            </Link>
          </div>

          <p className="main-nav__shipping">Despacho a todo Chile</p>
        </div>
      </nav>

      {mobileOpen && (
        <div className="mobile-nav" id="mobile-navigation">
          <div className="container mobile-nav__inner">
            <p className="eyebrow">Menú</p>
            <div className="mobile-nav__primary">
              <Link href="/" onClick={closeMenus}>
                Inicio
              </Link>
              <Link href="/catalogo/" onClick={closeMenus}>
                Catálogo completo
              </Link>
              <Link href="/catalogo/?ofertas=1" onClick={closeMenus}>
                Ofertas
              </Link>
            </div>
            <p className="eyebrow mobile-nav__label">Categorías</p>
            <div className="mobile-nav__categories">
              {CATEGORIES.map((category) => (
                <Link key={category.slug} href={categoryHref(category.slug)} onClick={closeMenus}>
                  {category.label}
                  <ArrowUpRightIcon />
                </Link>
              ))}
            </div>
            <div className="mobile-nav__footer">
              <a href="https://comercialisabella.cl/" target="_blank" rel="noopener noreferrer">
                Ir a la tienda oficial
                <ArrowUpRightIcon />
              </a>
              <p>Despacho a todo Chile según disponibilidad y destino.</p>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
