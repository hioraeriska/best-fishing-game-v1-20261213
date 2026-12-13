import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(out, { recursive: true });

cpSync(join(here, "index.html"), join(out, "index.html"));
cpSync(join(here, "README.md"), join(out, "README.md"));
if (existsSync(join(here, "screenshots"))) {
  cpSync(join(here, "screenshots"), join(out, "screenshots"), { recursive: true });
}
writeFileSync(
  join(out, "dossier.json"),
  JSON.stringify(
    {
      title: "MOONLINE — The Angler's Almanac",
      bounty: "https://make.fun/bounty/best-fishing-game-20261213-1200",
      entry: "index.html",
      systems: [
        "Gold Pulse cast timing",
        "Tension Line reel minigame with surges",
        "18 species across 6 rarity tiers",
        "Day cycle and weather",
        "Tackle Bazaar upgrades",
        "Collection Log / Almanac",
        "Moon Leviathan boss in 3 tension phases",
      ],
      controls: "SPACE cast/hook/reel, arrows aim, S shop, L log, M boss, T time",
      network: "none — fully static, original code and art",
    },
    null,
    2,
  ),
);
console.log("Moonline dossier written to", out);
