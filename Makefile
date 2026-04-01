.PHONY: help install serve dev build preview clean

help:
	@echo "Available targets:"
	@echo "  make install  - Install dependencies"
	@echo "  make serve    - Run local dev server"
	@echo "  make dev      - Alias for serve"
	@echo "  make build    - Build production output"
	@echo "  make preview  - Preview production build locally"
	@echo "  make clean    - Remove build artifacts"

install:
	npm install

serve:
	npm run dev

dev: serve

build:
	npm run build

preview:
	npm run preview

clean:
	rm -rf dist .astro
