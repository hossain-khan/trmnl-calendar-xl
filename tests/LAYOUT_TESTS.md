# Calendar XL — Layout & Data Variation Test Gallery

> Auto-generated from `report/report.json` via `node scripts/generate-layout-tests-md.js` after running `./bin/trmnlp test --report report`.
> Screenshots are copied into `tests/images/` so they render directly on GitHub.

## Summary

- **Total RSpec examples:** 183
- **Passed:** 159
- **Failed:** 24

| Scenario | Passed | Failed | Total |
| :--- | :---: | :---: | :---: |
| [short_titles](#short-titles) | 16 | 0 | 16 |
| [long_titles](#long-titles) | 9 | **7** | 16 |
| [no_upcoming_events](#no-upcoming-events) | 13 | **3** | 16 |
| [free_now_upcoming](#free-now-upcoming) | 15 | **1** | 16 |
| [concurrent_events](#concurrent-events) | 5 | **11** | 16 |
| [all_day_events](#all-day-events) | 16 | 0 | 16 |
| [twenty_four_hour_future](#twenty-four-hour-future) | 14 | **2** | 16 |
| [demo_mode_matrix](#demo-mode-device--orientation-matrix) | 24 | 0 | 24 |

## Failures Found

| Test | Failure Details |
| :--- | :--- |
| data variation scenarios renders [long_titles] on og_png (landscape, full) | expected no text cut by its box or the title bar on #<TRMNLP::Testing::Screen og_png full>, but it draws "NOW" past the edge of the box that holds it; "4:38 AM – 5:38 AM" past the edge of the box that holds it; "QUARTERLY CROSS-FUNCTIONAL ARCHITECTURE " past the title bar; "NEXT" past the edge of the box that holds it; "DEEP-DIVE TECHNICAL POSTMO..." past the edge of the box that holds it; "ANNUAL ENGINEERING LEADERSHIP ..." past the edge of the box that holds it; "CUSTOMER ADVISORY BOARD FEEDB..." past the edge of the box that holds it. |
| data variation scenarios renders [long_titles] on og_png (portrait, half_horizontal) | expected no text cut by its box or the title bar on #<TRMNLP::Testing::Screen og_png half_horizontal>, but it draws "DEEP-DIVE TECHNICAL POSTMORTEM..." past the edge of the box that holds it; "5:58 AM – 6:58 AM" past the edge of the box that holds it. |
| data variation scenarios renders [long_titles] on v2 (landscape, full) | expected no text cut by its box or the title bar on #<TRMNLP::Testing::Screen v2 full>, but it draws "QUARTERLY CROSS-FUNCTIONAL ARCHITECTURE " past the title bar. |
| data variation scenarios renders [long_titles] on v2 (landscape, half_horizontal) | expected no text cut by its box or the title bar on #<TRMNLP::Testing::Screen v2 half_horizontal>, but it draws "DEEP-DIVE TECHNICAL POSTMORTEM..." past the edge of the box that holds it. |
| data variation scenarios renders [long_titles] on v2 (portrait, full) | expected no text cut by its box or the title bar on #<TRMNLP::Testing::Screen v2 full>, but it draws "NOW" past the edge of the box that holds it; "4:38 AM – 5:38 AM" past the edge of the box that holds it; "QUARTERLY CROSS-FUNCTIONAL ARCHITECTURE " past the title bar; "NEXT" past the edge of the box that holds it; "DEEP-DIVE TECHNICAL PO..." past the edge of the box that holds it; "5:58 AM – 6:58 AM" past the edge of the box that holds it; "ANNUAL ENGINEERING LEAD..." past the edge of the box that holds it; "CUSTOMER ADVISORY BOAR..." past the edge of the box that holds it. |
| data variation scenarios renders [long_titles] on v2 (portrait, half_horizontal) | expected no text cut by its box or the title bar on #<TRMNLP::Testing::Screen v2 half_horizontal>, but it draws "DEEP-DIVE TECHNICAL POSTMORTEM..." past the edge of the box that holds it. |
| data variation scenarios renders [long_titles] on v2 (portrait, half_vertical) | expected nothing to overflow on #<TRMNLP::Testing::Screen v2 half_vertical>, but: div.outline.rounded--large.p--2.flex.flex--col.gap--xsmall.grow.w--full |
| data variation scenarios renders [no_upcoming_events] on og_png (portrait, half_horizontal) | expected no text cut by its box or the title bar on #<TRMNLP::Testing::Screen og_png half_horizontal>, but it draws "FREE" past the edge of the box that holds it. |
| data variation scenarios renders [no_upcoming_events] on og_png (portrait, half_vertical) | expected no text cut by its box or the title bar on #<TRMNLP::Testing::Screen og_png half_vertical>, but it draws "FREE" past the edge of the box that holds it. |
| data variation scenarios renders [no_upcoming_events] on og_png (portrait, quadrant) | expected no text cut by its box or the title bar on #<TRMNLP::Testing::Screen og_png quadrant>, but it draws "FREE" past the edge of the box that holds it. |
| data variation scenarios renders [free_now_upcoming] on v2 (portrait, half_horizontal) | expected nothing to overflow on #<TRMNLP::Testing::Screen v2 half_horizontal>, but: div.layout |
| data variation scenarios renders [concurrent_events] on og_png (landscape, half_vertical) | expected no text cut by its box or the title bar on #<TRMNLP::Testing::Screen og_png half_vertical>, but it draws "ARCHITECTURE REVIEW" past the edge of the box that holds it. |
| data variation scenarios renders [concurrent_events] on og_png (portrait, full) | expected no text cut by its box or the title bar on #<TRMNLP::Testing::Screen og_png full>, but it draws "NOW" past the edge of the box that holds it; "4:39 AM – 5:39 AM + 2 more" past the edge of the box that holds it; "ARCHITECTURE REVIEW" past the edge of the box that holds it; "NEXT" past the edge of the box that holds it; "RELEASE TRIAGE" past the edge of the box that holds it. |
| data variation scenarios renders [concurrent_events] on og_png (portrait, half_horizontal) | expected no text cut by its box or the title bar on #<TRMNLP::Testing::Screen og_png half_horizontal>, but it draws "ARCHITECTURE REVIEW" past the edge of the box that holds it. |
| data variation scenarios renders [concurrent_events] on og_png (portrait, half_vertical) | expected no text cut by its box or the title bar on #<TRMNLP::Testing::Screen og_png half_vertical>, but it draws "ARCHITECTURE REVIEW" past the edge of the box that holds it. |
| data variation scenarios renders [concurrent_events] on og_png (portrait, quadrant) | expected no text cut by its box or the title bar on #<TRMNLP::Testing::Screen og_png quadrant>, but it draws "ARCHITECTURE REVIEW" past the edge of the box that holds it. |
| data variation scenarios renders [concurrent_events] on v2 (landscape, half_horizontal) | expected no text cut by its box or the title bar on #<TRMNLP::Testing::Screen v2 half_horizontal>, but it draws "ARCHITECTURE REVIEW" past the edge of the box that holds it. |
| data variation scenarios renders [concurrent_events] on v2 (landscape, half_vertical) | expected no text cut by its box or the title bar on #<TRMNLP::Testing::Screen v2 half_vertical>, but it draws "ARCHITECTURE REVIEW" past the edge of the box that holds it. |
| data variation scenarios renders [concurrent_events] on v2 (landscape, quadrant) | expected no text cut by its box or the title bar on #<TRMNLP::Testing::Screen v2 quadrant>, but it draws "ARCHITECTURE REVIEW" past the edge of the box that holds it. |
| data variation scenarios renders [concurrent_events] on v2 (portrait, full) | expected no text cut by its box or the title bar on #<TRMNLP::Testing::Screen v2 full>, but it draws "NOW" past the edge of the box that holds it; "4:39 AM – 5:39 AM + 2 more" past the edge of the box that holds it; "ARCHITECTURE REVIEW" past the edge of the box that holds it; "NEXT" past the edge of the box that holds it; "6:59 AM – 7:59 AM" past the edge of the box that holds it. |
| data variation scenarios renders [concurrent_events] on v2 (portrait, half_vertical) | expected no text cut by its box or the title bar on #<TRMNLP::Testing::Screen v2 half_vertical>, but it draws "ARCHITECTURE REVIEW" past the edge of the box that holds it. |
| data variation scenarios renders [concurrent_events] on v2 (portrait, quadrant) | expected no text cut by its box or the title bar on #<TRMNLP::Testing::Screen v2 quadrant>, but it draws "ARCHITECTURE REVIEW" past the edge of the box that holds it. |
| data variation scenarios renders [twenty_four_hour_future] on og_png (portrait, half_horizontal) | expected nothing to overflow on #<TRMNLP::Testing::Screen og_png half_horizontal>, but: div.layout |
| data variation scenarios renders [twenty_four_hour_future] on v2 (portrait, half_horizontal) | expected no text cut by its box or the title bar on #<TRMNLP::Testing::Screen v2 half_horizontal>, but it draws "Dentist Appointment" past the edge of the box that holds it. |

<a id="short-titles"></a>
## Short Titles (`1:1`, `Sync`, `Gym`, `Call`) (16/16 passed)

Ultra-short event names verifying `data-value-fit` scaling and spacing.

| Device & Orientation | Full | Half Horizontal | Half Vertical | Quadrant |
| :--- | :---: | :---: | :---: | :---: |
| **TRMNL OG (md)**<br>landscape | PASS<br>![og_png landscape full](images/short_titles-og_png-landscape-full.png) | PASS<br>![og_png landscape half_horizontal](images/short_titles-og_png-landscape-half_horizontal.png) | PASS<br>![og_png landscape half_vertical](images/short_titles-og_png-landscape-half_vertical.png) | PASS<br>![og_png landscape quadrant](images/short_titles-og_png-landscape-quadrant.png) |
| **TRMNL OG (md)**<br>portrait | PASS<br>![og_png portrait full](images/short_titles-og_png-portrait-full.png) | PASS<br>![og_png portrait half_horizontal](images/short_titles-og_png-portrait-half_horizontal.png) | PASS<br>![og_png portrait half_vertical](images/short_titles-og_png-portrait-half_vertical.png) | PASS<br>![og_png portrait quadrant](images/short_titles-og_png-portrait-quadrant.png) |
| **TRMNL X (lg)**<br>landscape | PASS<br>![v2 landscape full](images/short_titles-v2-landscape-full.png) | PASS<br>![v2 landscape half_horizontal](images/short_titles-v2-landscape-half_horizontal.png) | PASS<br>![v2 landscape half_vertical](images/short_titles-v2-landscape-half_vertical.png) | PASS<br>![v2 landscape quadrant](images/short_titles-v2-landscape-quadrant.png) |
| **TRMNL X (lg)**<br>portrait | PASS<br>![v2 portrait full](images/short_titles-v2-portrait-full.png) | PASS<br>![v2 portrait half_horizontal](images/short_titles-v2-portrait-half_horizontal.png) | PASS<br>![v2 portrait half_vertical](images/short_titles-v2-portrait-half_vertical.png) | PASS<br>![v2 portrait quadrant](images/short_titles-v2-portrait-quadrant.png) |

<a id="long-titles"></a>
## Long Titles (60–90+ chars) (9/16 passed, 7 failed)

Long multi-word titles across NOW, NEXT, and LATER testing wrapping, `data-value-fit`, and `data-clamp`.

| Device & Orientation | Full | Half Horizontal | Half Vertical | Quadrant |
| :--- | :---: | :---: | :---: | :---: |
| **TRMNL OG (md)**<br>landscape | **FAIL**<br>![og_png landscape full](images/long_titles-og_png-landscape-full.png) | PASS<br>![og_png landscape half_horizontal](images/long_titles-og_png-landscape-half_horizontal.png) | PASS<br>![og_png landscape half_vertical](images/long_titles-og_png-landscape-half_vertical.png) | PASS<br>![og_png landscape quadrant](images/long_titles-og_png-landscape-quadrant.png) |
| **TRMNL OG (md)**<br>portrait | PASS<br>![og_png portrait full](images/long_titles-og_png-portrait-full.png) | **FAIL**<br>![og_png portrait half_horizontal](images/long_titles-og_png-portrait-half_horizontal.png) | PASS<br>![og_png portrait half_vertical](images/long_titles-og_png-portrait-half_vertical.png) | PASS<br>![og_png portrait quadrant](images/long_titles-og_png-portrait-quadrant.png) |
| **TRMNL X (lg)**<br>landscape | **FAIL**<br>![v2 landscape full](images/long_titles-v2-landscape-full.png) | **FAIL**<br>![v2 landscape half_horizontal](images/long_titles-v2-landscape-half_horizontal.png) | PASS<br>![v2 landscape half_vertical](images/long_titles-v2-landscape-half_vertical.png) | PASS<br>![v2 landscape quadrant](images/long_titles-v2-landscape-quadrant.png) |
| **TRMNL X (lg)**<br>portrait | **FAIL**<br>![v2 portrait full](images/long_titles-v2-portrait-full.png) | **FAIL**<br>![v2 portrait half_horizontal](images/long_titles-v2-portrait-half_horizontal.png) | **FAIL**<br>![v2 portrait half_vertical](images/long_titles-v2-portrait-half_vertical.png) | PASS<br>![v2 portrait quadrant](images/long_titles-v2-portrait-quadrant.png) |

<a id="no-upcoming-events"></a>
## No Upcoming Events (Free Rest of Day) (13/16 passed, 3 failed)

Only past events exist today — verifies `FREE`, `CLEAR`, and empty LATER fallback.

| Device & Orientation | Full | Half Horizontal | Half Vertical | Quadrant |
| :--- | :---: | :---: | :---: | :---: |
| **TRMNL OG (md)**<br>landscape | PASS<br>![og_png landscape full](images/no_upcoming_events-og_png-landscape-full.png) | PASS<br>![og_png landscape half_horizontal](images/no_upcoming_events-og_png-landscape-half_horizontal.png) | PASS<br>![og_png landscape half_vertical](images/no_upcoming_events-og_png-landscape-half_vertical.png) | PASS<br>![og_png landscape quadrant](images/no_upcoming_events-og_png-landscape-quadrant.png) |
| **TRMNL OG (md)**<br>portrait | PASS<br>![og_png portrait full](images/no_upcoming_events-og_png-portrait-full.png) | **FAIL**<br>![og_png portrait half_horizontal](images/no_upcoming_events-og_png-portrait-half_horizontal.png) | **FAIL**<br>![og_png portrait half_vertical](images/no_upcoming_events-og_png-portrait-half_vertical.png) | **FAIL**<br>![og_png portrait quadrant](images/no_upcoming_events-og_png-portrait-quadrant.png) |
| **TRMNL X (lg)**<br>landscape | PASS<br>![v2 landscape full](images/no_upcoming_events-v2-landscape-full.png) | PASS<br>![v2 landscape half_horizontal](images/no_upcoming_events-v2-landscape-half_horizontal.png) | PASS<br>![v2 landscape half_vertical](images/no_upcoming_events-v2-landscape-half_vertical.png) | PASS<br>![v2 landscape quadrant](images/no_upcoming_events-v2-landscape-quadrant.png) |
| **TRMNL X (lg)**<br>portrait | PASS<br>![v2 portrait full](images/no_upcoming_events-v2-portrait-full.png) | PASS<br>![v2 portrait half_horizontal](images/no_upcoming_events-v2-portrait-half_horizontal.png) | PASS<br>![v2 portrait half_vertical](images/no_upcoming_events-v2-portrait-half_vertical.png) | PASS<br>![v2 portrait quadrant](images/no_upcoming_events-v2-portrait-quadrant.png) |

<a id="free-now-upcoming"></a>
## Free Now, Upcoming Events (15/16 passed, 1 failed)

No active NOW event — verifies NEXT promotion into hero and secondary event shifting into NEXT.

| Device & Orientation | Full | Half Horizontal | Half Vertical | Quadrant |
| :--- | :---: | :---: | :---: | :---: |
| **TRMNL OG (md)**<br>landscape | PASS<br>![og_png landscape full](images/free_now_upcoming-og_png-landscape-full.png) | PASS<br>![og_png landscape half_horizontal](images/free_now_upcoming-og_png-landscape-half_horizontal.png) | PASS<br>![og_png landscape half_vertical](images/free_now_upcoming-og_png-landscape-half_vertical.png) | PASS<br>![og_png landscape quadrant](images/free_now_upcoming-og_png-landscape-quadrant.png) |
| **TRMNL OG (md)**<br>portrait | PASS<br>![og_png portrait full](images/free_now_upcoming-og_png-portrait-full.png) | PASS<br>![og_png portrait half_horizontal](images/free_now_upcoming-og_png-portrait-half_horizontal.png) | PASS<br>![og_png portrait half_vertical](images/free_now_upcoming-og_png-portrait-half_vertical.png) | PASS<br>![og_png portrait quadrant](images/free_now_upcoming-og_png-portrait-quadrant.png) |
| **TRMNL X (lg)**<br>landscape | PASS<br>![v2 landscape full](images/free_now_upcoming-v2-landscape-full.png) | PASS<br>![v2 landscape half_horizontal](images/free_now_upcoming-v2-landscape-half_horizontal.png) | PASS<br>![v2 landscape half_vertical](images/free_now_upcoming-v2-landscape-half_vertical.png) | PASS<br>![v2 landscape quadrant](images/free_now_upcoming-v2-landscape-quadrant.png) |
| **TRMNL X (lg)**<br>portrait | PASS<br>![v2 portrait full](images/free_now_upcoming-v2-portrait-full.png) | **FAIL**<br>![v2 portrait half_horizontal](images/free_now_upcoming-v2-portrait-half_horizontal.png) | PASS<br>![v2 portrait half_vertical](images/free_now_upcoming-v2-portrait-half_vertical.png) | PASS<br>![v2 portrait quadrant](images/free_now_upcoming-v2-portrait-quadrant.png) |

<a id="concurrent-events"></a>
## Concurrent / Overlapping Events (`+ 2 more`) (5/16 passed, 11 failed)

Three overlapping active events testing concurrent count badge in hero header.

| Device & Orientation | Full | Half Horizontal | Half Vertical | Quadrant |
| :--- | :---: | :---: | :---: | :---: |
| **TRMNL OG (md)**<br>landscape | PASS<br>![og_png landscape full](images/concurrent_events-og_png-landscape-full.png) | PASS<br>![og_png landscape half_horizontal](images/concurrent_events-og_png-landscape-half_horizontal.png) | **FAIL**<br>![og_png landscape half_vertical](images/concurrent_events-og_png-landscape-half_vertical.png) | PASS<br>![og_png landscape quadrant](images/concurrent_events-og_png-landscape-quadrant.png) |
| **TRMNL OG (md)**<br>portrait | **FAIL**<br>![og_png portrait full](images/concurrent_events-og_png-portrait-full.png) | **FAIL**<br>![og_png portrait half_horizontal](images/concurrent_events-og_png-portrait-half_horizontal.png) | **FAIL**<br>![og_png portrait half_vertical](images/concurrent_events-og_png-portrait-half_vertical.png) | **FAIL**<br>![og_png portrait quadrant](images/concurrent_events-og_png-portrait-quadrant.png) |
| **TRMNL X (lg)**<br>landscape | PASS<br>![v2 landscape full](images/concurrent_events-v2-landscape-full.png) | **FAIL**<br>![v2 landscape half_horizontal](images/concurrent_events-v2-landscape-half_horizontal.png) | **FAIL**<br>![v2 landscape half_vertical](images/concurrent_events-v2-landscape-half_vertical.png) | **FAIL**<br>![v2 landscape quadrant](images/concurrent_events-v2-landscape-quadrant.png) |
| **TRMNL X (lg)**<br>portrait | **FAIL**<br>![v2 portrait full](images/concurrent_events-v2-portrait-full.png) | PASS<br>![v2 portrait half_horizontal](images/concurrent_events-v2-portrait-half_horizontal.png) | **FAIL**<br>![v2 portrait half_vertical](images/concurrent_events-v2-portrait-half_vertical.png) | **FAIL**<br>![v2 portrait quadrant](images/concurrent_events-v2-portrait-quadrant.png) |

<a id="all-day-events"></a>
## All-Day Events Enabled (16/16 passed)

`show_all_day_events: true` with active multi-day and single-day all-day events.

| Device & Orientation | Full | Half Horizontal | Half Vertical | Quadrant |
| :--- | :---: | :---: | :---: | :---: |
| **TRMNL OG (md)**<br>landscape | PASS<br>![og_png landscape full](images/all_day_events-og_png-landscape-full.png) | PASS<br>![og_png landscape half_horizontal](images/all_day_events-og_png-landscape-half_horizontal.png) | PASS<br>![og_png landscape half_vertical](images/all_day_events-og_png-landscape-half_vertical.png) | PASS<br>![og_png landscape quadrant](images/all_day_events-og_png-landscape-quadrant.png) |
| **TRMNL OG (md)**<br>portrait | PASS<br>![og_png portrait full](images/all_day_events-og_png-portrait-full.png) | PASS<br>![og_png portrait half_horizontal](images/all_day_events-og_png-portrait-half_horizontal.png) | PASS<br>![og_png portrait half_vertical](images/all_day_events-og_png-portrait-half_vertical.png) | PASS<br>![og_png portrait quadrant](images/all_day_events-og_png-portrait-quadrant.png) |
| **TRMNL X (lg)**<br>landscape | PASS<br>![v2 landscape full](images/all_day_events-v2-landscape-full.png) | PASS<br>![v2 landscape half_horizontal](images/all_day_events-v2-landscape-half_horizontal.png) | PASS<br>![v2 landscape half_vertical](images/all_day_events-v2-landscape-half_vertical.png) | PASS<br>![v2 landscape quadrant](images/all_day_events-v2-landscape-quadrant.png) |
| **TRMNL X (lg)**<br>portrait | PASS<br>![v2 portrait full](images/all_day_events-v2-portrait-full.png) | PASS<br>![v2 portrait half_horizontal](images/all_day_events-v2-portrait-half_horizontal.png) | PASS<br>![v2 portrait half_vertical](images/all_day_events-v2-portrait-half_vertical.png) | PASS<br>![v2 portrait quadrant](images/all_day_events-v2-portrait-quadrant.png) |

<a id="twenty-four-hour-future"></a>
## 24-Hour Format & Future Days (Mixed Case) (14/16 passed, 2 failed)

`time_format: 24h`, `capitalize_text: false`, and events on future dates.

| Device & Orientation | Full | Half Horizontal | Half Vertical | Quadrant |
| :--- | :---: | :---: | :---: | :---: |
| **TRMNL OG (md)**<br>landscape | PASS<br>![og_png landscape full](images/twenty_four_hour_future-og_png-landscape-full.png) | PASS<br>![og_png landscape half_horizontal](images/twenty_four_hour_future-og_png-landscape-half_horizontal.png) | PASS<br>![og_png landscape half_vertical](images/twenty_four_hour_future-og_png-landscape-half_vertical.png) | PASS<br>![og_png landscape quadrant](images/twenty_four_hour_future-og_png-landscape-quadrant.png) |
| **TRMNL OG (md)**<br>portrait | PASS<br>![og_png portrait full](images/twenty_four_hour_future-og_png-portrait-full.png) | **FAIL**<br>![og_png portrait half_horizontal](images/twenty_four_hour_future-og_png-portrait-half_horizontal.png) | PASS<br>![og_png portrait half_vertical](images/twenty_four_hour_future-og_png-portrait-half_vertical.png) | PASS<br>![og_png portrait quadrant](images/twenty_four_hour_future-og_png-portrait-quadrant.png) |
| **TRMNL X (lg)**<br>landscape | PASS<br>![v2 landscape full](images/twenty_four_hour_future-v2-landscape-full.png) | PASS<br>![v2 landscape half_horizontal](images/twenty_four_hour_future-v2-landscape-half_horizontal.png) | PASS<br>![v2 landscape half_vertical](images/twenty_four_hour_future-v2-landscape-half_vertical.png) | PASS<br>![v2 landscape quadrant](images/twenty_four_hour_future-v2-landscape-quadrant.png) |
| **TRMNL X (lg)**<br>portrait | PASS<br>![v2 portrait full](images/twenty_four_hour_future-v2-portrait-full.png) | **FAIL**<br>![v2 portrait half_horizontal](images/twenty_four_hour_future-v2-portrait-half_horizontal.png) | PASS<br>![v2 portrait half_vertical](images/twenty_four_hour_future-v2-portrait-half_vertical.png) | PASS<br>![v2 portrait quadrant](images/twenty_four_hour_future-v2-portrait-quadrant.png) |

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

