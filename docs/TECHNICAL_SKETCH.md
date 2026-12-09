# Technical Sketch

This document describes the current implementation in this repository.

## Architecture

Calendar XL is Merge-only — there is no backend, API adapter, or pre-derivation step.

- A native TRMNL **Google Calendar** plugin provides the source data.
- Calendar XL receives that data through **TRMNL Plugin Merge** via the `calendar_source` custom field (`plugin_instance_select`, `plugin_keyname: google_calendar`).
- The user selects their Google Calendar instance from the plugin settings dropdown — no hardcoded merge namespace in the templates.
- The Liquid templates derive NOW, NEXT, and LATER directly from the merged `events` array.

The shared setup lives in [src/shared.liquid](../src/shared.liquid) and is included by all layout files:

- [src/full.liquid](../src/full.liquid)
- [src/half_horizontal.liquid](../src/half_horizontal.liquid)
- [src/half_vertical.liquid](../src/half_vertical.liquid)
- [src/quadrant.liquid](../src/quadrant.liquid)

## Merge Data Shape

TRMNL Plugin Merge exposes native plugin data under a namespaced root shaped like `plugin_keyname_plugin_setting_id`.

Use [assets/demo/trmnl-plugin-merge-snapshot.json](../assets/demo/trmnl-plugin-merge-snapshot.json) as the reference payload. It shows the shape the layouts are written against:

```json
{
  "google_calendar_123456": {
    "events": [
      {
        "summary": "Deep Work",
        "date_time": "2026-03-17T14:00:00-04:00",
        "all_day": false,
        "start_full": "2026-03-17T14:00:00-04:00",
        "end_full": "2026-03-17T16:00:00-04:00",
        "start": "2:00 PM",
        "end": "4:00 PM"
      }
    ],
    "time_format": "am/pm",
    "date_format": "%a, %b %-d",
    "today_in_tz": "2026-03-17T00:00:00-04:00",
    "event_layout": "schedule"
  }
}
```

## Fields Used By The Templates

From the merged calendar node:

- `events`
- `events[].summary`
- `events[].date_time`
- `events[].all_day`
- `events[].start_full`
- `events[].end_full`
- `events[].start`
- `events[].end`
- `today_in_tz`
- `date_format`
- `time_format`
- `event_layout`

From plugin custom fields ([src/settings.yml](../src/settings.yml)):

- `calendar_source` — resolves to the merged Google Calendar node (`plugin_instance_select`)
- `capitalize_text` — optional boolean; ALL CAPS event names
- `show_all_day_events` — optional boolean; replaces LATER with active `ALL DAY EVENTS` when enabled
- `demo_mode` — optional boolean; synthetic sample events for previews (default `true`)

## Derivation Logic

Each layout follows the same flow via `shared.liquid`:

1. Read `calendar.events` from the merged namespace.
2. Compute `now_ts` from the current render time.
3. Walk the event list once to select `current_event` (active) and `next_event` (upcoming).
4. Render LATER by walking future events and skipping the already-selected `next_event`.
5. Derive date and time labels from `today_in_tz` and `time_format`.

## Event Selection Rules

- `current_event` — first non-all-day event where `start_full <= now < end_full`.
- `next_event` — first non-all-day event where `start_full > now`.
- LATER — future timed events after now, excluding `primary_event` and `display_next_event`.
- All-day events are excluded from NOW, NEXT, and timed LATER; when `show_all_day_events` is `"true"` and active all-day events exist (`end_full > now`), the LATER panel renders an `ALL DAY EVENTS` section instead.
- When no current event exists, `next_event` is promoted into the hero (or the hero shows `FREE` if no timed events remain).
- Hero sizing (`hero_size_full`, `hero_size_half_h`, `hero_size_narrow`) steps down initial `value--*` classes in `src/shared.liquid` when `primary_event_display.size >= 45` or `primary_max_word_len >= 10` so long titles and unbreakable words never clip horizontally or vertically.
- Semantic color accents via `section_label` (`accent: 'red'` for active `NOW`, `accent: 'yellow'` for `NEXT`, `ALL DAY EVENTS`, and promoted `NEXT`/`FREE`) render vividly on 4-color ePaper (`og_bwry` / `color-4bwry`) while preserving crisp contrast on monochrome TRMNL OG and TRMNL X.

## Smart Time Labels

Time display adapts based on whether the event is today or a future day:

- **Same day** → time range: `12:00 PM – 1:00 PM`
- **Different day, timed** → date + start time: `MAR 19 AT 12:00 PM`
- **Different day, all-day** → date only: `MAR 20`

These are computed in `shared.liquid` as `primary_event_time_label` and `next_event_time_label`.

## Layout Notes

### Full

- NOW panel uses the strongest inverted treatment (top 60% of height).
- NEXT and LATER share the bottom row as a 2-column grid.
- `later_limit` adapts by device size and orientation (2–4 items).

### Half Horizontal

- Hero (NOW or NEXT) occupies the left two-thirds (`col--span-2` of a 3-column grid).
- NEXT panel is on the right third.

### Half Vertical

- Hero (NOW or NEXT) occupies the top two-thirds (`h--[67cqh]`).
- NEXT panel fills the remaining space below.

### Quadrant

- Single full-height hero shows NOW or NEXT — whichever is most immediately relevant.
- No LATER or context block is shown.

## Known Constraints

- The merge namespace is resolved automatically from `calendar_source`; no per-file update is needed when the calendar instance changes.
- The `later_limit` is derived dynamically in `shared.liquid` based on `device_size` and `is_portrait`.
- The quadrant layout shows only the primary hero — no LATER or context block.
- `current_time_label` is derived from the device render time; `current_date_label` comes from the merged `today_in_tz`.
- Only Google Calendar is supported via `plugin_keyname: google_calendar`.

## Reference Payloads

- [assets/demo/trmnl-plugin-merge-snapshot.json](../assets/demo/trmnl-plugin-merge-snapshot.json) — namespaced merge payload for layout testing
- [assets/demo/trmnl-plugin-data-calendar.json](../assets/demo/trmnl-plugin-data-calendar.json) — raw native calendar payload without the merge wrapper

## Testing Guidance

- Run `./bin/trmnlp lint --format json` to verify all 36 official TRMNL lint checks against Framework `3.4.7`.
- Run `./bin/trmnlp test --report report` to execute all 239 RSpec headless Firefox tests across TRMNL OG (`og_png`), OG Color (`og_bwry`), TRMNL X (`v2`), and Kindle (`amazon_kindle_2024`) in both orientations and all 7 data-variation scenarios.
- Run `npm run layout:report` to refresh [tests/LAYOUT_TESTS.md](../tests/LAYOUT_TESTS.md) and `tests/images/`.
- Run `npm test` to validate JSON/YAML and run the 16 pixel-diff visual regression checks against `assets/demo/`.
- Run `npm run build:color` to inspect 4-color ePaper (`color-4bwry`) renders in `_build/`.
