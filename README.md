[![Connections](https://trmnl-badges.gohk.xyz/badge/connections?recipe=261373)](https://trmnl.com/recipes/261373) [![Installs](https://trmnl-badges.gohk.xyz/badge/installs?recipe=261373)](https://trmnl.com/recipes/261373) [![Forks](https://trmnl-badges.gohk.xyz/badge/forks?recipe=261373)](https://trmnl.com/recipes/261373)

# Calendar XL 📅

Same old calendar, but XL. **NOW** front and center, **NEXT** at a glance, **LATER** in the wings — readable from across the room. No squinting required.

Built for TRMNL e-ink displays: big type, strong hierarchy, zero clutter. You know what's happening *right now*, what's up *next*, and what's coming *later* — all at a glance from your desk, shelf, or wall.

> 🔌 Requires a native **Google Calendar** plugin connected via Plugin Merge.

## 🚀 Getting Started

Install the 📆 [Calendar XL recipe](https://trmnl.com/recipes/261373) from the TRMNL catalog.

## 🖥️ Layout Demo

### Monochrome (TRMNL OG & X)

| Full | Half Horizontal |
|:---:|:---:|
| ![Full layout](assets/demo/preview-full.png) | ![Half Horizontal layout](assets/demo/preview-half-horizontal.png) |
| **Half Vertical** | **Quadrant** |
| ![Half Vertical layout](assets/demo/preview-half-vertical.png) | ![Quadrant layout](assets/demo/preview-quadrant.png) |

### 4-Color ePaper (`color-4bwry` / `og_bwry`)

| Full | Half Horizontal |
|:---:|:---:|
| ![Full color layout](assets/demo/preview-color-full.png) | ![Half Horizontal color layout](assets/demo/preview-color-half-horizontal.png) |
| **Half Vertical** | **Quadrant** |
| ![Half Vertical color layout](assets/demo/preview-color-half-vertical.png) | ![Quadrant color layout](assets/demo/preview-color-quadrant.png) |

> 📸 See all 192 verified previews across TRMNL OG, OG Color, TRMNL X, Kindle, landscape/portrait orientations, and data edge cases in [tests/LAYOUT_TESTS.md](tests/LAYOUT_TESTS.md).

## 🎛️ Plugin Settings

| Field | Description |
|---|---|
| **Calendar Source** | Pick your Google Calendar plugin instance from the dropdown |
| **Capitalize Event Text** | Show event names in ALL CAPS (on by default) |
| **Show All-Day Events** | Show active all-day events (trips, holidays, birthdays) instead of extra LATER items |
| **Demo Mode** | Shows sample events to protect your data in previews (turn off once connected) |

## ⚠️ Known Constraints

- Only **Google Calendar** is supported via `plugin_instance_select`. Other calendar providers (Apple, Outlook, ICS) would need their own field.
- The quadrant layout shows only the NOW/NEXT hero — no LATER list.

## 📚 Resources

- [TRMNL Framework](https://trmnl.com/framework)
- [Plugin Guides](https://help.trmnl.com/en/collections/7820559-plugin-guides)
- [Device Models](https://trmnl.com/api/models)
- [Plugin Data using Plugin Merge](https://docs.trmnl.com/go/private-api/plugin-data)

## 🤝 Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for the repo-specific workflow.
For technical implementation details, see [docs/TECHNICAL_SKETCH.md](docs/TECHNICAL_SKETCH.md).
