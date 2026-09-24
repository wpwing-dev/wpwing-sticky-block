#!/usr/bin/env bash
set -euo pipefail

# Full Release Automation: Git Merge develop -> master + Tag + WordPress.org SVN
# Usage:
#   bash tools/release.sh [--dry-run]

DRY_RUN=false
for arg in "$@"; do
	case "$arg" in
		--dry-run)
			DRY_RUN=true
			;;
	esac
done

SRC_DIR="src"
PLUGIN_SLUG="wpwing-sticky-block"

echo "=== Automated Release Process ==="

# 1. Ensure current branch is develop
CURRENT_BRANCH=$(git rev-parse --abbrev-ref HEAD)
if [ "$CURRENT_BRANCH" != "develop" ]; then
	echo "Error: Releases must be initiated from the 'develop' branch. (Current branch: $CURRENT_BRANCH)" >&2
	exit 1
fi

# 2. Ensure working directory is clean
if [ -n "$(git status --porcelain)" ]; then
	echo "Error: Working directory has uncommitted changes. Please commit or stash before releasing." >&2
	git status --short
	exit 1
fi

# 3. Check version consistency
echo "Verifying version strings..."
make check

VERSION=$(grep 'Version:' "${SRC_DIR}/${PLUGIN_SLUG}.php" | grep -o '[0-9]\+\.[0-9]\+\.[0-9]\+' | head -1)
TAG_NAME="v${VERSION}"
echo "Target release version: ${VERSION} (Tag: ${TAG_NAME})"

# 4. Check if git tag already exists
if git rev-parse "$TAG_NAME" >/dev/null 2>&1; then
	if [ "$DRY_RUN" = true ]; then
		echo "Notice: Git tag ${TAG_NAME} already exists (dry-run will continue)."
	else
		echo "Error: Git tag ${TAG_NAME} already exists." >&2
		exit 1
	fi
fi

# 5. Run lint and quality checks
echo "Running quality checks..."
npm run lint:js
npm run lint:css

if [ "$DRY_RUN" = true ]; then
	echo ""
	echo "=== DRY-RUN MODE ==="
	echo "1. Would checkout master"
	echo "2. Would merge develop into master with commit 'release: v${VERSION}'"
	echo "3. Would create git tag ${TAG_NAME}"
	echo "4. Would run WordPress.org SVN deployment (running dry-run preview now...)"
	echo ""
	bash tools/deploy-svn.sh --dry-run
	echo ""
	echo "Dry-run complete. You remain on develop branch. No changes were committed to master or SVN."
	exit 0
fi

# 6. User confirmation
echo ""
read -r -p "Ready to merge develop into master, tag ${TAG_NAME}, and deploy to WordPress.org? (y/N) " confirm
if [[ ! "$confirm" =~ ^[Yy]$ ]]; then
	echo "Release aborted by user."
	exit 1
fi

# 7. Checkout master and merge develop
echo "Switching to master..."
git checkout master

echo "Merging develop into master..."
git merge develop --no-ff -m "release: v${VERSION}"

# 8. Create Git tag
echo "Tagging ${TAG_NAME}..."
git tag -a "${TAG_NAME}" -m "Release ${TAG_NAME}"

# 9. Deploy to SVN
echo "Deploying to WordPress.org SVN..."
if ! bash tools/deploy-svn.sh; then
	echo "Error: SVN deployment failed. You are currently on master branch." >&2
	exit 1
fi

# 10. Switch back to develop
echo "Returning to develop branch..."
git checkout develop

echo ""
echo "=== Release v${VERSION} Successfully Completed! ==="
echo "Git master updated, tag ${TAG_NAME} created, SVN deployed. You are now back on develop."
