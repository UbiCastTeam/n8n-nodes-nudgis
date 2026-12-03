.DEFAULT_GOAL := help

.PHONY: help install build lint run pack clean

help:
	@printf "Usage: make <target>\n\n"
	@printf "%-10s %s\n" "install" "Install dependencies"
	@printf "%-10s %s\n" "build"   "Build the project"
	@printf "%-10s %s\n" "lint"    "Run the linter"
	@printf "%-10s %s\n" "run"     "Start development server"
	@printf "%-10s %s\n" "pack"     "Generate archive"
	@printf "%-10s %s\n" "clean"   "Remove build artifacts"

install:
	npm install

build:
	npm run build

lint:
	npm run lint

run: install
	N8N_UNVERIFIED_PACKAGES_ENABLED=1 npm_config_allow_scripts=sqlite3 npm run dev

pack:
	npm pack --pack-destination dist/

clean:
	rm -rf dist node_modules/.cache
