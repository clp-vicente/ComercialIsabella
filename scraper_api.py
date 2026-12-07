import argparse
import csv
import html
import json
import re
import time
import urllib.request
import urllib.error
from concurrent.futures import ThreadPoolExecutor, as_completed

API_URL = "https://comercialisabella.cl/wp-json/wc/store/v1/products"
PER_PAGE = 100
HEADERS = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36",
    "Accept": "application/json",
}

FIELDNAMES = ["id", "nombre", "precio", "precio_oferta", "descripcion", "url", "imagen"]


def fetch_json(url, retries=3):
    for attempt in range(1, retries + 1):
        try:
            req = urllib.request.Request(url, headers=HEADERS)
            with urllib.request.urlopen(req, timeout=30) as resp:
                total = resp.headers.get("X-WP-Total")
                total_pages = resp.headers.get("X-WP-TotalPages")
                return json.loads(resp.read().decode("utf-8")), total, total_pages
        except (urllib.error.URLError, TimeoutError, json.JSONDecodeError) as exc:
            print(f"  aviso: intento {attempt}/{retries} fallo ({exc})")
            if attempt == retries:
                raise
            time.sleep(2 * attempt)


def strip_html(value):
    text = re.sub(r"<(script|style)[^>]*>.*?</\1>", " ", value or "", flags=re.S | re.I)
    text = re.sub(r"<[^>]+>", " ", text)
    text = html.unescape(text)
    return " ".join(text.split())


def format_price(raw, minor_unit=0):
    try:
        amount = int(raw) / (10 ** minor_unit)
    except (TypeError, ValueError):
        return ""
    if minor_unit == 0:
        return f"${int(amount):,}".replace(",", ".")
    return f"{amount:,.{minor_unit}f}"


def parse_item(item):
    prices = item.get("prices") or {}
    minor = int(prices.get("currency_minor_unit", 0))

    regular_raw = prices.get("regular_price") or prices.get("price") or "0"
    sale_raw = prices.get("sale_price") or prices.get("price") or regular_raw

    images = item.get("images") or []
    imagen = images[0].get("src", "") if images else ""

    descripcion = strip_html(item.get("description") or item.get("short_description") or "")

    return {
        "nombre": html.unescape(item.get("name", "")).strip(),
        "precio": format_price(regular_raw, minor),
        "precio_oferta": format_price(sale_raw, minor),
        "descripcion": descripcion,
        "url": item.get("permalink", ""),
        "imagen": imagen,
    }


def fetch_page(page):
    url = f"{API_URL}?per_page={PER_PAGE}&page={page}"
    print(f"extrayendo pagina {page}...")
    try:
        data, total, total_pages = fetch_json(url)
        return page, data, int(total_pages) if total_pages else None
    except Exception as exc:
        print(f"error en pagina {page}: {exc}")
        return page, [], None


def main():
    parser = argparse.ArgumentParser(description="Scraper de productos de comercialisabella.cl via API publica de WooCommerce")
    parser.add_argument("--max-paginas", type=int, default=100)
    parser.add_argument("--archivo", default="catalogo_isabella.csv")
    parser.add_argument("--workers", type=int, default=8, help="Paginas descargadas en paralelo")
    args = parser.parse_args()

    first_data, _, total_pages = fetch_json(f"{API_URL}?per_page={PER_PAGE}&page=1")
    if not first_data:
        print("no hay datos, revisa la conexion o la API")
        return

    total_pages = min(int(total_pages or 1), args.max_paginas)
    paginas = {1: first_data}

    remaining = list(range(2, total_pages + 1))
    if remaining:
        with ThreadPoolExecutor(max_workers=max(1, args.workers)) as pool:
            futures = {pool.submit(fetch_page, page): page for page in remaining}
            for future in as_completed(futures):
                page, data, _ = future.result()
                paginas[page] = data

    todos = []
    for page in sorted(paginas):
        for item in paginas[page]:
            producto = parse_item(item)
            producto["id"] = f"p-{len(todos) + 1:04d}"
            todos.append(producto)

    if not todos:
        print("no hay datos, revisa la conexion o la API")
        return

    with open(args.archivo, mode="w", newline="", encoding="utf-8-sig") as f:
        writer = csv.DictWriter(f, fieldnames=FIELDNAMES)
        writer.writeheader()
        writer.writerows(todos)

    print(f"Listo: {len(todos)} productos guardados en {args.archivo}")


if __name__ == "__main__":
    main()
