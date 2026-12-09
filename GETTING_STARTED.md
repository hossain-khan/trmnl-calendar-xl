# Getting Started

Calendar XL renders entirely from TRMNL Plugin Merge data supplied by a native calendar plugin.

## 1. Add a Native Calendar Plugin

Create or connect a native TRMNL calendar source such as Google Calendar. Confirm that it produces the fields shown in [assets/demo/trmnl-plugin-data-calendar.json](assets/demo/trmnl-plugin-data-calendar.json).

## 2. Select the Calendar Source in Plugin Settings

Add your native **Google Calendar** plugin to a playlist (you can hide it to save a screen slot so TRMNL keeps refreshing it), then open Calendar XL's plugin settings and choose that Google Calendar instance from the **Calendar Source** dropdown. The merged payload is resolved automatically via `calendar_source` (`plugin_instance_select`) — no manual merge namespace edit is required in the templates.

## 3. Configure the Optional UI Fields

Calendar XL defines its settings in [src/settings.yml](src/settings.yml):

- **Calendar Source** — select your Google Calendar plugin instance from the dropdown
- **Capitalize Event Text** — optional; displays event names in ALL CAPS (`false` default in schema; capitalized unless explicitly `"false"`)
- **Show All-Day Events** — optional; displays active all-day events (trips, holidays, birthdays) in a dedicated `ALL DAY EVENTS` section instead of extra LATER items
- **Demo Mode** — optional; shows synthetic sample events to protect personal data in public previews (enabled by default — turn off once your calendar is connected)

Time format and event formatting come from the merged calendar payload.

## 4. Local Preview & Automated Verification (`trmnlp`)

Use the bundled `./bin/trmnlp` CLI wrapper (Docker or local `trmnl_preview` gem) to develop and test locally:

```bash
./bin/trmnlp serve                 # Live local preview server
./bin/trmnlp lint --format json    # Official 36-rule TRMNL static linter
./bin/trmnlp test --report report  # Headless Firefox suite (239 examples: OG, OG Color, TRMNL X, Kindle)
npm run layout:report              # Refresh tests/LAYOUT_TESTS.md + tests/images/
npm run build:color                # Render 4-color ePaper (color-4bwry) PNGs in _build/
npm test                           # JSON/YAML validation + 16 visual regression checks
```

Use [assets/demo/trmnl-plugin-merge-snapshot.json](assets/demo/trmnl-plugin-merge-snapshot.json) if you also test manually in the TRMNL Markup Editor (or [assets/demo/trmnl-plugin-data-calendar.json](assets/demo/trmnl-plugin-data-calendar.json) for the raw unwrapped calendar payload).

## 5. Verify Each Layout

Each view template in `src/` follows the hierarchy in [docs/PRD.md](docs/PRD.md):

- [src/full.liquid](src/full.liquid): NOW dominates (red badge on color ePaper), NEXT (yellow badge) and LATER / ALL DAY EVENTS support.
- [src/half_horizontal.liquid](src/half_horizontal.liquid): hero on left, NEXT panel on right.
- [src/half_vertical.liquid](src/half_vertical.liquid): hero on top, NEXT panel below.
- [src/quadrant.liquid](src/quadrant.liquid): single full-height NOW/NEXT hero.

## 6. Refresh Expectations

Calendar XL defaults to a **15-minute** refresh interval (`refresh_interval: 15` in [src/settings.yml](src/settings.yml)) and derives NOW, NEXT, and LATER at render time from the merged event list. Keep your source Google Calendar plugin active (or hidden) in a playlist so TRMNL refreshes its data regularly.

## Framework Classes Reference

### Layout
```liquid
<!-- Flexbox -->
<div class="flex flex--row flex--center-x flex--center-y gap--medium h--full">

<!-- Grid -->
<div class="grid grid--cols-2 gap--small">

<!-- Spacing -->
<div class="p--2 mb--small">
```

### Typography
```liquid
<span class="value value--large md:value--xlarge">42</span>
<span class="title title--base md:title--large">Heading</span>
<span class="label">Label</span>
<span class="description">Description text</span>
```

### Visual
```liquid
<div class="bg--white rounded outline text--center">
<img class="image image--contain image-dither">
```

### Responsive
```liquid
<!-- Size breakpoints -->
sm: (600px+)
md: (800px+)
lg: (1024px+)

<!-- Orientation -->
portrait:

<!-- Bit-depth -->
1bit: 2bit: 4bit: 8bit:
```

## Troubleshooting

**Templates not rendering?**
- Run `./bin/trmnlp lint --format json` to catch Liquid syntax errors or invalid Framework 3.4 classes.
- Confirm `demo_mode` is turned off once your Google Calendar is connected, and that your Google Calendar instance is selected in **Calendar Source**.
- Test with [assets/demo/trmnl-plugin-merge-snapshot.json](assets/demo/trmnl-plugin-merge-snapshot.json) before debugging live data.

**Layout breaks on some devices?**
- Run `./bin/trmnlp test --report report` and inspect [tests/LAYOUT_TESTS.md](tests/LAYOUT_TESTS.md) across OG, OG Color, TRMNL X, and Kindle in both orientations.
- Pair `w--full w--max-full w--min-0` on flex/grid containers and use `md:portrait:*` / `lg:portrait:*` when overriding `md:*` / `lg:*`.

**Data not displaying?**
- Confirm your Google Calendar plugin is added to a playlist (can be hidden) and selected in **Calendar Source**.
- Verify the merged calendar payload exposes `events` with `start_full`, `end_full`, `start`, and `end`.

**Text overflowing?**
- Use `data-clamp="2"` on secondary cards and `data-value-fit="true"` on hero values.
- Step down initial `value--*` sizes in `src/shared.liquid` for long words or titles (`primary_max_word_len`).

## Need Help?

- Check [TRMNL Framework Docs](https://trmnl.com/framework)
- Read [Plugin Guides](https://help.trmnl.com/en/collections/7820559-plugin-guides)
- Review [Liquid Documentation](https://shopify.github.io/liquid/)
- Check [AGENTS.md](AGENTS.md) for project-specific agent guidance and verification workflows
