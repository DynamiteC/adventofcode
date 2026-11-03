# AGENTS.md

Advent of Code solutions. TypeScript, pnpm, vitest. See `.kiro/steering/aoc-workflow.md` for the full per-puzzle workflow.

## Stack

- Runtime: Node 22, TypeScript via `tsx` (no build step for solutions).
- Test runner: vitest.
- Package manager: pnpm.
- Task runner: GNU make.

## Layout

Days are grouped by year under `days/<year>/`. New work defaults to 2026; the
2025 season is archived under `days/2025/`.

```
src/utils/              reusable helpers (parse, grid, pathfinding, memo, range)
scripts/                generator, fetcher, solve runner
days/<year>/dayXX/       solution.ts, solution.test.ts, example.txt (tracked)
                         input.txt, puzzle.md (gitignored)
templates/              files copied by the generator
```

## Workflow (summary)

1. Read `puzzle.md` and `example.txt` before coding.
2. Discuss complexity and data structures before complex Part 2 optimizations.
3. Example test must pass before running against real input.
4. Benchmark both parts every run. Target under 100ms per part.

## Commands

Year defaults to 2026 (override with `YEAR=2025` or `AOC_YEAR` in `.env`).

- `make new D=01` create a day from templates (`days/2026/day01`).
- `make fetch D=01` download input.txt + puzzle.md (needs `AOC_SESSION`).
- `make test D=01` run the example unit test.
- `make solve D=01` run against input.txt with timing.
- `make solve D=03 YEAR=2025` run an archived 2025 day.
- `pnpm test` run all tests.

## Rules

- `part1`/`part2` are pure functions of the raw input string.
- Never commit `input.txt` or `puzzle.md`. `example.txt` IS tracked (sample cases).
- Prefer helpers in `src/utils` over re-implementing grid or graph logic per day.
