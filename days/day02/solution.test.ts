import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { part1, part2 } from "./solution.js";

const example = readFileSync(
  fileURLToPath(new URL("./example.txt", import.meta.url)),
  "utf8",
);

/**
 * The example test is the red-green gate. Part 1 (blocks repeated exactly
 * twice) sums to 1227775554; Part 2 (blocks repeated at least twice) sums to
 * 4174379265.
 */
describe("day 02: Gift Shop", () => {
  it("part1 matches the sample", () => {
    expect(part1(example)).toBe(1227775554);
  });

  it("part2 matches the sample", () => {
    expect(part2(example)).toBe(4174379265);
  });
});
