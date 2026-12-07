# Calendar XL — Layout & Data Variation Test Gallery

> Auto-generated from `report/report.json` via `node scripts/generate-layout-tests-md.js` after running `./bin/trmnlp test --report report`.
> Note: `report/` is gitignored — re-run `./bin/trmnlp test --report report && node scripts/generate-layout-tests-md.js` locally to refresh screenshots.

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
| **TRMNL OG (md)**<br>landscape | PASS<br>![og_png landscape full](../report/images/73.png) | PASS<br>![og_png landscape half_horizontal](../report/images/74.png) | PASS<br>![og_png landscape half_vertical](../report/images/75.png) | PASS<br>![og_png landscape quadrant](../report/images/76.png) |
| **TRMNL OG (md)**<br>portrait | PASS<br>![og_png portrait full](../report/images/77.png) | PASS<br>![og_png portrait half_horizontal](../report/images/78.png) | PASS<br>![og_png portrait half_vertical](../report/images/79.png) | PASS<br>![og_png portrait quadrant](../report/images/80.png) |
| **TRMNL X (lg)**<br>landscape | PASS<br>![v2 landscape full](../report/images/81.png) | PASS<br>![v2 landscape half_horizontal](../report/images/82.png) | PASS<br>![v2 landscape half_vertical](../report/images/83.png) | PASS<br>![v2 landscape quadrant](../report/images/84.png) |
| **TRMNL X (lg)**<br>portrait | PASS<br>![v2 portrait full](../report/images/85.png) | PASS<br>![v2 portrait half_horizontal](../report/images/86.png) | PASS<br>![v2 portrait half_vertical](../report/images/87.png) | PASS<br>![v2 portrait quadrant](../report/images/88.png) |

<a id="long-titles"></a>
## Long Titles (60–90+ chars) (9/16 passed, 7 failed)

Long multi-word titles across NOW, NEXT, and LATER testing wrapping, `data-value-fit`, and `data-clamp`.

| Device & Orientation | Full | Half Horizontal | Half Vertical | Quadrant |
| :--- | :---: | :---: | :---: | :---: |
| **TRMNL OG (md)**<br>landscape | **FAIL**<br>![og_png landscape full](../report/images/89.png) | PASS<br>![og_png landscape half_horizontal](../report/images/90.png) | PASS<br>![og_png landscape half_vertical](../report/images/91.png) | PASS<br>![og_png landscape quadrant](../report/images/92.png) |
| **TRMNL OG (md)**<br>portrait | PASS<br>![og_png portrait full](../report/images/93.png) | **FAIL**<br>![og_png portrait half_horizontal](../report/images/94.png) | PASS<br>![og_png portrait half_vertical](../report/images/95.png) | PASS<br>![og_png portrait quadrant](../report/images/96.png) |
| **TRMNL X (lg)**<br>landscape | **FAIL**<br>![v2 landscape full](../report/images/97.png) | **FAIL**<br>![v2 landscape half_horizontal](../report/images/98.png) | PASS<br>![v2 landscape half_vertical](../report/images/99.png) | PASS<br>![v2 landscape quadrant](../report/images/100.png) |
| **TRMNL X (lg)**<br>portrait | **FAIL**<br>![v2 portrait full](../report/images/101.png) | **FAIL**<br>![v2 portrait half_horizontal](../report/images/102.png) | **FAIL**<br>![v2 portrait half_vertical](../report/images/103.png) | PASS<br>![v2 portrait quadrant](../report/images/104.png) |

<a id="no-upcoming-events"></a>
## No Upcoming Events (Free Rest of Day) (13/16 passed, 3 failed)

Only past events exist today — verifies `FREE`, `CLEAR`, and empty LATER fallback.

| Device & Orientation | Full | Half Horizontal | Half Vertical | Quadrant |
| :--- | :---: | :---: | :---: | :---: |
| **TRMNL OG (md)**<br>landscape | PASS<br>![og_png landscape full](../report/images/105.png) | PASS<br>![og_png landscape half_horizontal](../report/images/106.png) | PASS<br>![og_png landscape half_vertical](../report/images/107.png) | PASS<br>![og_png landscape quadrant](../report/images/108.png) |
| **TRMNL OG (md)**<br>portrait | PASS<br>![og_png portrait full](../report/images/109.png) | **FAIL**<br>![og_png portrait half_horizontal](../report/images/110.png) | **FAIL**<br>![og_png portrait half_vertical](../report/images/111.png) | **FAIL**<br>![og_png portrait quadrant](../report/images/112.png) |
| **TRMNL X (lg)**<br>landscape | PASS<br>![v2 landscape full](../report/images/113.png) | PASS<br>![v2 landscape half_horizontal](../report/images/114.png) | PASS<br>![v2 landscape half_vertical](../report/images/115.png) | PASS<br>![v2 landscape quadrant](../report/images/116.png) |
| **TRMNL X (lg)**<br>portrait | PASS<br>![v2 portrait full](../report/images/117.png) | PASS<br>![v2 portrait half_horizontal](../report/images/118.png) | PASS<br>![v2 portrait half_vertical](../report/images/119.png) | PASS<br>![v2 portrait quadrant](../report/images/120.png) |

