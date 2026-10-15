# Shared Agent Instructions

These rules apply to all coding agents working in this repository.

## Git Commits

- Always use a concise, single-line commit message.
- Do not create a commit body unless explicitly requested.

## Git Workflow

- Default branch for all development work is `develop`. Commit all changes to `develop`.
- `master` is strictly reserved for final, tagged release versions.
- Do not commit directly to `master`.
- Releases are executed from `develop` via `make release` (or `make release-dry` to preview), which merges `develop` into `master`, tags `vX.Y.Z`, and deploys to WordPress.org SVN.

## Editor & File Handling

- Do not open modified files in the user's editor. Perform all file operations strictly on disk in the background to avoid dirty in-memory editor buffer conflicts.
