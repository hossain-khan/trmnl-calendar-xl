# Calendar XL — Layout & Data Variation Test Gallery

> Auto-generated from `report/report.json` via `node scripts/generate-layout-tests-md.js` after running `./bin/trmnlp test --report report`.
> Screenshots are copied into `tests/images/` so they render directly on GitHub.

## Summary

- **Total RSpec examples:** 239
- **Passed:** 239
- **Failed:** 0

| Scenario | Passed | Failed | Total |
| :--- | :---: | :---: | :---: |
| [short_titles](#short-titles) | 24 | 0 | 24 |
| [long_titles](#long-titles) | 24 | 0 | 24 |
| [no_upcoming_events](#no-upcoming-events) | 24 | 0 | 24 |
| [free_now_upcoming](#free-now-upcoming) | 24 | 0 | 24 |
| [concurrent_events](#concurrent-events) | 24 | 0 | 24 |
| [all_day_events](#all-day-events) | 24 | 0 | 24 |
| [twenty_four_hour_future](#twenty-four-hour-future) | 24 | 0 | 24 |
| [demo_mode_matrix](#demo-mode-device--orientation-matrix) | 24 | 0 | 24 |

<a id="short-titles"></a>
## Short Titles (`1:1`, `Sync`, `Gym`, `Call`) (24/24 passed)

Ultra-short event names verifying `data-value-fit` scaling and spacing.

| Device & Orientation | Full | Half Horizontal | Half Vertical | Quadrant |
| :--- | :---: | :---: | :---: | :---: |
| **TRMNL OG (md)**<br>landscape | PASS<br>![og_png landscape full](images/short_titles-og_png-landscape-full.png) | PASS<br>![og_png landscape half_horizontal](images/short_titles-og_png-landscape-half_horizontal.png) | PASS<br>![og_png landscape half_vertical](images/short_titles-og_png-landscape-half_vertical.png) | PASS<br>![og_png landscape quadrant](images/short_titles-og_png-landscape-quadrant.png) |
| **TRMNL OG (md)**<br>portrait | PASS<br>![og_png portrait full](images/short_titles-og_png-portrait-full.png) | PASS<br>![og_png portrait half_horizontal](images/short_titles-og_png-portrait-half_horizontal.png) | PASS<br>![og_png portrait half_vertical](images/short_titles-og_png-portrait-half_vertical.png) | PASS<br>![og_png portrait quadrant](images/short_titles-og_png-portrait-quadrant.png) |
| **TRMNL OG Color (og_bwry / color-4bwry)**<br>landscape | PASS<br>![og_bwry landscape full](images/short_titles-og_bwry-landscape-full.png) | PASS<br>![og_bwry landscape half_horizontal](images/short_titles-og_bwry-landscape-half_horizontal.png) | PASS<br>![og_bwry landscape half_vertical](images/short_titles-og_bwry-landscape-half_vertical.png) | PASS<br>![og_bwry landscape quadrant](images/short_titles-og_bwry-landscape-quadrant.png) |
| **TRMNL OG Color (og_bwry / color-4bwry)**<br>portrait | PASS<br>![og_bwry portrait full](images/short_titles-og_bwry-portrait-full.png) | PASS<br>![og_bwry portrait half_horizontal](images/short_titles-og_bwry-portrait-half_horizontal.png) | PASS<br>![og_bwry portrait half_vertical](images/short_titles-og_bwry-portrait-half_vertical.png) | PASS<br>![og_bwry portrait quadrant](images/short_titles-og_bwry-portrait-quadrant.png) |
| **TRMNL X (lg)**<br>landscape | PASS<br>![v2 landscape full](images/short_titles-v2-landscape-full.png) | PASS<br>![v2 landscape half_horizontal](images/short_titles-v2-landscape-half_horizontal.png) | PASS<br>![v2 landscape half_vertical](images/short_titles-v2-landscape-half_vertical.png) | PASS<br>![v2 landscape quadrant](images/short_titles-v2-landscape-quadrant.png) |
| **TRMNL X (lg)**<br>portrait | PASS<br>![v2 portrait full](images/short_titles-v2-portrait-full.png) | PASS<br>![v2 portrait half_horizontal](images/short_titles-v2-portrait-half_horizontal.png) | PASS<br>![v2 portrait half_vertical](images/short_titles-v2-portrait-half_vertical.png) | PASS<br>![v2 portrait quadrant](images/short_titles-v2-portrait-quadrant.png) |

<a id="long-titles"></a>
## Long Titles (60–90+ chars) (24/24 passed)

Long multi-word titles across NOW, NEXT, and LATER testing wrapping, `data-value-fit`, and `data-clamp`.

| Device & Orientation | Full | Half Horizontal | Half Vertical | Quadrant |
| :--- | :---: | :---: | :---: | :---: |
| **TRMNL OG (md)**<br>landscape | PASS<br>![og_png landscape full](images/long_titles-og_png-landscape-full.png) | PASS<br>![og_png landscape half_horizontal](images/long_titles-og_png-landscape-half_horizontal.png) | PASS<br>![og_png landscape half_vertical](images/long_titles-og_png-landscape-half_vertical.png) | PASS<br>![og_png landscape quadrant](images/long_titles-og_png-landscape-quadrant.png) |
| **TRMNL OG (md)**<br>portrait | PASS<br>![og_png portrait full](images/long_titles-og_png-portrait-full.png) | PASS<br>![og_png portrait half_horizontal](images/long_titles-og_png-portrait-half_horizontal.png) | PASS<br>![og_png portrait half_vertical](images/long_titles-og_png-portrait-half_vertical.png) | PASS<br>![og_png portrait quadrant](images/long_titles-og_png-portrait-quadrant.png) |
| **TRMNL OG Color (og_bwry / color-4bwry)**<br>landscape | PASS<br>![og_bwry landscape full](images/long_titles-og_bwry-landscape-full.png) | PASS<br>![og_bwry landscape half_horizontal](images/long_titles-og_bwry-landscape-half_horizontal.png) | PASS<br>![og_bwry landscape half_vertical](images/long_titles-og_bwry-landscape-half_vertical.png) | PASS<br>![og_bwry landscape quadrant](images/long_titles-og_bwry-landscape-quadrant.png) |
| **TRMNL OG Color (og_bwry / color-4bwry)**<br>portrait | PASS<br>![og_bwry portrait full](images/long_titles-og_bwry-portrait-full.png) | PASS<br>![og_bwry portrait half_horizontal](images/long_titles-og_bwry-portrait-half_horizontal.png) | PASS<br>![og_bwry portrait half_vertical](images/long_titles-og_bwry-portrait-half_vertical.png) | PASS<br>![og_bwry portrait quadrant](images/long_titles-og_bwry-portrait-quadrant.png) |
| **TRMNL X (lg)**<br>landscape | PASS<br>![v2 landscape full](images/long_titles-v2-landscape-full.png) | PASS<br>![v2 landscape half_horizontal](images/long_titles-v2-landscape-half_horizontal.png) | PASS<br>![v2 landscape half_vertical](images/long_titles-v2-landscape-half_vertical.png) | PASS<br>![v2 landscape quadrant](images/long_titles-v2-landscape-quadrant.png) |
| **TRMNL X (lg)**<br>portrait | PASS<br>![v2 portrait full](images/long_titles-v2-portrait-full.png) | PASS<br>![v2 portrait half_horizontal](images/long_titles-v2-portrait-half_horizontal.png) | PASS<br>![v2 portrait half_vertical](images/long_titles-v2-portrait-half_vertical.png) | PASS<br>![v2 portrait quadrant](images/long_titles-v2-portrait-quadrant.png) |

<a id="no-upcoming-events"></a>
## No Upcoming Events (Free Rest of Day) (24/24 passed)

Only past events exist today — verifies `FREE`, `CLEAR`, and empty LATER fallback.

| Device & Orientation | Full | Half Horizontal | Half Vertical | Quadrant |
| :--- | :---: | :---: | :---: | :---: |
| **TRMNL OG (md)**<br>landscape | PASS<br>![og_png landscape full](images/no_upcoming_events-og_png-landscape-full.png) | PASS<br>![og_png landscape half_horizontal](images/no_upcoming_events-og_png-landscape-half_horizontal.png) | PASS<br>![og_png landscape half_vertical](images/no_upcoming_events-og_png-landscape-half_vertical.png) | PASS<br>![og_png landscape quadrant](images/no_upcoming_events-og_png-landscape-quadrant.png) |
| **TRMNL OG (md)**<br>portrait | PASS<br>![og_png portrait full](images/no_upcoming_events-og_png-portrait-full.png) | PASS<br>![og_png portrait half_horizontal](images/no_upcoming_events-og_png-portrait-half_horizontal.png) | PASS<br>![og_png portrait half_vertical](images/no_upcoming_events-og_png-portrait-half_vertical.png) | PASS<br>![og_png portrait quadrant](images/no_upcoming_events-og_png-portrait-quadrant.png) |
| **TRMNL OG Color (og_bwry / color-4bwry)**<br>landscape | PASS<br>![og_bwry landscape full](images/no_upcoming_events-og_bwry-landscape-full.png) | PASS<br>![og_bwry landscape half_horizontal](images/no_upcoming_events-og_bwry-landscape-half_horizontal.png) | PASS<br>![og_bwry landscape half_vertical](images/no_upcoming_events-og_bwry-landscape-half_vertical.png) | PASS<br>![og_bwry landscape quadrant](images/no_upcoming_events-og_bwry-landscape-quadrant.png) |
| **TRMNL OG Color (og_bwry / color-4bwry)**<br>portrait | PASS<br>![og_bwry portrait full](images/no_upcoming_events-og_bwry-portrait-full.png) | PASS<br>![og_bwry portrait half_horizontal](images/no_upcoming_events-og_bwry-portrait-half_horizontal.png) | PASS<br>![og_bwry portrait half_vertical](images/no_upcoming_events-og_bwry-portrait-half_vertical.png) | PASS<br>![og_bwry portrait quadrant](images/no_upcoming_events-og_bwry-portrait-quadrant.png) |
| **TRMNL X (lg)**<br>landscape | PASS<br>![v2 landscape full](images/no_upcoming_events-v2-landscape-full.png) | PASS<br>![v2 landscape half_horizontal](images/no_upcoming_events-v2-landscape-half_horizontal.png) | PASS<br>![v2 landscape half_vertical](images/no_upcoming_events-v2-landscape-half_vertical.png) | PASS<br>![v2 landscape quadrant](images/no_upcoming_events-v2-landscape-quadrant.png) |
| **TRMNL X (lg)**<br>portrait | PASS<br>![v2 portrait full](images/no_upcoming_events-v2-portrait-full.png) | PASS<br>![v2 portrait half_horizontal](images/no_upcoming_events-v2-portrait-half_horizontal.png) | PASS<br>![v2 portrait half_vertical](images/no_upcoming_events-v2-portrait-half_vertical.png) | PASS<br>![v2 portrait quadrant](images/no_upcoming_events-v2-portrait-quadrant.png) |

<a id="free-now-upcoming"></a>
## Free Now, Upcoming Events (24/24 passed)

No active NOW event — verifies NEXT promotion into hero and secondary event shifting into NEXT.

| Device & Orientation | Full | Half Horizontal | Half Vertical | Quadrant |
| :--- | :---: | :---: | :---: | :---: |
| **TRMNL OG (md)**<br>landscape | PASS<br>![og_png landscape full](images/free_now_upcoming-og_png-landscape-full.png) | PASS<br>![og_png landscape half_horizontal](images/free_now_upcoming-og_png-landscape-half_horizontal.png) | PASS<br>![og_png landscape half_vertical](images/free_now_upcoming-og_png-landscape-half_vertical.png) | PASS<br>![og_png landscape quadrant](images/free_now_upcoming-og_png-landscape-quadrant.png) |
| **TRMNL OG (md)**<br>portrait | PASS<br>![og_png portrait full](images/free_now_upcoming-og_png-portrait-full.png) | PASS<br>![og_png portrait half_horizontal](images/free_now_upcoming-og_png-portrait-half_horizontal.png) | PASS<br>![og_png portrait half_vertical](images/free_now_upcoming-og_png-portrait-half_vertical.png) | PASS<br>![og_png portrait quadrant](images/free_now_upcoming-og_png-portrait-quadrant.png) |
| **TRMNL OG Color (og_bwry / color-4bwry)**<br>landscape | PASS<br>![og_bwry landscape full](images/free_now_upcoming-og_bwry-landscape-full.png) | PASS<br>![og_bwry landscape half_horizontal](images/free_now_upcoming-og_bwry-landscape-half_horizontal.png) | PASS<br>![og_bwry landscape half_vertical](images/free_now_upcoming-og_bwry-landscape-half_vertical.png) | PASS<br>![og_bwry landscape quadrant](images/free_now_upcoming-og_bwry-landscape-quadrant.png) |
| **TRMNL OG Color (og_bwry / color-4bwry)**<br>portrait | PASS<br>![og_bwry portrait full](images/free_now_upcoming-og_bwry-portrait-full.png) | PASS<br>![og_bwry portrait half_horizontal](images/free_now_upcoming-og_bwry-portrait-half_horizontal.png) | PASS<br>![og_bwry portrait half_vertical](images/free_now_upcoming-og_bwry-portrait-half_vertical.png) | PASS<br>![og_bwry portrait quadrant](images/free_now_upcoming-og_bwry-portrait-quadrant.png) |
| **TRMNL X (lg)**<br>landscape | PASS<br>![v2 landscape full](images/free_now_upcoming-v2-landscape-full.png) | PASS<br>![v2 landscape half_horizontal](images/free_now_upcoming-v2-landscape-half_horizontal.png) | PASS<br>![v2 landscape half_vertical](images/free_now_upcoming-v2-landscape-half_vertical.png) | PASS<br>![v2 landscape quadrant](images/free_now_upcoming-v2-landscape-quadrant.png) |
| **TRMNL X (lg)**<br>portrait | PASS<br>![v2 portrait full](images/free_now_upcoming-v2-portrait-full.png) | PASS<br>![v2 portrait half_horizontal](images/free_now_upcoming-v2-portrait-half_horizontal.png) | PASS<br>![v2 portrait half_vertical](images/free_now_upcoming-v2-portrait-half_vertical.png) | PASS<br>![v2 portrait quadrant](images/free_now_upcoming-v2-portrait-quadrant.png) |

<a id="concurrent-events"></a>
## Concurrent / Overlapping Events (`+ 2 more`) (24/24 passed)

Three overlapping active events testing concurrent count badge in hero header.

| Device & Orientation | Full | Half Horizontal | Half Vertical | Quadrant |
| :--- | :---: | :---: | :---: | :---: |
| **TRMNL OG (md)**<br>landscape | PASS<br>![og_png landscape full](images/concurrent_events-og_png-landscape-full.png) | PASS<br>![og_png landscape half_horizontal](images/concurrent_events-og_png-landscape-half_horizontal.png) | PASS<br>![og_png landscape half_vertical](images/concurrent_events-og_png-landscape-half_vertical.png) | PASS<br>![og_png landscape quadrant](images/concurrent_events-og_png-landscape-quadrant.png) |
| **TRMNL OG (md)**<br>portrait | PASS<br>![og_png portrait full](images/concurrent_events-og_png-portrait-full.png) | PASS<br>![og_png portrait half_horizontal](images/concurrent_events-og_png-portrait-half_horizontal.png) | PASS<br>![og_png portrait half_vertical](images/concurrent_events-og_png-portrait-half_vertical.png) | PASS<br>![og_png portrait quadrant](images/concurrent_events-og_png-portrait-quadrant.png) |
| **TRMNL OG Color (og_bwry / color-4bwry)**<br>landscape | PASS<br>![og_bwry landscape full](images/concurrent_events-og_bwry-landscape-full.png) | PASS<br>![og_bwry landscape half_horizontal](images/concurrent_events-og_bwry-landscape-half_horizontal.png) | PASS<br>![og_bwry landscape half_vertical](images/concurrent_events-og_bwry-landscape-half_vertical.png) | PASS<br>![og_bwry landscape quadrant](images/concurrent_events-og_bwry-landscape-quadrant.png) |
| **TRMNL OG Color (og_bwry / color-4bwry)**<br>portrait | PASS<br>![og_bwry portrait full](images/concurrent_events-og_bwry-portrait-full.png) | PASS<br>![og_bwry portrait half_horizontal](images/concurrent_events-og_bwry-portrait-half_horizontal.png) | PASS<br>![og_bwry portrait half_vertical](images/concurrent_events-og_bwry-portrait-half_vertical.png) | PASS<br>![og_bwry portrait quadrant](images/concurrent_events-og_bwry-portrait-quadrant.png) |
| **TRMNL X (lg)**<br>landscape | PASS<br>![v2 landscape full](images/concurrent_events-v2-landscape-full.png) | PASS<br>![v2 landscape half_horizontal](images/concurrent_events-v2-landscape-half_horizontal.png) | PASS<br>![v2 landscape half_vertical](images/concurrent_events-v2-landscape-half_vertical.png) | PASS<br>![v2 landscape quadrant](images/concurrent_events-v2-landscape-quadrant.png) |
| **TRMNL X (lg)**<br>portrait | PASS<br>![v2 portrait full](images/concurrent_events-v2-portrait-full.png) | PASS<br>![v2 portrait half_horizontal](images/concurrent_events-v2-portrait-half_horizontal.png) | PASS<br>![v2 portrait half_vertical](images/concurrent_events-v2-portrait-half_vertical.png) | PASS<br>![v2 portrait quadrant](images/concurrent_events-v2-portrait-quadrant.png) |

<a id="all-day-events"></a>
## All-Day Events Enabled (24/24 passed)

`show_all_day_events: true` with active multi-day and single-day all-day events.

| Device & Orientation | Full | Half Horizontal | Half Vertical | Quadrant |
| :--- | :---: | :---: | :---: | :---: |
| **TRMNL OG (md)**<br>landscape | PASS<br>![og_png landscape full](images/all_day_events-og_png-landscape-full.png) | PASS<br>![og_png landscape half_horizontal](images/all_day_events-og_png-landscape-half_horizontal.png) | PASS<br>![og_png landscape half_vertical](images/all_day_events-og_png-landscape-half_vertical.png) | PASS<br>![og_png landscape quadrant](images/all_day_events-og_png-landscape-quadrant.png) |
| **TRMNL OG (md)**<br>portrait | PASS<br>![og_png portrait full](images/all_day_events-og_png-portrait-full.png) | PASS<br>![og_png portrait half_horizontal](images/all_day_events-og_png-portrait-half_horizontal.png) | PASS<br>![og_png portrait half_vertical](images/all_day_events-og_png-portrait-half_vertical.png) | PASS<br>![og_png portrait quadrant](images/all_day_events-og_png-portrait-quadrant.png) |
| **TRMNL OG Color (og_bwry / color-4bwry)**<br>landscape | PASS<br>![og_bwry landscape full](images/all_day_events-og_bwry-landscape-full.png) | PASS<br>![og_bwry landscape half_horizontal](images/all_day_events-og_bwry-landscape-half_horizontal.png) | PASS<br>![og_bwry landscape half_vertical](images/all_day_events-og_bwry-landscape-half_vertical.png) | PASS<br>![og_bwry landscape quadrant](images/all_day_events-og_bwry-landscape-quadrant.png) |
| **TRMNL OG Color (og_bwry / color-4bwry)**<br>portrait | PASS<br>![og_bwry portrait full](images/all_day_events-og_bwry-portrait-full.png) | PASS<br>![og_bwry portrait half_horizontal](images/all_day_events-og_bwry-portrait-half_horizontal.png) | PASS<br>![og_bwry portrait half_vertical](images/all_day_events-og_bwry-portrait-half_vertical.png) | PASS<br>![og_bwry portrait quadrant](images/all_day_events-og_bwry-portrait-quadrant.png) |
| **TRMNL X (lg)**<br>landscape | PASS<br>![v2 landscape full](images/all_day_events-v2-landscape-full.png) | PASS<br>![v2 landscape half_horizontal](images/all_day_events-v2-landscape-half_horizontal.png) | PASS<br>![v2 landscape half_vertical](images/all_day_events-v2-landscape-half_vertical.png) | PASS<br>![v2 landscape quadrant](images/all_day_events-v2-landscape-quadrant.png) |
| **TRMNL X (lg)**<br>portrait | PASS<br>![v2 portrait full](images/all_day_events-v2-portrait-full.png) | PASS<br>![v2 portrait half_horizontal](images/all_day_events-v2-portrait-half_horizontal.png) | PASS<br>![v2 portrait half_vertical](images/all_day_events-v2-portrait-half_vertical.png) | PASS<br>![v2 portrait quadrant](images/all_day_events-v2-portrait-quadrant.png) |

<a id="twenty-four-hour-future"></a>
## 24-Hour Format & Future Days (Mixed Case) (24/24 passed)

`time_format: 24h`, `capitalize_text: false`, and events on future dates.

| Device & Orientation | Full | Half Horizontal | Half Vertical | Quadrant |
| :--- | :---: | :---: | :---: | :---: |
| **TRMNL OG (md)**<br>landscape | PASS<br>![og_png landscape full](images/twenty_four_hour_future-og_png-landscape-full.png) | PASS<br>![og_png landscape half_horizontal](images/twenty_four_hour_future-og_png-landscape-half_horizontal.png) | PASS<br>![og_png landscape half_vertical](images/twenty_four_hour_future-og_png-landscape-half_vertical.png) | PASS<br>![og_png landscape quadrant](images/twenty_four_hour_future-og_png-landscape-quadrant.png) |
| **TRMNL OG (md)**<br>portrait | PASS<br>![og_png portrait full](images/twenty_four_hour_future-og_png-portrait-full.png) | PASS<br>![og_png portrait half_horizontal](images/twenty_four_hour_future-og_png-portrait-half_horizontal.png) | PASS<br>![og_png portrait half_vertical](images/twenty_four_hour_future-og_png-portrait-half_vertical.png) | PASS<br>![og_png portrait quadrant](images/twenty_four_hour_future-og_png-portrait-quadrant.png) |
| **TRMNL OG Color (og_bwry / color-4bwry)**<br>landscape | PASS<br>![og_bwry landscape full](images/twenty_four_hour_future-og_bwry-landscape-full.png) | PASS<br>![og_bwry landscape half_horizontal](images/twenty_four_hour_future-og_bwry-landscape-half_horizontal.png) | PASS<br>![og_bwry landscape half_vertical](images/twenty_four_hour_future-og_bwry-landscape-half_vertical.png) | PASS<br>![og_bwry landscape quadrant](images/twenty_four_hour_future-og_bwry-landscape-quadrant.png) |
| **TRMNL OG Color (og_bwry / color-4bwry)**<br>portrait | PASS<br>![og_bwry portrait full](images/twenty_four_hour_future-og_bwry-portrait-full.png) | PASS<br>![og_bwry portrait half_horizontal](images/twenty_four_hour_future-og_bwry-portrait-half_horizontal.png) | PASS<br>![og_bwry portrait half_vertical](images/twenty_four_hour_future-og_bwry-portrait-half_vertical.png) | PASS<br>![og_bwry portrait quadrant](images/twenty_four_hour_future-og_bwry-portrait-quadrant.png) |
| **TRMNL X (lg)**<br>landscape | PASS<br>![v2 landscape full](images/twenty_four_hour_future-v2-landscape-full.png) | PASS<br>![v2 landscape half_horizontal](images/twenty_four_hour_future-v2-landscape-half_horizontal.png) | PASS<br>![v2 landscape half_vertical](images/twenty_four_hour_future-v2-landscape-half_vertical.png) | PASS<br>![v2 landscape quadrant](images/twenty_four_hour_future-v2-landscape-quadrant.png) |
| **TRMNL X (lg)**<br>portrait | PASS<br>![v2 portrait full](images/twenty_four_hour_future-v2-portrait-full.png) | PASS<br>![v2 portrait half_horizontal](images/twenty_four_hour_future-v2-portrait-half_horizontal.png) | PASS<br>![v2 portrait half_vertical](images/twenty_four_hour_future-v2-portrait-half_vertical.png) | PASS<br>![v2 portrait quadrant](images/twenty_four_hour_future-v2-portrait-quadrant.png) |

<a id="demo-mode-device--orientation-matrix"></a>
## Demo Mode Device & Orientation Matrix (24/24 passed)

Default built-in demo data across small (`amazon_kindle_2024`), medium (`og_png`), and large (`v2`) devices.

| Device & Orientation | Full | Half Horizontal | Half Vertical | Quadrant |
| :--- | :---: | :---: | :---: | :---: |
| **Kindle 2024 (sm)**<br>landscape | PASS<br>![amazon_kindle_2024 landscape full](images/demo_mode-amazon_kindle_2024-landscape-full.png) | PASS<br>![amazon_kindle_2024 landscape half_horizontal](images/demo_mode-amazon_kindle_2024-landscape-half_horizontal.png) | PASS<br>![amazon_kindle_2024 landscape half_vertical](images/demo_mode-amazon_kindle_2024-landscape-half_vertical.png) | PASS<br>![amazon_kindle_2024 landscape quadrant](images/demo_mode-amazon_kindle_2024-landscape-quadrant.png) |
| **Kindle 2024 (sm)**<br>portrait | PASS<br>![amazon_kindle_2024 portrait full](images/demo_mode-amazon_kindle_2024-portrait-full.png) | PASS<br>![amazon_kindle_2024 portrait half_horizontal](images/demo_mode-amazon_kindle_2024-portrait-half_horizontal.png) | PASS<br>![amazon_kindle_2024 portrait half_vertical](images/demo_mode-amazon_kindle_2024-portrait-half_vertical.png) | PASS<br>![amazon_kindle_2024 portrait quadrant](images/demo_mode-amazon_kindle_2024-portrait-quadrant.png) |
| **TRMNL OG (md)**<br>landscape | PASS<br>![og_png landscape full](images/demo_mode-og_png-landscape-full.png) | PASS<br>![og_png landscape half_horizontal](images/demo_mode-og_png-landscape-half_horizontal.png) | PASS<br>![og_png landscape half_vertical](images/demo_mode-og_png-landscape-half_vertical.png) | PASS<br>![og_png landscape quadrant](images/demo_mode-og_png-landscape-quadrant.png) |
| **TRMNL OG (md)**<br>portrait | PASS<br>![og_png portrait full](images/demo_mode-og_png-portrait-full.png) | PASS<br>![og_png portrait half_horizontal](images/demo_mode-og_png-portrait-half_horizontal.png) | PASS<br>![og_png portrait half_vertical](images/demo_mode-og_png-portrait-half_vertical.png) | PASS<br>![og_png portrait quadrant](images/demo_mode-og_png-portrait-quadrant.png) |
| **TRMNL X (lg)**<br>landscape | PASS<br>![v2 landscape full](images/demo_mode-v2-landscape-full.png) | PASS<br>![v2 landscape half_horizontal](images/demo_mode-v2-landscape-half_horizontal.png) | PASS<br>![v2 landscape half_vertical](images/demo_mode-v2-landscape-half_vertical.png) | PASS<br>![v2 landscape quadrant](images/demo_mode-v2-landscape-quadrant.png) |
| **TRMNL X (lg)**<br>portrait | PASS<br>![v2 portrait full](images/demo_mode-v2-portrait-full.png) | PASS<br>![v2 portrait half_horizontal](images/demo_mode-v2-portrait-half_horizontal.png) | PASS<br>![v2 portrait half_vertical](images/demo_mode-v2-portrait-half_vertical.png) | PASS<br>![v2 portrait quadrant](images/demo_mode-v2-portrait-quadrant.png) |

