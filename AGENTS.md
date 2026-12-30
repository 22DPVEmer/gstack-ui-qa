# AGENTS.md — Contributor Guide for Coding Agents

Short, concrete rules for any AI coding agent (Claude Code, Codex, Antigravity, DSH, Pi, Cursor, etc.) contributing to `gstack-ui-qa`.

## Core Invariants

1. **Do not modify upstream `gstack`.** This repo only wraps `~/src/gstack/browse/dist/browse` (or `GSTACK_BROWSE_BIN`).
2. **Keep `scripts/qa-driver.mjs`, `scripts/dom-probes.js`, and `scripts/report-builder.mjs` host-agnostic.** Host-specific manifests, hooks, and transcript parsers belong under host adapter directories (`.claude-plugin/`, `.codex-plugin/`, `.agents/`, `adapters/dsh/`, `adapters/pi/`) or behind explicit host detection in `scripts/sync-tokens-hook.py`.
3. **Zero extra npm dependencies for core scripts.** Stick to Node built-ins (`node:fs`, `node:path`, `node:child_process`, `node:crypto`) and Python stdlib so any agent can run them straight out of a clone.
4. **Never commit `data/`, screenshots, local URLs, or telemetry logs.** Put temporary verification fixtures under `os.tmpdir()` and clean them up.
5. **Preserve strict A/B arm separation.**
   - `dom_only`: never expose or read screenshots.
   - `vision_only`: never expose raw/pruned AXTree text to the auditing agent (still measure hidden size in telemetry).
   - `hybrid`: expose pruned AXTree + probes on all steps, screenshots on key settled views.
6. **Preserve the `QA_RUN_ID=<run_id>` anchor line** printed by `qa-driver.mjs start`; token-sync hooks match it in transcripts.

## Quick Verification Commands

```bash
node --check scripts/qa-driver.mjs
node --check scripts/dom-probes.js
node --check scripts/report-builder.mjs
python3 -m py_compile scripts/sync-tokens-hook.py
node scripts/qa-driver.mjs --help
```

If you have `~/src/gstack/browse/dist/browse` built locally, test end-to-end against a disposable local static server on `127.0.0.1` with `QA_DATA_DIR=/tmp/gstack-ui-qa-test` so you don't pollute `data/`.

## PR Expectations

- One task from `README.md` per PR.
- Include reproduction evidence (before/after) and the exact verification commands you ran.
- If a host adapter (e.g., Pi or DSH) cannot be runtime-tested in your environment, state that explicitly in the PR description instead of claiming it passed.
