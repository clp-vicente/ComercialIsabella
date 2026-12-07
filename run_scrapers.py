import argparse
import concurrent.futures
import subprocess
import sys
import time

SCRAPERS = [
    ("api", [sys.executable, "scraper_api.py", "--archivo", "catalogo_api.csv"]),
    ("html", [sys.executable, "scraper.py", "--archivo", "catalogo_html.csv", "--sin-descripcion"]),
]


def run(nombre, cmd):
    print(f"[{nombre}] iniciando: {' '.join(cmd)}")
    start = time.time()
    result = subprocess.run(cmd)
    elapsed = time.time() - start
    print(f"[{nombre}] termino en {elapsed:.1f}s (exit code {result.returncode})")
    return nombre, result.returncode


def main():
    parser = argparse.ArgumentParser(description="Ejecuta los scrapers en paralelo")
    parser.add_argument(
        "--solo",
        choices=[nombre for nombre, _ in SCRAPERS],
        default=None,
        help="Ejecutar solo uno de los scrapers",
    )
    args = parser.parse_args()

    seleccionados = [s for s in SCRAPERS if args.solo is None or s[0] == args.solo]

    with concurrent.futures.ThreadPoolExecutor(max_workers=len(seleccionados)) as pool:
        futuros = [pool.submit(run, nombre, cmd) for nombre, cmd in seleccionados]
        resultados = [f.result() for f in concurrent.futures.as_completed(futuros)]

    fallidos = [nombre for nombre, code in resultados if code != 0]
    if fallidos:
        print(f"Scrapers con error: {', '.join(fallidos)}")
        sys.exit(1)
    print("Todos los scrapers terminaron correctamente")


if __name__ == "__main__":
    main()
