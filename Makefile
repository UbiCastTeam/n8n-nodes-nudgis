.DEFAULT_GOAL := help

.PHONY: help install build lint test test-e2e run pack clean

help:
	@printf "Usage: make <target>\n\n"
	@printf "%-10s %s\n" "install" "Install dependencies"
	@printf "%-10s %s\n" "build"   "Build the project"
	@printf "%-10s %s\n" "lint"    "Run the linter"
	@printf "%-10s %s\n" "test"    "Run the unit and request tests"
	@printf "%-10s %s\n" "test-e2e" "Run the end-to-end tests (Docker, secrets in .env)"
	@printf "%-10s %s\n" "dev"     "Start development server"
	@printf "%-10s %s\n" "pack"     "Generate archive"
	@printf "%-10s %s\n" "clean"   "Remove build artifacts"

install:
	npm install

build:
	npm run build

lint:
	npm run lint

test:
	npm test

test-e2e:
	[ ! -f .env ] || . ./.env; npm run test:e2e

run: install
	N8N_UNVERIFIED_PACKAGES_ENABLED=1 npm_config_allow_scripts=sqlite3 npm run dev

pack:
	npm pack --pack-destination dist/

clean:
	rm -rf dist node_modules/.cache
