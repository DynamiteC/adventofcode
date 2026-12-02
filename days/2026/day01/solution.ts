import { lines } from "@utils";

/**
 * Day 01: Dusty Shed.
 * Part 1: multiply the three most frequent IDs.
 * Part 2: multiply the three least frequent IDs.
 * part1 and part2 are pure functions of the raw input string.
 */

const TOP_COUNT = 3;

function rankedIds(input: string): string[] {
  const counts = new Map<string, number>();
  for (const id of lines(input)) {
    counts.set(id, (counts.get(id) ?? 0) + 1);
  }
  return [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([id]) => id);
}

function productOf(ids: string[]): number {
  return ids.reduce((product, id) => product * Number(id), 1);
}

export function part1(input: string): number {
  return productOf(rankedIds(input).slice(0, TOP_COUNT));
}

export function part2(input: string): number {
  return productOf(rankedIds(input).slice(-TOP_COUNT));
}
