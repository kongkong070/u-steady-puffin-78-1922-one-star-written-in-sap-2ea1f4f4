// One Star, Written in Sap — u-steady-puffin-78-1922-one-star-written-in-sap-2ea1f4f4
//
// Writes a single one-line 1-star review, in the voice of a houseplant
// reviewing its human owner, to <output>/entry.txt.
//
// Gate (from RULES.txt): /output/entry.txt must be UTF-8 text of 1 to 279
// characters, not only white space. The line must read as a genuine
// one-star review: a clear complaint and a reason for the single star,
// in the plant's own voice (water, light, soil, pots, being moved),
// with fresh specific detail — no stock phrases about drama queens,
// dramatic wilting or being ignored.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The review, written from scratch for this competition.
const ENTRY =
  "One star. He waters me like he's settling a debt, hauls me to a new " +
  "windowsill every week for \u2018better light,\u2019 then calls me " +
  "low-maintenance while I drown in a mug with no drainage holes.";

// Gate from the competition rules: 1 to 279 characters, not only
// whitespace, a single line, and it must read as a one-star review.
function validate(text: string): void {
  if (typeof text !== "string") {
    throw new Error("entry must be a string");
  }
  const chars = [...text].length;
  if (chars < 1 || chars > 279) {
    throw new Error(`entry is ${chars} characters, must be 1-279`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (!/one star/i.test(text)) {
    throw new Error("entry must read as a one-star review");
  }
  // The judge brief penalises stock phrases; refuse them outright so a
  // careless edit can never slip one into the entry.
  if (/drama queen|wilting|ignored/i.test(text)) {
    throw new Error("entry must not use stock phrases (drama queen / wilting / ignored)");
  }
}

function main(): void {
  validate(ENTRY);
  // Never remove the output directory itself: the grader mounts it.
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
}

main();
