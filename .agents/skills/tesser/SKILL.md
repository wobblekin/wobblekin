---
name: tesser
description: Run wobblekin's tests, build or dev server on tesser boxes. Use for any test, typecheck, build or running page in wobblekin, or when a wobblekin box misbehaves.
---

# tesser

For tesser itself, `tesser --help`. There is no sign-in, database or env file.

## Checks
A test box can start without dependencies, so install first.
- `tesser exec -- 'npm install && npm test'`
- `tesser exec -- 'npm install && npm run typecheck'`
- `tesser exec -- 'npm install && npm run build'`

## Running site
`BOX=$(tesser dev web)` prints the box; the site is on port 5173. Load pages
with `tesser browser "$BOX"`. After edits, `tesser sync "$BOX"` (add
`--restart` after changing dependencies).

## When it breaks
`tesser status <box>`, then `tesser logs <box>`. Remove boxes you made with
`tesser rm <box>`.
