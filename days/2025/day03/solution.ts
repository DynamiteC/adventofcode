import { lines } from "@utils";

/**
 * Day 03 (2025): Lobby.
 * Each line is a bank of single-digit joltages. Turn on exactly two batteries,
 * keeping their original order, to form a two-digit number (first = tens,
 * second = units). Part 1 sums the maximum such number per bank.
 *
 * Per bank O(n): scan left to right tracking the best tens digit seen so far
 * (the max prefix digit); for each position as the units digit, the best pair
 * is prefixMax*10 + current. Overall max over all split points wins.
 */

function maxJoltage(bank: string): number {
  let best = 0;
  let tens = bank.charCodeAt(0) - 48; // first digit is the only tens candidate so far
  for (let j = 1; j < bank.length; j++) {
    const units = bank.charCodeAt(j) - 48;
    const pair = tens * 10 + units;
    if (pair > best) best = pair;
    if (units > tens) tens = units; // extend the prefix max for later units
  }
  return best;
}

export function part1(input: string): number {
  let total = 0;
  for (const bank of lines(input)) total += maxJoltage(bank);
  return total;
}

export function part2(input: string): number {
  void input;
  throw new Error("Part 2 not yet implemented");
}
