import { copyFile, readdir } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const outDir = join(root, "out");

let copies = 0;

async function flatten(sourceDir, prefix, targetDir) {
  const entries = await readdir(sourceDir, { withFileTypes: true });

  for (const entry of entries) {
    const source = join(sourceDir, entry.name);

    if (entry.isDirectory()) {
      await flatten(source, `${prefix}.${entry.name}`, targetDir);
      continue;
    }

    await copyFile(source, join(targetDir, `${prefix}.${entry.name}`));
    copies += 1;
  }
}

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });

  for (const entry of entries) {
    if (!entry.isDirectory()) continue;

    const full = join(dir, entry.name);

    if (entry.name.startsWith("__next.")) {
      await flatten(full, entry.name, dir);
      continue;
    }

    await walk(full);
  }
}

await walk(outDir);
console.log(`RSC prefetch paths normalizados: ${copies}`);
