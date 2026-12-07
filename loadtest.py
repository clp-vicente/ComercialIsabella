import argparse
import statistics
import sys
import time
import urllib.request
import urllib.error
from concurrent.futures import ThreadPoolExecutor, as_completed
from urllib.parse import urljoin, urlparse

RUTAS_BASE = ["/", "/catalogo"]


def es_local(url):
    host = urlparse(url).hostname or ""
    return host in ("localhost", "127.0.0.1", "::1")


def golpear(url, timeout):
    start = time.perf_counter()
    try:
        req = urllib.request.Request(url, headers={"User-Agent": "loadtest-local/1.0"})
        with urllib.request.urlopen(req, timeout=timeout) as resp:
            resp.read()
            return resp.status, time.perf_counter() - start, None
    except urllib.error.HTTPError as e:
        return e.code, time.perf_counter() - start, None
    except Exception as exc:
        return 0, time.perf_counter() - start, str(exc)


def main():
    parser = argparse.ArgumentParser(description="Prueba de carga contra un servidor LOCAL (localhost)")
    parser.add_argument("--base-url", default="http://comercialisabella.cl", help="URL base del servidor local")
    parser.add_argument("--peticiones", type=int, default=200, help="Total de peticiones a enviar")
    parser.add_argument("--concurrencia", type=int, default=20, help="Peticiones en paralelo")
    parser.add_argument("--rutas", nargs="*", default=None, help="Rutas a probar (por defecto: / y /catalogo)")
    parser.add_argument("--wordlist", default=None, help="Archivo con una ruta por linea para probar rutas extra")
    parser.add_argument("--timeout", type=float, default=10.0)
    args = parser.parse_args()

    rutas = list(args.rutas) if args.rutas else list(RUTAS_BASE)
    if args.wordlist:
        with open(args.wordlist, encoding="utf-8") as f:
            rutas += [line.strip() for line in f if line.strip() and not line.startswith("#")]

    urls = [urljoin(args.base_url, ruta) for ruta in rutas]
    print(f"Objetivo: {args.base_url} | rutas: {len(urls)} | peticiones: {args.peticiones} | concurrencia: {args.concurrencia}")

    resultados = []
    t0 = time.perf_counter()
    with ThreadPoolExecutor(max_workers=args.concurrencia) as pool:
        futuros = [pool.submit(golpear, urls[i % len(urls)], args.timeout) for i in range(args.peticiones)]
        for futuro in as_completed(futuros):
            resultados.append(futuro.result())
    total = time.perf_counter() - t0

    codigos = {}
    tiempos = []
    errores = 0
    for status, elapsed, error in resultados:
        codigos[status] = codigos.get(status, 0) + 1
        tiempos.append(elapsed)
        if error:
            errores += 1

    tiempos.sort()
    p50 = tiempos[len(tiempos) // 2]
    p95 = tiempos[int(len(tiempos) * 0.95) - 1]
    p99 = tiempos[int(len(tiempos) * 0.99) - 1]

    print("\n=== Resultado ===")
    print(f"Total: {len(resultados)} en {total:.2f}s -> {len(resultados) / total:.1f} req/s")
    print(f"Codigos: {dict(sorted(codigos.items()))}")
    print(f"Errores de conexion: {errores}")
    print(f"Latencia s: min={tiempos[0]:.3f} media={statistics.mean(tiempos):.3f} p50={p50:.3f} p95={p95:.3f} p99={p99:.3f} max={tiempos[-1]:.3f}")


if __name__ == "__main__":
    main()
