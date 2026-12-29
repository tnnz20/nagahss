.DEFAULT_GOAL := help
.PHONY: help install dev build generate preview lint lint-fix typecheck format format-check test check hooks-install

help:
	@echo "Application:"
	@echo "  install            Install dependencies"
	@echo "  dev                Start Nuxt dev server"
	@echo "  build              Build production application"
	@echo "  generate           Generate static site"
	@echo "  preview            Preview production build"
	@echo ""
	@echo "Quality & Tooling:"
	@echo "  lint               Run ESLint"
	@echo "  lint-fix           Fix ESLint issues"
	@echo "  typecheck          Run TypeScript check"
	@echo "  format             Format files with Prettier"
	@echo "  format-check       Check formatting with Prettier"
	@echo "  test               Run Vitest unit tests"
	@echo "  check              Run format-check, lint, typecheck, and test"
	@echo "  hooks-install      Install Lefthook Git hooks"

install:
	pnpm install

dev:
	pnpm run dev

build:
	pnpm run build

generate:
	pnpm run generate

preview:
	pnpm run preview

lint:
	pnpm run lint

lint-fix:
	pnpm run lint:fix

typecheck:
	pnpm run typecheck

format:
	pnpm run format

format-check:
	pnpm run format:check

test:
	pnpm run test

check: format-check lint typecheck test

hooks-install:
	pnpm run hooks:install
