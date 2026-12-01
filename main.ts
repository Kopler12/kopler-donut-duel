import { mkdirSync, writeFileSync } from "node:fs";

// Donut Duel: The 1 kg High-Protein Recipe
// Writes the complete donut recipe to /output/entry.txt.
// Gate: UTF-8 text of 1 to 1000 characters (see GATE_MAX_CHARS below).
// The recipe string is the entry itself: dough, method, toppings, tips.

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = `${OUTPUT_DIR}/entry.txt`;
const GATE_MIN_CHARS = 1;
const GATE_MAX_CHARS = 1000;

const recipe = `THE 1 KG HIGH-PROTEIN DONUT - soft, golden, never greasy. Makes 36 donuts.

DOUGH: 1000 g high-protein flour, 14 g instant yeast, 120 g sugar, 12 g salt, 4 eggs (200 g), 380 ml warm milk (35 C), 100 g soft butter.

1. Mix flour, yeast, sugar, salt. Add eggs and milk; knead 8 min. Add butter; knead 4 min more until smooth and stretchy.
2. Cover; proof 60-90 min at 27-30 C until doubled.
3. Roll 1.5 cm thick; cut 8 cm rings. Proof 30-40 min until puffy - poke test: dent springs back slowly.
4. Fry at 175-180 C, 60-90 sec per side, until deep golden. Drain on a rack.

TOPPINGS: (1) Vanilla glaze: 200 g icing sugar + 3 tbsp milk + 1 tsp vanilla. (2) Cinnamon sugar: 150 g sugar + 2 tsp cinnamon; toss warm donuts.

3 FAIL-PROOF TIPS: (1) Keep oil at 175-180 C with a thermometer - cool oil makes greasy donuts. (2) Never over-proof: if the poke dent stays, fry now; over-proofed donuts collapse. (3) Fry in small batches; drain on a rack, not paper, so steam escapes and the crust stays crisp.`;

// Validates the recipe against the competition gate and writes it out.
// Kept as a function so the entry point stays a single readable call.
function writeEntry(text: string): void {
  if (text.length < GATE_MIN_CHARS || text.length > GATE_MAX_CHARS) {
    throw new Error(`Recipe is ${text.length} characters; gate is ${GATE_MIN_CHARS}-${GATE_MAX_CHARS}.`);
  }
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(OUTPUT_FILE, text, "utf8");
  console.log(`Wrote ${OUTPUT_FILE} (${text.length} characters)`);
}

writeEntry(recipe);
