---
name: ui-qa
description: >-
  Run background headless UI QA on local web apps using gstack's Playwright
  daemon with deterministic DOM/i18n probes, Gemini multimodal visual auditing,
  switchable A/B arms (dom_only, vision_only, hybrid), HTML replay reports, and
  automatic AGY token/cache telemetry. Use when asked to test a local web UI,
  check i18n/layout/aesthetics in the background, run a DOM-vs-screenshot A/B
  comparison, label dogfood findings, or inspect UI QA telemetry stats.
---

# GStack UI QA (`/ui-qa`)

Use this skill to test local web apps in a background headless Chromium daemon (`~/src/gstack/browse/dist/browse`) while logging step payloads, Layer-1 DOM/i18n probes, and real AGY token/cache costs into `telemetry.jsonl`.

## Driver & References

- Driver CLI: `~/.gemini/config/plugins/gstack-ui-qa/scripts/qa-driver.mjs` (fallback: `~/src/gstack-ui-qa/scripts/qa-driver.mjs`)
- Token backfill script: `~/.gemini/config/plugins/gstack-ui-qa/scripts/sync-tokens-hook.py`
- Visual rubric: [references/aesthetic-rubric.md](references/aesthetic-rubric.md)
- i18n checklist: [references/i18n-checklist.md](references/i18n-checklist.md)

## Workflow 1: Single-Arm Dogfood Audit (Default: `hybrid` + `medium`)

Never load bulk QA screenshots directly into the main coding conversation. Always delegate browser execution and screenshot inspection to the bundled `ui-qa-auditor` subagent via `invoke_subagent`:

- `TypeName`: `"ui-qa-auditor"`
- `Role`: `"UI QA Auditor (<arm>)"`
- `Prompt`: Include target URL (`http://localhost:...`), desired `arm` (`hybrid` default, or `dom_only` / `vision_only`), `resolution` (`medium` default, or `low` / `high`), test flows/locales/viewports, and the current workspace path (`--project-dir`) so `git_commit` is recorded.

For long pages, lazy-loaded sections, or a `100vh` scroll panel, ask the auditor to use `--annotate viewport` on each settled view in `hybrid` or `vision_only`. Scroll the page or the panel between captures. Bare `--annotate` on a screenshot step uses the full-page `browse snapshot -i -a`. On tall pages its labels can shrink, and off-screen labels can appear over blank areas where content was clipped or has not loaded.

When the subagent finishes, its `Stop` hook automatically joins exact `input_tokens`, `cache_read_tokens`, `output_tokens`, `cache_hit_rate`, and post-image turn latency ratio from `transcript.jsonl` into `telemetry.jsonl` and refreshes `report.html`.

## Workflow 2: Paired A/B Comparison (`dom_only` vs `vision_only` vs `hybrid`)

To compare DOM tree vs screenshot cost and defect recall on the same local commit:

1. Launch 2 or 3 parallel `ui-qa-auditor` subagents on the **same URL, flows, and commit**, varying only `--arm` (e.g. `dom_only`, `vision_only`, `hybrid`) and/or `--resolution` (`low`, `medium`, `high`).
   - Run them sequentially if they mutate shared backend state, or pass separate sessions/routes when read-only.
2. After all runs finish, run:
   ```bash
   python3 ~/.gemini/config/plugins/gstack-ui-qa/scripts/sync-tokens-hook.py backfill
   node ~/.gemini/config/plugins/gstack-ui-qa/scripts/qa-driver.mjs stats
   ```
3. Present the side-by-side comparison (uncached tokens, cache hit rate, wall time, screenshots, defects found by category, and clickable links to each `report.html`).

## Workflow 3: 3-Second Dogfood Labeling & Stats

When the user reviews a run's findings and tells you which ones are real bugs (`tp`), false positives (`fp`), or missed bugs (`fn`):

```bash
node ~/.gemini/config/plugins/gstack-ui-qa/scripts/qa-driver.mjs label --run <run_id> --finding F01 --verdict tp
node ~/.gemini/config/plugins/gstack-ui-qa/scripts/qa-driver.mjs label --run <run_id> --finding F02 --verdict fp --note "intentional ellipsis"
node ~/.gemini/config/plugins/gstack-ui-qa/scripts/qa-driver.mjs label --run <run_id> --verdict fn --category aesthetic --title "Modal header misaligned on mobile"
node ~/.gemini/config/plugins/gstack-ui-qa/scripts/qa-driver.mjs stats
```
