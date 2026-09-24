---
name: release-svn
description: Deploy a tagged plugin release to WordPress.org Subversion (SVN) with sanity checks, asset syncing, and tag creation
---

# Deploy Plugin Release to WordPress.org SVN

Automates staging, tagging, and committing new plugin versions to the WordPress.org Subversion repository.

## Pre-flight Checklist (Run before triggering release)

## Pre-flight Checklist (Run before triggering release)

1. **On develop branch with clean working directory:**
   All changes must be finalized, tested, and committed to `develop`:
   ```bash
   git branch --show-current  # must be develop
   git status                 # must be clean
   ```
2. **Version synchronized:**
   All version locations (`wpwing-sticky-block.php`, `readme.txt`, `package.json`, `block.json`) must match:
   ```bash
   make check
   ```
3. **Quality checks green:**
   ```bash
   npm run lint:js
   npm run lint:css
   npm run build
   ```

## Deployment Procedure

### 1. Dry Run (Preview changes)
Always preview the pending release from `develop`:
```bash
make release-dry
```
This verifies your working directory, linters, and previews the SVN deployment without modifying `master` or committing to SVN.

### 2. Live Automated Release
From the `develop` branch, run:
```bash
make release
```
Confirm the prompt when asked. The automated script will:
1. Re-verify version strings via `make check`.
2. Run linters (`npm run lint:js`, `npm run lint:css`).
3. Switch to `master` and merge `develop` with `--no-ff`.
4. Create an annotated Git tag `v<version>` on `master`.
5. Run the WordPress.org SVN deployment (`tools/deploy-svn.sh`).
6. Switch back to `develop` branch ready for continued development.

## Post-release Verification

1. Inspect the new tag online:
   `https://plugins.trac.wordpress.org/browser/wpwing-sticky-block/tags/<version>`
2. Check the listing page after 5-10 minutes to verify "Stable tag" and "Last updated":
   `https://wordpress.org/plugins/wpwing-sticky-block/`

## Troubleshooting

- **Path not found / out of date (`E155011` / `E160013`):**
  Never delete files from a tag that does not exist on the server. Always update `trunk/` first and create the tag directly from `trunk/` (`svn cp trunk tags/<version>`).
- **SVN authentication:**
  Subversion uses credentials cached in `~/.subversion/`. If prompted, provide your WordPress.org username and application password.
