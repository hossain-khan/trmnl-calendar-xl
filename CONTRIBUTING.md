# Contributing

Contributions should improve Calendar XL as a Merge-based TRMNL plugin, not reintroduce generic template scaffolding.

## Reporting Issues

Open an issue with:

- A clear description of the problem
- The template or doc affected
- The merged payload shape involved, when relevant
- Screenshots if the problem is visual

## Submitting Changes

1. Fork the repository.
2. Create a focused branch.
3. Keep the change set narrow.
4. Update documentation when behavior changes.
5. Open a pull request with a concise description and screenshots for layout changes.

## Development Guidelines

- Use TRMNL Framework 3.4 utility classes only — no custom `<style>` blocks or inline `style="..."` attributes, and no emojis.
- Keep shared logic in [src/shared.liquid](src/shared.liquid).
- Preserve the Now / Next / Later hierarchy from [docs/PRD.md](docs/PRD.md).
- Keep docs aligned with the current Merge-only architecture.
- Do not add backend-contract examples unless the repository actually gains a backend.

## Merge-Specific Rules

- The merge namespace is resolved automatically via the `calendar_source` custom field — no per-file namespace update is needed when the calendar instance changes.
- Test with a namespaced payload such as [assets/demo/trmnl-plugin-merge-snapshot.json](assets/demo/trmnl-plugin-merge-snapshot.json), not with a flat event list.
- Verify NOW and NEXT still ignore all-day events unless the product decision changes.

## Testing Expectations

Before opening a pull request, run the full local validation suite:

```bash
./bin/trmnlp lint --format json
./bin/trmnlp test --report report
npm run layout:report
npm test
npm run build:color
```

This verifies:
- All 36 official TRMNL lint rules (`src/settings.yml`, custom fields, Liquid syntax, Framework 3.4 classes)
- Full, half horizontal, half vertical, and quadrant layouts across TRMNL OG (`og_png`), OG Color (`og_bwry`), TRMNL X (`v2`), and Kindle (`amazon_kindle_2024`) in landscape and portrait
- All 7 data-variation scenarios (short titles, long titles, no upcoming events, free now, concurrent events, all-day events, 24h future events)
- JSON/YAML validation and 16 pixel-diff visual regression checks against `assets/demo/`

## Documentation Expectations

Update these when relevant:

- [README.md](README.md) for architecture and usage changes
- [GETTING_STARTED.md](GETTING_STARTED.md) for workflow changes
- [docs/TECHNICAL_SKETCH.md](docs/TECHNICAL_SKETCH.md) for implementation details
- [AGENTS.md](AGENTS.md) for project-specific agent guidance and local `trmnlp` / visual regression workflows

## Questions

- Review [README.md](README.md)
- Review [GETTING_STARTED.md](GETTING_STARTED.md)
- Review [docs/TECHNICAL_SKETCH.md](docs/TECHNICAL_SKETCH.md)
- Review [AGENTS.md](AGENTS.md)
