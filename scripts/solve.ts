#!/usr/bin/env tsx
/**
 * Solve runner. Usage: pnpm solve <day> [year]  or  make solve D=01 [YEAR=2025]
 * Runs part1 and part2 against days/<year>/dayXX/input.txt with microsecond
 * timing. Year resolves as: CLI arg > AOC_YEAR env > 2026 (the current season).
 */
import { existsSync, readFileSync } from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";
import { dirname, join } from "node:path";

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const DEFAULT_YEAR = 2026;

function loadEnv(): void {
  const envPath = join(root, ".env");
  if (!existsSync(envPath)) return;
  for (const line of readFileSync(envPath, "utf8").split("\n")) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    const value = trimmed.slice(eq + 1).trim();
    if (!(key in process.env)) process.env[key] = value;
  }
}

function normalizeDay(raw: string | undefined): string {
  if (!raw) {
    console.error("Usage: pnpm solve <day> [year]   (e.g. pnpm solve 01 2025)");
    process.exit(1);
  }
  const n = Number(raw);
  if (!Number.isInteger(n) || n < 1 || n > 25) {
    console.error(`Invalid day "${raw}". Expected an integer 1-25.`);
    process.exit(1);
  }
  return String(n).padStart(2, "0");
}

function resolveYear(raw: string | undefined): number {
  const year = Number(raw ?? process.env.AOC_YEAR ?? DEFAULT_YEAR);
  if (!Number.isInteger(year) || year < 2015 || year > 2100) {
    console.error(`Invalid year "${raw ?? ""}". Expected a year like 2026.`);
    process.exit(1);
  }
  return year;
}

function formatMicros(ms: number): string {
  const micros = ms * 1000;
  const label =
    micros < 1000
      ? `${micros.toFixed(1)} us`
      : ms < 1000
        ? `${ms.toFixed(3)} ms`
        : `${(ms / 1000).toFixed(3)} s`;
  const flag = ms > 100 ? "  (over 100ms target)" : "";
  return `${label}${flag}`;
}

type Solver = (input: string) => unknown;

function run(label: string, fn: Solver, input: string): void {
  const start = performance.now();
  try {
    const result = fn(input);
    const elapsed = performance.now() - start;
    console.log(`${label}: ${result}`);
    console.log(`  time: ${formatMicros(elapsed)}`);
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    console.log(`${label}: skipped (${message})`);
  }
}

loadEnv();

const day = normalizeDay(process.argv[2]);
const year = resolveYear(process.argv[3]);
const dayDir = join(root, "days", String(year), `day${day}`);
const inputPath = join(dayDir, "input.txt");
const solutionPath = join(dayDir, "solution.ts");

if (!existsSync(solutionPath)) {
  console.error(
    `No solution at days/${year}/day${day}/solution.ts. Run: make new D=${day} YEAR=${year}`,
  );
  process.exit(1);
}
if (!existsSync(inputPath) || readFileSync(inputPath, "utf8").trim() === "") {
  console.error(`days/${year}/day${day}/input.txt is empty. Paste your puzzle input first.`);
  process.exit(1);
}

const input = readFileSync(inputPath, "utf8");
const mod = (await import(pathToFileURL(solutionPath).href)) as {
  part1: Solver;
  part2: Solver;
};

console.log(`${year} day${day}:`);
run("Part 1", mod.part1, input);
run("Part 2", mod.part2, input);
