# Calendar XL — TRMNL Agent Skills & Autonomous Local Workflow

This repository integrates **[`usetrmnl/trmnl-agent-skills`](https://github.com/usetrmnl/trmnl-agent-skills)** and **[`usetrmnl/trmnlp`](https://github.com/usetrmnl/trmnlp)** (`v0.35+`) so AI coding agents (Claude Code, GitHub Copilot, OpenAI Codex, Gemini CLI, Cursor, OpenCode, Antigravity) can build, lint, render, screenshot, and test Calendar XL autonomously.

## 1. Read First — Official TRMNL Production References

The bundled references in `.claude/skills/trmnl/references/` are **verbatim copies** of the prompts TRMNL's own production AI assistant and MCP server use:

| # | Reference | What it covers |
|---|---|---|
| 1 | [`.claude/skills/trmnl/SKILL.md`](.claude/skills/trmnl/SKILL.md) | Complete TRMNL skill overview, MCP server setup (`https://trmnl.com/mcp`), and tool name mapping |
| 2 | [`.claude/skills/trmnl/references/agent_prompt.md`](.claude/skills/trmnl/references/agent_prompt.md) | Core rules: data-first hard gate, mandatory workflows, view dimensions (`800×480`, `800×240`, `400×480`, `400×240`), layout system, image dithering, no-custom-styles, no-emojis, common mistakes |
| 3 | [`.claude/skills/trmnl/references/template_guide.md`](.claude/skills/trmnl/references/template_guide.md) | Complete TRMNL Framework 3.4 design system reference — every framework class, layout pattern, chart code, item component, and custom-fields YAML schema |
| 4 | [`.claude/skills/trmnl/references/framework_v3_guide.md`](.claude/skills/trmnl/references/framework_v3_guide.md) | Framework v3 supplement: chromatic palette (`text--red`, `bg--blue`, etc.), CSS variables, label variants, `TRMNLCharts`, `TRMNLMaps`, `image--adaptive`, and v3 migration patterns |

## 2. Project Layout (`trmnlp` Standard)

```text
trmnl-calendar-xl/
├── .trmnlp.yml                   # Local dev config, mock custom_fields & sample merge variables
├── bin/trmnlp                    # Official CLI wrapper (local `trmnl_preview` gem or `trmnl/trmnlp` Docker image)
├── src/
│   ├── settings.yml              # Plugin configuration (`id: 261373`, `strategy: plugin_merge`, `framework_version: 3.4.7`, `custom_fields`)
│   ├── shared.liquid             # Shared Liquid setup, demo mode, NOW/NEXT/LATER derivation, hero sizing, and `{% template %}` partials
│   ├── full.liquid               # Full screen view (800×480 OG / 1040×780 X)
│   ├── half_horizontal.liquid    # Half horizontal view (800×240 OG / 1020×380 X)
│   ├── half_vertical.liquid      # Half vertical view (400×480 OG / 505×760 X)
│   └── quadrant.liquid           # Quadrant view (400×240 OG / 505×380 X)
├── tests/
│   ├── plugin_spec.rb            # RSpec headless browser tests (`it_behaves_like 'a publishable recipe'`, 239 examples)
│   ├── LAYOUT_TESTS.md           # Auto-generated visual test gallery (OG, OG Color, TRMNL X, Kindle)
│   └── images/                   # 192 committed scenario screenshots referenced by `LAYOUT_TESTS.md`
├── scripts/
│   ├── generate-layout-tests-md.js # Builds `tests/LAYOUT_TESTS.md` and copies screenshots into `tests/images/`
│   ├── render-previews.js        # Deterministic 16-image demo renderer (OG & X, Landscape & Portrait)
│   ├── test-visual.js            # Pixel-diff visual regression suite against `assets/demo/`
│   └── validate-json.js          # JSON payload validator
└── assets/
    ├── icons/                    # Plugin icons
    └── demo/                     # Sample JSON payloads, 16 monochrome baselines, and 4 color demo PNGs
```

## 3. Calendar XL Architecture & Merge Rules

- **Plugin Merge only**: Calendar XL derives NOW, NEXT, and LATER directly from the merged `calendar_source` (`plugin_instance_select`, `plugin_keyname: google_calendar`) events array. Do not add backend-contract examples unless a backend is actually introduced.
- **NOW / NEXT / LATER hierarchy**: Preserve the glanceable hierarchy from [docs/PRD.md](docs/PRD.md). All-day events stay out of NOW and NEXT.
- **Shared logic**: Keep common derivation, demo mode, and `{% template %}` partials (`section_label`, `title_bar`, `error_state`) in `src/shared.liquid`.
- **Test payload**: Use `assets/demo/trmnl-plugin-merge-snapshot.json` (namespaced merge payload), not a flat event list.

## 4. Autonomous Agent Verification Workflow

Whenever you create or modify files in `src/` or `.trmnlp.yml`, **always** run both the official `trmnlp` checks and the visual regression suite before finishing:

### Step 1: Static Linter (`trmnlp lint`)
```bash
./bin/trmnlp lint --format json
```
Runs all 36 official TRMNL lint checks against `src/settings.yml`, custom field definitions, Liquid filters/syntax, Framework 3.4 classes/prefixes, and upload size limits. Fix all reported issues before proceeding.

### Step 2: Headless Browser & Publishable Recipe Tests (`trmnlp test`)
```bash
./bin/trmnlp test --report report
npm run layout:report
```
Renders all 4 layouts in headless Firefox via Selenium WebDriver, runs `tests/plugin_spec.rb` (`it_behaves_like 'a publishable recipe'`, `have_no_overflow`, `have_no_problems`, `have_no_cut_text`, dark mode, portrait, TRMNL OG `og_png`, TRMNL OG Color `og_bwry`, TRMNL X `v2`, and 7 data-variation scenarios), writes `report/index.html`, and refreshes `tests/LAYOUT_TESTS.md` + `tests/images/`.

### Step 3: Demo Previews & Visual Regression (`npm test` / `npm run render:demo`)
1. Run `npm test` (`npm run validate && npm run test:visual`) to validate JSON/YAML and diff all 16 rendered layouts (TRMNL OG Landscape/Portrait + TRMNL X Landscape/Portrait × 4 layouts) against the baselines in `assets/demo/`.
2. If layout changes are intentional and visual diffs are expected, run `npm run render:demo` (`scripts/render-previews.js`) to regenerate all 16 preview PNGs in `assets/demo/`, visually inspect the updated images, and re-run `npm test` before committing.

### Step 4: Build Screenshots (`trmnlp build --png` / `npm run build:color`)
```bash
./bin/trmnlp build --png
npm run build:color
```
Generates `_build/*.png` and `_build/*.html` for quick local inspection (including `color-4bwry` 4-color ePaper rendering via `npm run build:color`).

### Step 5: Push to TRMNL Recipe Master (`trmnlp push`)
`src/settings.yml` is linked to the Calendar XL recipe master (`id: 261373`). **Only push when the user explicitly asks to publish/push**, and only after Steps 1–3 pass:
```bash
./bin/trmnlp push
```
- Authentication is stored locally via `./bin/trmnlp login` (never commit API keys).
- Before pushing major `custom_fields` or template changes, you can diff against the live plugin by cloning `261373` into a temporary/scratch directory (`./bin/trmnlp clone <tmp> 261373`) to verify no breaking field renames.
- Note: `trmnlp push` rewrites `src/settings.yml` with the server's YAML formatting (which can violate `.yamllint.yml` line-length/indentation rules); run `npm run validate` afterwards and restore clean formatting if committing.

## 5. Non-Negotiable TRMNL Framework 3.4 Rules

1. **NO Custom CSS or Inline Styles**: Never use `<style>` blocks or inline `style="..."` attributes (only exception: `style="width: X%"` on `.fill` inside `.progress-bar`).
2. **NO Emojis**: Emojis render as blank tofu boxes on e-ink hardware. Use text labels, semantic badges, or monochromatic SVGs with `image--adaptive`.
3. **NO `<div class="view">` Wrapper in View Templates**: TRMNL's host layout provides `.screen` and `.view` automatically. Each view template (`src/full.liquid`, etc.) must start directly with `<div class="layout ...">`, followed by `{% render "title_bar", ... %}` as a sibling.
4. **Valid Framework Classes & Prefixes**: Verify element sizes at [Element Sizes](https://trmnl.com/framework/docs/3.4/element_sizes) (`title`/`label` stop at `xxlarge`; `description` starts at `base`; no `value--medium` or `title--medium` — use `--base`; no negative spacing like `-mt--2`).
5. **Form Builder & Recipe Hygiene**: Use plural `trmnl.plugin_settings.custom_fields_values` (never `custom_field_values`), write select label/value pairs as unquoted YAML mappings, use `boolean` instead of Yes/No `select`, and include a non-Discord author contact in `author_bio`.
6. **Data-First & Graceful Empty States**: Always guard against missing/empty data and display a clean fallback (`error_state` / `FREE`) when unconfigured or idle.
7. **Overflow & Responsive Portrait Hygiene**: Add `w--full w--max-full w--min-0` to flex/grid containers and `data-value-fit` spans; step down initial `value--*` sizes in `src/shared.liquid` for long words/titles (since `data-value-fit-max-height` constrains height, not single-word width); use `md:portrait:*` and `lg:portrait:*` when overriding `md:*` / `lg:*`; and keep color accents (`bg--red`, `bg--yellow`) to semantic pills so monochrome contrast stays crisp.
