// Downloads the recipe photos from Pexels into ./images as 1.jpg ... 9.jpg
// Run from the project root:  node r2-upload/download-images.mjs
import { mkdir, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// recipe id -> Pexels photo id (same IDs as in app/data/recipes.ts)
const photos = {
    1: 28978147,
    2: 3702403,
    3: 35672959,
    4: 29173114,
    5: 16890470,
    6: 33691786,
    7: 17302314,
    8: 27819688,
    9: 14774457,
};

const outDir = join(dirname(fileURLToPath(import.meta.url)), "images");
await mkdir(outDir, { recursive: true });

for (const [id, pexelsId] of Object.entries(photos)) {
    if (!pexelsId) { console.warn(`skip ${id}: no Pexels ID set`); continue; }
    const url = `https://images.pexels.com/photos/${pexelsId}/pexels-photo-${pexelsId}.jpeg?auto=compress&cs=tinysrgb&w=1600`;
    const res = await fetch(url);
    if (!res.ok) { console.error(`${id}: HTTP ${res.status}`); continue; }
    await writeFile(join(outDir, `${id}.jpg`), Buffer.from(await res.arrayBuffer()));
    console.log(`saved images/${id}.jpg`);
}
