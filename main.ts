import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { card, headline } from "./sentence.ts";

const MIN_LENGTH = 1;
const MAX_LENGTH = 199;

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