/**
 * Day 02: Fulminating Farmland.
 * Part 1: total distance a robot travels visiting colors on a repeating roygbv track.
 * Part 2: rearrange the program greedily so every move is as long as possible.
 * part1 and part2 are pure functions of the raw input string.
 */

const COLORS = "roygbv";

function stepDistance(from: number, to: number): number {
  return ((to - from + COLORS.length - 1) % COLORS.length) + 1;
}

export function part1(input: string): number {
  let position = 0;
  let total = 0;
  for (const color of input.trim()) {
    const target = COLORS.indexOf(color);
    if (target === -1) throw new Error(`Unknown waypoint color: ${color}`);
    total += stepDistance(position, target);
    position = target;
  }
  return total;
}

/** Greedy: always take the available color with the longest move. O(6n). */
export function part2(input: string): number {
  const remaining: number[] = new Array<number>(COLORS.length).fill(0);
  for (const color of input.trim()) {
    const index = COLORS.indexOf(color);
    if (index === -1) throw new Error(`Unknown waypoint color: ${color}`);
    remaining[index] = (remaining[index] ?? 0) + 1;
  }
  let position = 0;
  let total = 0;
  for (let left = remaining.reduce((a, b) => a + b, 0); left > 0; left--) {
    let best = -1;
    let bestDistance = 0;
    for (let color = 0; color < COLORS.length; color++) {
      if (!remaining[color]) continue;
      const distance = stepDistance(position, color);
      if (distance > bestDistance) {
        best = color;
        bestDistance = distance;
      }
    }
    remaining[best] = (remaining[best] ?? 0) - 1;
    total += bestDistance;
    position = best;
  }
  return total;
}
