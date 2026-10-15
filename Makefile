PLUGIN_SLUG = wpwing-sticky-block
SRC_DIR     = src
DIST_DIR    = dist
BUILD_DIR   = $(DIST_DIR)/$(PLUGIN_SLUG)

.DEFAULT_GOAL := help

help: ## Show available commands
	@grep -E '^[a-zA-Z0-9_-]+:.*?## .*$$' $(MAKEFILE_LIST) | \
		awk 'BEGIN {FS = ":.*?## "}; {printf "\033[36m%-20s\033[0m %s\n", $$1, $$2}'
.PHONY: help

build: ## Build the block assets
	npm run build
.PHONY: build

assets: build ## Build the block assets (alias for build)
.PHONY: assets

dist: clean-build build ## Build the distributable plugin zip into dist/
	mkdir -p $(BUILD_DIR)
	rsync -r --exclude-from=.distignore $(SRC_DIR)/ $(BUILD_DIR)/
	cd $(DIST_DIR) && zip -qr $(PLUGIN_SLUG).zip $(PLUGIN_SLUG)/
	rm -rf $(BUILD_DIR)
	unzip -t $(DIST_DIR)/$(PLUGIN_SLUG).zip > /dev/null
	@echo "Built: $(DIST_DIR)/$(PLUGIN_SLUG).zip"
.PHONY: dist

clean-build: ## Remove the staging build dir
	rm -rf $(BUILD_DIR)
.PHONY: clean-build

clean: ## Remove the entire dist directory
	rm -rf $(DIST_DIR)
.PHONY: clean

test-e2e: ## Run all Playwright tests
	npm run test:e2e
.PHONY: test-e2e

test-e2e-backend: ## Run WordPress backend Playwright tests
	npm run test:e2e:backend
.PHONY: test-e2e-backend

lint-js: ## Lint JavaScript
	npm run lint:js
.PHONY: lint-js

lint-css: ## Lint CSS
	npm run lint:css
.PHONY: lint-css

version: ## Bump version strings - usage: make version V=2.12.0
	@[ -n "$(V)" ] || (echo "Usage: make version V=2.12.0" && exit 1)
	sed -i "s/\\(Version:[[:space:]]*\\)[0-9][0-9.]*/\\1$(V)/" $(SRC_DIR)/$(PLUGIN_SLUG).php
	sed -i "s/\\(Stable tag:[[:space:]]*\\)[0-9][0-9.]*/\\1$(V)/" $(SRC_DIR)/readme.txt
	sed -i "s/\"version\": \".*\"/\"version\": \"$(V)\"/" package.json
	sed -i "s/\"version\": \".*\"/\"version\": \"$(V)\"/" $(SRC_DIR)/assets/src/block.json
	python3 -c "import re,pathlib;p=pathlib.Path('package-lock.json');s=p.read_text();p.write_text(re.sub(r'(\"version\": \")[^\"]+(\")', r'\g<1>$(V)\g<2>', s, count=2))"
	@echo "Version bumped to $(V)"
.PHONY: version

check: ## Verify version strings are consistent across all files
	@V=$$(grep 'Version:' $(SRC_DIR)/$(PLUGIN_SLUG).php | grep -o '[0-9]\+\.[0-9]\+\.[0-9]\+' | head -1); \
	echo "Checking version $$V ..."; \
	errors=0; \
	grep -q "\"version\": \"$$V\"" package.json                        || { echo "  FAIL: version in package.json"; errors=1; }; \
	grep -q "\"version\": \"$$V\"" $(SRC_DIR)/assets/src/block.json     || { echo "  FAIL: version in block.json"; errors=1; }; \
	grep -qP "Stable tag:\\s+$$V" $(SRC_DIR)/readme.txt                   || { echo "  FAIL: Stable tag in readme.txt"; errors=1; }; \
	[ $$errors -eq 0 ] && echo "  All version strings match $$V" || exit 1
.PHONY: check

dev: ## Start local WordPress development environment
	docker compose up -d --wait db wordpress
	docker compose run --rm wpcli
	docker compose up -d caddy
	@echo ""
	@echo "Site:  https://sticky-block.local"
	@echo "Admin: https://sticky-block.local/wp-admin  (admin / password)"
	@echo ""
	@echo "First time? Run: make caddy-trust"
.PHONY: dev

demo-content: ## Create missing sticky behavior demo pages
	docker compose run --rm wpcli sh /docker/wordpress/demo-content.sh
.PHONY: demo-content

demo-reset: ## Delete and recreate sticky behavior demo pages
	docker compose run --rm wpcli sh /docker/wordpress/demo-content.sh reset
	docker compose run --rm wpcli sh /docker/wordpress/demo-content.sh
.PHONY: demo-reset

screenshots: ## Capture WordPress.org listing screenshots into wporg-assets/ and update readme.txt captions
	$(MAKE) dev
	$(MAKE) demo-content
	npm run screenshots
.PHONY: screenshots

make-pot: ## Regenerate the translation template from PHP and JS source strings
	docker compose run --rm wpcli wp i18n make-pot /var/www/html/wp-content/plugins/wpwing-sticky-block /var/www/html/wp-content/plugins/wpwing-sticky-block/languages/wpwing-sticky-block.pot --allow-root
.PHONY: make-pot

make-mo: ## Compile languages/*.po into .mo (PHP) and per-script .json (JS) translation files
	docker compose run --rm wpcli wp i18n make-mo /var/www/html/wp-content/plugins/wpwing-sticky-block/languages --allow-root
	docker compose run --rm wpcli wp i18n make-json /var/www/html/wp-content/plugins/wpwing-sticky-block/languages --no-purge --allow-root
.PHONY: make-mo

caddy-trust: ## Trust Caddy's local CA (run once per machine, requires sudo)
	@echo "Waiting for Caddy to generate its CA..."
	@sleep 3
	docker compose cp caddy:/data/caddy/pki/authorities/local/root.crt /tmp/caddy-root.crt
	sudo cp /tmp/caddy-root.crt /usr/local/share/ca-certificates/caddy-sticky-block.crt
	sudo update-ca-certificates
	@echo "Done. Restart your browser."
.PHONY: caddy-trust

dev-stop: ## Stop the local WordPress environment
	docker compose down
.PHONY: dev-stop

env-reset: ## Remove containers, volumes, and the local database
	docker compose down -v
.PHONY: env-reset

release: ## Merge develop to master, tag, and deploy release to WordPress.org SVN
	bash tools/release.sh
.PHONY: release

release-dry: ## Preview release merge and dry-run SVN deployment from develop
	bash tools/release.sh --dry-run
.PHONY: release-dry

release-svn: ## Deploy release to WordPress.org SVN directly
	bash tools/deploy-svn.sh
.PHONY: release-svn

release-svn-dry: ## Dry-run deploy to WordPress.org SVN (preview changes without committing)
	bash tools/deploy-svn.sh --dry-run
.PHONY: release-svn-dry