<a id="free-now-upcoming"></a>
## Free Now, Upcoming Events (15/16 passed, 1 failed)

No active NOW event — verifies NEXT promotion into hero and secondary event shifting into NEXT.

| Device & Orientation | Full | Half Horizontal | Half Vertical | Quadrant |
| :--- | :---: | :---: | :---: | :---: |
| **TRMNL OG (md)**<br>landscape | PASS<br>![og_png landscape full](../report/images/121.png) | PASS<br>![og_png landscape half_horizontal](../report/images/122.png) | PASS<br>![og_png landscape half_vertical](../report/images/123.png) | PASS<br>![og_png landscape quadrant](../report/images/124.png) |
| **TRMNL OG (md)**<br>portrait | PASS<br>![og_png portrait full](../report/images/125.png) | PASS<br>![og_png portrait half_horizontal](../report/images/126.png) | PASS<br>![og_png portrait half_vertical](../report/images/127.png) | PASS<br>![og_png portrait quadrant](../report/images/128.png) |
| **TRMNL X (lg)**<br>landscape | PASS<br>![v2 landscape full](../report/images/129.png) | PASS<br>![v2 landscape half_horizontal](../report/images/130.png) | PASS<br>![v2 landscape half_vertical](../report/images/131.png) | PASS<br>![v2 landscape quadrant](../report/images/132.png) |
| **TRMNL X (lg)**<br>portrait | PASS<br>![v2 portrait full](../report/images/133.png) | **FAIL**<br>![v2 portrait half_horizontal](../report/images/134.png) | PASS<br>![v2 portrait half_vertical](../report/images/135.png) | PASS<br>![v2 portrait quadrant](../report/images/136.png) |

<a id="concurrent-events"></a>
## Concurrent / Overlapping Events (`+ 2 more`) (5/16 passed, 11 failed)

Three overlapping active events testing concurrent count badge in hero header.

| Device & Orientation | Full | Half Horizontal | Half Vertical | Quadrant |
| :--- | :---: | :---: | :---: | :---: |
| **TRMNL OG (md)**<br>landscape | PASS<br>![og_png landscape full](../report/images/137.png) | PASS<br>![og_png landscape half_horizontal](../report/images/138.png) | **FAIL**<br>![og_png landscape half_vertical](../report/images/139.png) | PASS<br>![og_png landscape quadrant](../report/images/140.png) |
| **TRMNL OG (md)**<br>portrait | **FAIL**<br>![og_png portrait full](../report/images/141.png) | **FAIL**<br>![og_png portrait half_horizontal](../report/images/142.png) | **FAIL**<br>![og_png portrait half_vertical](../report/images/143.png) | **FAIL**<br>![og_png portrait quadrant](../report/images/144.png) |
| **TRMNL X (lg)**<br>landscape | PASS<br>![v2 landscape full](../report/images/145.png) | **FAIL**<br>![v2 landscape half_horizontal](../report/images/146.png) | **FAIL**<br>![v2 landscape half_vertical](../report/images/147.png) | **FAIL**<br>![v2 landscape quadrant](../report/images/148.png) |
| **TRMNL X (lg)**<br>portrait | **FAIL**<br>![v2 portrait full](../report/images/149.png) | PASS<br>![v2 portrait half_horizontal](../report/images/150.png) | **FAIL**<br>![v2 portrait half_vertical](../report/images/151.png) | **FAIL**<br>![v2 portrait quadrant](../report/images/152.png) |

<a id="all-day-events"></a>
## All-Day Events Enabled (16/16 passed)

`show_all_day_events: true` with active multi-day and single-day all-day events.

| Device & Orientation | Full | Half Horizontal | Half Vertical | Quadrant |
| :--- | :---: | :---: | :---: | :---: |
| **TRMNL OG (md)**<br>landscape | PASS<br>![og_png landscape full](../report/images/153.png) | PASS<br>![og_png landscape half_horizontal](../report/images/154.png) | PASS<br>![og_png landscape half_vertical](../report/images/155.png) | PASS<br>![og_png landscape quadrant](../report/images/156.png) |
| **TRMNL OG (md)**<br>portrait | PASS<br>![og_png portrait full](../report/images/157.png) | PASS<br>![og_png portrait half_horizontal](../report/images/158.png) | PASS<br>![og_png portrait half_vertical](../report/images/159.png) | PASS<br>![og_png portrait quadrant](../report/images/160.png) |
| **TRMNL X (lg)**<br>landscape | PASS<br>![v2 landscape full](../report/images/161.png) | PASS<br>![v2 landscape half_horizontal](../report/images/162.png) | PASS<br>![v2 landscape half_vertical](../report/images/163.png) | PASS<br>![v2 landscape quadrant](../report/images/164.png) |
| **TRMNL X (lg)**<br>portrait | PASS<br>![v2 portrait full](../report/images/165.png) | PASS<br>![v2 portrait half_horizontal](../report/images/166.png) | PASS<br>![v2 portrait half_vertical](../report/images/167.png) | PASS<br>![v2 portrait quadrant](../report/images/168.png) |

