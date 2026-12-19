import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const MIN_LENGTH = 1;
const MAX_LENGTH = 199;
const CARD_MIN = 600;
const CARD_MAX = 950;

const headline =
  "Midnight pantry rescue: one tin of sardines, four cloves of garlic and twelve minutes turn an empty cupboard into a bowl worth staying awake for.";

const entry = [
  "MIDNIGHT SARDINE GARLIC NOODLES",
  "",
  "Feeds one insomniac. Twelve minutes, one pot, no shopping.",
  "",
  "INGREDIENTS",
  "- 1 brick instant noodles, or 100 g spaghetti",
  "- 1 tin sardines in olive oil, 100 g, oil kept",
  "- 4 cloves garlic, sliced thin",
  "- 1 tsp chili flakes",
  "- 1 tbsp soy sauce",
  "- 1 tsp sugar",
  "- 2 tsp lemon juice or vinegar",
  "- 3 tbsp starchy noodle water",
  "- 1 tsp sesame oil, optional",
  "",
  "METHOD",
  "1. Boil the noodles in 1 L water. Pull them 30 seconds early, save 3 tbsp of the cloudy water.",
  "2. Cold pan, medium low: tin oil, garlic, chili. Three minutes to pale gold. Do not walk away.",
  "3. Add the sardines, mash them into the oil. Two minutes.",
  "4. Off the heat, stir in soy, sugar, lemon and the noodle water until glossy.",
  "5. Toss the noodles through, 30 seconds. Bowl, or pot. Eat standing up.",
  "",
  "PRO TIP",
  "Add the noodle water off the heat. On the flame the starch hits hot oil and splits; off it, the starch emulsifies and the sauce clings instead of sliding off.",
].join("\n");

export function validateEntry(text: string, label = "entry"): string {
  if (text !== text.trimEnd()) {
    throw new Error(label + " has trailing whitespace");
  }
  const trimmed = text.trim();
  if (trimmed.length < MIN_LENGTH || trimmed.length > MAX_LENGTH) {
    throw new Error(
      label + " must be " + MIN_LENGTH + "-" + MAX_LENGTH + " characters, got " + trimmed.length,
    );
  }
  return trimmed;
}

function main(): void {
  const line = validateEntry(headline, "headline");
  const card = entry.trim();
  if (card.length < CARD_MIN || card.length > CARD_MAX) {
    throw new Error("card must be " + CARD_MIN + "-" + CARD_MAX + " characters, got " + card.length);
  }
  const target = resolve(process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt");
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, card + "\n", "utf8");
  console.log(card);
  console.log("");
  console.log("headline length: " + line.length);
  console.log("card length: " + card.length);
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  main();
}
