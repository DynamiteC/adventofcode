import { lines } from "@utils";

/**
 * Day 01: Dusty Shed.
 * Multiply together the three IDs that appear most often.
 * part1 and part2 are pure functions of the raw input string.
 */

export function part1(input: string): number {
  const counts = new Map<number, number>();
  for (const row of lines(input)) {
    const id = Number(row.trim());
    counts.set(id, (counts.get(id) ?? 0) + 1);
  }
  const top = [...counts.entries()].sort((a, b) => b[1] - a[1]).slice(0, 3);
  return top.reduce((product, [id]) => product * id, 1);
}

export function part2(input: string): number {
  const rows = lines(input);
  // TODO: implement Part 2.
  return rows.length;
}
