# Claude Code Instructions

## Shared Rules

- Read and follow the repository root `AGENTS.md`.

## Code Comments

- Keep comments **minimal** — only add them when the intent is not obvious from the code itself.
- Prefer **single-line comments** (`//`, `#`, etc.) over block or multi-line comments.
- Never comment on what the code does if the code is already self-explanatory.
- Avoid redundant comments like `// increment i` above `i++`.
- If a comment is needed, make it concise — one short line is the target.
- Do not use JSDoc, docstrings, or block comment headers unless explicitly asked.

## Punctuation

- Use a plain hyphen (`-`) as a separator in prose and changelogs. Never use an en-dash (`–`) or em-dash (`—`).

## Git

- Default branch for all development work is `develop`. Commit all changes to `develop`.
- `master` is strictly reserved for final, tagged release versions.
- Never push to remote (`origin`). Pushing to GitHub is handled manually by the user on weekends.
- Releases are executed from `develop` via `make release` (or `make release-dry` to preview), which merges `develop` into `master`, tags `vX.Y.Z`, and deploys to WordPress.org SVN.

## Editor & File Handling

- Do not open modified files in the user's editor. Perform all file operations strictly on disk in the background to avoid dirty in-memory editor buffer conflicts.
