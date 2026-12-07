import Link from "next/link";
import { ArrowUpRightIcon, SunIcon } from "@/components/icons";

export default function NotFound() {
  return (
    <section className="not-found">
      <div className="container not-found__inner">
        <p className="not-found__code">Error 404</p>
        <h1>
          Esta página se fue
          <br />
          <em>a otra casa.</em>
        </h1>
        <p>
          No encontramos lo que buscabas, pero tu próximo favorito puede estar a un clic.
          Vuelve al inicio o explora el catálogo completo.
        </p>
        <div className="not-found__actions">
          <Link className="button button--primary" href="/">
            Volver al inicio
            <ArrowUpRightIcon />
          </Link>
          <Link className="button button--ghost" href="/catalogo/">
            Explorar catálogo
            <SunIcon />
          </Link>
        </div>
      </div>
    </section>
  );
}
