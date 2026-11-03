import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { part1, part2 } from "./solution.js";

const example = readFileSync(
  fileURLToPath(new URL("./example.txt", import.meta.url)),
  "utf8",
);

/**
 * The example test is the red-green gate. Max two-digit joltage per bank
 * (98 + 89 + 78 + 92) sums to 357.
 */
describe("day 03: Lobby", () => {
  it("part1 matches the sample", () => {
    expect(part1(example)).toBe(357);
  });

  it.skip("part2 matches the sample", () => {
    expect(part2(example)).toBe(0); // TODO: fill once Part 2 unlocks
  });
});
