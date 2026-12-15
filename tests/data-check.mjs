// Checks the content file: every referenced asset exists, and no freelance-only content remains.
import { readFileSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const text = readFileSync(join(root, "src/data/portfolio-data.ts"), "utf8");
const failures = [];

const paths = [
  ...[...text.matchAll(/getAssetUrl\("([^"]+)"\)/g)].map((m) => m[1]),
  // shot("<id>", ...) builds projects/full/<id>.webp and projects/cards/<id>.webp
  ...[...text.matchAll(/\bshot\("([^"]+)"/g)].flatMap((m) => [
    `projects/full/${m[1]}.webp`,
    `projects/cards/${m[1]}.webp`,
  ]),
];
if (paths.length === 0) failures.push("no getAssetUrl() paths found");
for (const p of paths) {
  if (!existsSync(join(root, "public", p))) failures.push(`missing asset: public/${p}`);
}

for (const banned of ["testimonials", "pricingTiers", "whatsapp", '.png"']) {
  if (text.toLowerCase().includes(banned.toLowerCase())) failures.push(`content still contains "${banned}"`);
}

if (failures.length) {
  console.error("FAIL\n" + failures.map((f) => "  - " + f).join("\n"));
  process.exit(1);
}
console.log(`OK (${paths.length} assets checked)`);
