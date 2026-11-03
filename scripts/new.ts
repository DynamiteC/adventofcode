#!/usr/bin/env tsx
/**
 * Day generator. Usage: pnpm new <day> [year]  or  make new D=01 [YEAR=2026]
 * Creates days/<year>/dayXX/{solution.ts, solution.test.ts, example.txt,
 * input.txt} from templates/. Idempotent: never overwrites an existing file.
 * Year resolves as: CLI arg > AOC_YEAR env > 2026 (the current season).
 */
import { mkdirSync, existsSync, readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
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
    console.error("Usage: pnpm new <day> [year]   (e.g. pnpm new 1 or pnpm new 01 2026)");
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

function writeIfAbsent(path: string, content: string): void {
  if (existsSync(path)) {
    console.log(`  skip   ${rel(path)} (exists)`);
    return;
  }
  writeFileSync(path, content);
  console.log(`  create ${rel(path)}`);
}

function rel(path: string): string {
  return path.startsWith(root) ? path.slice(root.length + 1) : path;
}

function renderTemplate(name: string, day: string): string {
  const tmpl = readFileSync(join(root, "templates", name), "utf8");
  return tmpl.replaceAll("__DAY__", day);
}

loadEnv();

const day = normalizeDay(process.argv[2]);
const year = resolveYear(process.argv[3]);
const dayDir = join(root, "days", String(year), `day${day}`);
mkdirSync(dayDir, { recursive: true });

console.log(`Scaffolding days/${year}/day${day}:`);
writeIfAbsent(join(dayDir, "solution.ts"), renderTemplate("solution.ts.tmpl", day));
writeIfAbsent(join(dayDir, "solution.test.ts"), renderTemplate("solution.test.ts.tmpl", day));
writeIfAbsent(join(dayDir, "example.txt"), "");
writeIfAbsent(join(dayDir, "input.txt"), "");

console.log(`\nNext:`);
console.log(`  1. Paste the sample into days/${year}/day${day}/example.txt`);
console.log(`  2. Paste your puzzle input into days/${year}/day${day}/input.txt`);
console.log(`  3. Set expected sample outputs in solution.test.ts`);
console.log(`  4. make test D=${day}   then   make solve D=${day}`);
