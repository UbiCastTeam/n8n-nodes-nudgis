.DEFAULT_GOAL := help

.PHONY: help install build lint dev start test clean

help:
	@printf "Usage: make <target>\n\n"
	@printf "%-10s %s\n" "install" "Install dependencies"
	@printf "%-10s %s\n" "build"   "Build the project"
	@printf "%-10s %s\n" "lint"    "Run the linter"
	@printf "%-10s %s\n" "dev"     "Start development server"
	@printf "%-10s %s\n" "pack"     "Generate archive"
	@printf "%-10s %s\n" "clean"   "Remove build artifacts"

install:
	npm install

build:
	npm run build

lint:
	npm run lint

dev:
	N8N_UNVERIFIED_PACKAGES_ENABLED=1 npm run dev

pack:
	npm pack

clean:
	rm -rf dist node_modules/.cache