<a id="twenty-four-hour-future"></a>
## 24-Hour Format & Future Days (Mixed Case) (14/16 passed, 2 failed)

`time_format: 24h`, `capitalize_text: false`, and events on future dates.

| Device & Orientation | Full | Half Horizontal | Half Vertical | Quadrant |
| :--- | :---: | :---: | :---: | :---: |
| **TRMNL OG (md)**<br>landscape | PASS<br>![og_png landscape full](../report/images/169.png) | PASS<br>![og_png landscape half_horizontal](../report/images/170.png) | PASS<br>![og_png landscape half_vertical](../report/images/171.png) | PASS<br>![og_png landscape quadrant](../report/images/172.png) |
| **TRMNL OG (md)**<br>portrait | PASS<br>![og_png portrait full](../report/images/173.png) | **FAIL**<br>![og_png portrait half_horizontal](../report/images/174.png) | PASS<br>![og_png portrait half_vertical](../report/images/175.png) | PASS<br>![og_png portrait quadrant](../report/images/176.png) |
| **TRMNL X (lg)**<br>landscape | PASS<br>![v2 landscape full](../report/images/177.png) | PASS<br>![v2 landscape half_horizontal](../report/images/178.png) | PASS<br>![v2 landscape half_vertical](../report/images/179.png) | PASS<br>![v2 landscape quadrant](../report/images/180.png) |
| **TRMNL X (lg)**<br>portrait | PASS<br>![v2 portrait full](../report/images/181.png) | **FAIL**<br>![v2 portrait half_horizontal](../report/images/182.png) | PASS<br>![v2 portrait half_vertical](../report/images/183.png) | PASS<br>![v2 portrait quadrant](../report/images/184.png) |

<a id="demo-mode-device--orientation-matrix"></a>
## Demo Mode Device & Orientation Matrix (24/24 passed)

Default built-in demo data across small (`amazon_kindle_2024`), medium (`og_png`), and large (`v2`) devices.

| Device & Orientation | Full | Half Horizontal | Half Vertical | Quadrant |
| :--- | :---: | :---: | :---: | :---: |
| **Kindle 2024 (sm)**<br>landscape | PASS<br>![amazon_kindle_2024 landscape full](../report/images/49.png) | PASS<br>![amazon_kindle_2024 landscape half_horizontal](../report/images/50.png) | PASS<br>![amazon_kindle_2024 landscape half_vertical](../report/images/51.png) | PASS<br>![amazon_kindle_2024 landscape quadrant](../report/images/52.png) |
| **Kindle 2024 (sm)**<br>portrait | PASS<br>![amazon_kindle_2024 portrait full](../report/images/53.png) | PASS<br>![amazon_kindle_2024 portrait half_horizontal](../report/images/54.png) | PASS<br>![amazon_kindle_2024 portrait half_vertical](../report/images/55.png) | PASS<br>![amazon_kindle_2024 portrait quadrant](../report/images/56.png) |
| **TRMNL OG (md)**<br>landscape | PASS<br>![og_png landscape full](../report/images/57.png) | PASS<br>![og_png landscape half_horizontal](../report/images/58.png) | PASS<br>![og_png landscape half_vertical](../report/images/59.png) | PASS<br>![og_png landscape quadrant](../report/images/60.png) |
| **TRMNL OG (md)**<br>portrait | PASS<br>![og_png portrait full](../report/images/61.png) | PASS<br>![og_png portrait half_horizontal](../report/images/62.png) | PASS<br>![og_png portrait half_vertical](../report/images/63.png) | PASS<br>![og_png portrait quadrant](../report/images/64.png) |
| **TRMNL X (lg)**<br>landscape | PASS<br>![v2 landscape full](../report/images/65.png) | PASS<br>![v2 landscape half_horizontal](../report/images/66.png) | PASS<br>![v2 landscape half_vertical](../report/images/67.png) | PASS<br>![v2 landscape quadrant](../report/images/68.png) |
| **TRMNL X (lg)**<br>portrait | PASS<br>![v2 portrait full](../report/images/69.png) | PASS<br>![v2 portrait half_horizontal](../report/images/70.png) | PASS<br>![v2 portrait half_vertical](../report/images/71.png) | PASS<br>![v2 portrait quadrant](../report/images/72.png) |

