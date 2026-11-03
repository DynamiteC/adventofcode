# Advent of Code task runner.
# Days live under days/<year>/dayXX/. YEAR defaults to 2026 (override with
# YEAR=2025 or by setting AOC_YEAR in .env).
# Usage:
#   make new D=01                  scaffold days/2026/day01 from templates
#   make fetch D=01                download input.txt + puzzle.md (needs AOC_SESSION)
#   make test D=01                 run one day's example test
#   make solve D=01                run a day against input.txt with timing
#   make solve D=03 YEAR=2025      run an archived 2025 day
#   make test                      run every test
#   make typecheck                 type-check the whole project

.PHONY: new fetch test solve typecheck install help
.DEFAULT_GOAL := help

# Normalize D: allow D=1 or D=01, pad to two digits.
PAD = $(shell printf '%02d' $(D) 2>/dev/null)
# YEAR defaults to AOC_YEAR env or 2026 (the current season).
YEAR ?= $(or $(AOC_YEAR),2026)

install:
	pnpm install

new:
ifndef D
	$(error D is required, e.g. make new D=01 [YEAR=2026])
endif
	pnpm new $(D) $(YEAR)

fetch:
ifndef D
	$(error D is required, e.g. make fetch D=01 [YEAR=2026])
endif
	pnpm fetch $(D) $(YEAR)

test:
ifdef D
	pnpm vitest run days/$(YEAR)/day$(PAD)
else
	pnpm test
endif

solve:
ifndef D
	$(error D is required, e.g. make solve D=01 [YEAR=2026])
endif
	pnpm solve $(D) $(YEAR)

typecheck:
	pnpm typecheck

help:
	@echo "Advent of Code targets (days live under days/<year>/dayXX, YEAR defaults to 2026):"
	@echo "  make new D=01                scaffold a new day (days/2026/day01)"
	@echo "  make fetch D=01              download input.txt + puzzle.md (needs AOC_SESSION in .env)"
	@echo "  make test D=01               run one day's example test"
	@echo "  make test                    run all tests"
	@echo "  make solve D=01              run against input.txt with timing"
	@echo "  make solve D=03 YEAR=2025    run an archived 2025 day"
	@echo "  make typecheck               type-check the project"
	@echo "  make install                 install dependencies"
