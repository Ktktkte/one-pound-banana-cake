import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// One Pound, One Perfect Banana Cake — a program that writes one recipe text.
// Every amount is one pound (454 g) of flour, butter, sugar, eggs and bananas.

const RECIPE = `One Pound, One Perfect Banana Cake

Heat oven to 180C (350F). Grease and line a 23 cm (9 in) round cake pan.

Cream 1 lb (454 g) soft butter with 1 lb (454 g) sugar until pale and fluffy, about 4 minutes. Beat in 1 lb (454 g) eggs, one at a time, with 1 tsp vanilla. Mash 1 lb (454 g) very ripe bananas, skins nearly black, and stir in. Fold in 1 lb (454 g) flour, 1 tsp baking powder and a pinch of salt, just until no streaks remain.

Bake 50-60 minutes, until a skewer comes out clean and the top springs back. Cool 10 minutes, then turn out onto a rack: a moist, tender crumb and warm banana-toffee aroma.

Variations: fold in chocolate chips and walnuts; or swap half the bananas for crushed pineapple with a lime glaze, for a tropical twist.

Tips: use bananas so ripe they smell like toffee, the riper the fruit the deeper the flavour. Stop mixing as soon as the flour streaks vanish, or the crumb turns tough. Bake in the centre so it rises evenly, not domed and cracked.`;

const scriptDir = dirname(fileURLToPath(import.meta.url));
void scriptDir; // paths resolve relative to this file; output goes only to $MAKEFUN_OUTPUT_DIR

if (RECIPE.length < 1 || RECIPE.length > 1000) {
  throw new Error(`Recipe must be 1-1000 characters, got ${RECIPE.length}`);
}
if (RECIPE.trim().length === 0) throw new Error("Recipe must not be only whitespace");

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) throw new Error("MAKEFUN_OUTPUT_DIR is not set");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), RECIPE, "utf8");
console.log(`Wrote entry.txt (${RECIPE.length} chars) to ${outDir}`);
