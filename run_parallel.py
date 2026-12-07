import argparse
import subprocess
import sys
import time
from concurrent.futures import ThreadPoolExecutor, as_completed


def run_one(index, cmd):
    start = time.perf_counter()
    try:
        result = subprocess.run(cmd)
        code = result.returncode
        error = None
    except Exception as exc:
        code = -1
        error = str(exc)
    elapsed = time.perf_counter() - start
    return index, code, elapsed, error


def main():
    parser = argparse.ArgumentParser(
        description="Ejecuta un comando N veces en paralelo y muestra un resumen."
    )
    parser.add_argument("-n", "--veces", type=int, default=5, help="Cuantas veces ejecutar el comando (default: 5)")
    parser.add_argument("-c", "--concurrencia", type=int, default=5, help="Ejecuciones en paralelo (default: 5)")
    parser.add_argument("comando", nargs=argparse.REMAINDER, help="Comando a ejecutar, ej: python loadtest.py --peticiones 10")
    args = parser.parse_args()

    cmd = args.comando
    if cmd and cmd[0] == "--":
        cmd = cmd[1:]
    if not cmd:
        parser.error("debes indicar el comando a ejecutar, ej: python run_parallel.py -n 10 -- python loadtest.py")

    if args.veces < 1 or args.concurrencia < 1:
        parser.error("--veces y --concurrencia deben ser >= 1")

    print(f"Ejecutando {args.veces} veces en paralelo ({args.concurrencia} a la vez): {' '.join(cmd)}")

    inicio = time.perf_counter()
    resultados = []
    with ThreadPoolExecutor(max_workers=args.concurrencia) as pool:
        futuros = {pool.submit(run_one, i + 1, cmd): i + 1 for i in range(args.veces)}
        for futuro in as_completed(futuros):
            index, code, elapsed, error = futuro.result()
            estado = "OK" if code == 0 else f"exit {code}"
            if error:
                estado += f" ({error})"
            print(f"[#{index}] {estado} en {elapsed:.2f}s")
            resultados.append((index, code, elapsed))

    total = time.perf_counter() - inicio
    exitosos = sum(1 for _, code, _ in resultados if code == 0)
    print(f"\nTotal: {len(resultados)} ejecuciones | exitosas: {exitosos} | fallidas: {len(resultados) - exitosos} | tiempo total: {total:.2f}s")
    sys.exit(0 if exitosos == len(resultados) else 1)


if __name__ == "__main__":
    main()
