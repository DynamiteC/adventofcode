import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { part1, part2 } from "./solution.js";

const example = readFileSync(
  fileURLToPath(new URL("./example.txt", import.meta.url)),
  "utf8",
);

/**
 * The example test is the red-green gate. Fill in the expected sample
 * outputs from puzzle.md, then make them pass before running real input.
 */
describe("day 02", () => {
  it("part1 matches the sample", () => {
    expect(part1(example)).toBe(16);
    expect(part1("roygbv")).toBe(11);
    expect(part1("vbgyor")).toBe(30);
    expect(part1("vvvvvv")).toBe(35);
  });

  it("part2 matches the sample", () => {
    expect(part2("rybryb")).toBe(32);
    expect(part2("vrvbvg")).toBe(33);
    expect(part2("groovyyoyo")).toBe(55);
    expect(part2("roygbvroygbvroygbv")).toBe(103);
  });
});
