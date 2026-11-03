# Advent of Code

https://adventofcode.com/

Solutions in TypeScript (pnpm + vitest). Days are grouped by year under
`days/<year>/dayXX/`. New work defaults to the 2026 season; override the year
with `YEAR=2025` on any make target or by setting `AOC_YEAR` in `.env`.

## Seasons

- **2025** (archived under `days/2025/`): 5 stars.
  - Day 01: both parts complete.
  - Day 02: both parts complete.
  - Day 03: Part 1 complete (Part 2 not attempted).
- **2026**: upcoming (puzzles unlock Dec 1, 2026).

## Commands

- `make new D=01` scaffold a new day (`days/2026/day01`).
- `make fetch D=01` download `input.txt` + `puzzle.md` (needs `AOC_SESSION` in `.env`).
- `make test D=01` run a day's example test; `make test` runs all.
- `make solve D=01` run against `input.txt` with timing.
- `make solve D=03 YEAR=2025` run an archived 2025 day.
- `make typecheck` type-check the project.
