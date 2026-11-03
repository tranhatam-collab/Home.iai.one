# home.iai.one Partial Cross-Machine Handoff

- **Status:** `PARTIAL_RECOVERY_HANDOFF`
- **Base:** `main@9e46cf8af5c9d6b3cb457ec081ee8556968ccc4b`
- **Branch:** `OMCODE/partial-cross-machine-handoff-20261103`
- **Release authority:** none

This branch preserves the only readable local source addition: `_redirects` aliases for privacy, terms, support and contact pages.

Eight tracked worktree paths were still macOS FileProvider placeholders and could not be compared with the remote baseline:

```text
README.md
about.html
assets/ecosystem-map.js
assets/launchpad.js
contact.html
ecosystem.html
privacy.html
style.css
```

Local `.DS_Store`, Git metadata and lock artifacts are excluded. The branch is not a complete reconstruction and is not authorized for deployment until the blocked paths are recovered or independently proven identical to the pinned baseline.

## Validation receipt

- All four redirect targets exist in the pinned baseline: PASS.
- `git diff --check`: PASS.
- Raw credential scan over the two handoff files: PASS, zero findings.
- Functional browser test and Cloudflare deployment: NOT CHECKED.
