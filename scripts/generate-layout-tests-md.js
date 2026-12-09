#!/usr/bin/env node
/**
 * Generates tests/LAYOUT_TESTS.md from report/report.json produced by:
 *   ./bin/trmnlp test --report report
 *
 * Usage:
 *   node scripts/generate-layout-tests-md.js
 */

const fs = require('fs');
const path = require('path');

const ROOT_DIR = path.resolve(__dirname, '..');
const REPORT_DIR = path.join(ROOT_DIR, 'report');
const REPORT_PATH = path.join(REPORT_DIR, 'report.json');
const OUT_PATH = path.join(ROOT_DIR, 'tests', 'LAYOUT_TESTS.md');
const IMAGES_OUT_DIR = path.join(ROOT_DIR, 'tests', 'images');

if (!fs.existsSync(REPORT_PATH)) {
  console.error('Missing report/report.json. Run `./bin/trmnlp test --report report` first.');
  process.exit(1);
}

const report = JSON.parse(fs.readFileSync(REPORT_PATH, 'utf8'));
const examples = report.examples || [];

const passed = examples.filter((e) => e.status === 'passed');
const failed = examples.filter((e) => e.status !== 'passed');

// Parse scenario / device / orientation / view from example descriptions
const scenarioRegex = /renders \[([^\]]+)\] on (\S+) \((\w+), (\w+)\)$/;
const matrixRegex = /renders cleanly on (\S+) \((\w+), (\w+)\)$/;

const scenarioGroups = new Map();
const matrixItems = [];

for (const ex of examples) {
  const screen = (ex.screens || [])[0];
  if (!screen || !screen.image) continue;

  const sMatch = ex.description.match(scenarioRegex);
  if (sMatch) {
    const [, scenario, device, orientation, view] = sMatch;
    if (!scenarioGroups.has(scenario)) scenarioGroups.set(scenario, []);
    scenarioGroups.get(scenario).push({
      scenario,
      device,
      orientation,
      view,
      status: ex.status,
      message: ex.message,
      image: screen.image,
      width: screen.width,
      height: screen.height,
    });
    continue;
  }

  const mMatch = ex.description.match(matrixRegex);
  if (mMatch) {
    const [, device, orientation, view] = mMatch;
    matrixItems.push({
      device,
      orientation,
      view,
      status: ex.status,
      message: ex.message,
      image: screen.image,
      width: screen.width,
      height: screen.height,
    });
  }
}

const SCENARIO_META = {
  short_titles: {
    title: 'Short Titles (`1:1`, `Sync`, `Gym`, `Call`)',
    desc: 'Ultra-short event names verifying `data-value-fit` scaling and spacing.',
  },
  long_titles: {
    title: 'Long Titles (60–90+ chars)',
    desc: 'Long multi-word titles across NOW, NEXT, and LATER testing wrapping, `data-value-fit`, and `data-clamp`.',
  },
  no_upcoming_events: {
    title: 'No Upcoming Events (Free Rest of Day)',
    desc: 'Only past events exist today — verifies `FREE`, `CLEAR`, and empty LATER fallback.',
  },
  free_now_upcoming: {
    title: 'Free Now, Upcoming Events',
    desc: 'No active NOW event — verifies NEXT promotion into hero and secondary event shifting into NEXT.',
  },
  concurrent_events: {
    title: 'Concurrent / Overlapping Events (`+ 2 more`)',
    desc: 'Three overlapping active events testing concurrent count badge in hero header.',
  },
  all_day_events: {
    title: 'All-Day Events Enabled',
    desc: '`show_all_day_events: true` with active multi-day and single-day all-day events.',
  },
  twenty_four_hour_future: {
    title: '24-Hour Format & Future Days (Mixed Case)',
    desc: '`time_format: 24h`, `capitalize_text: false`, and events on future dates.',
  },
};

const DEVICE_LABELS = {
  amazon_kindle_2024: 'Kindle 2024 (sm)',
  og_png: 'TRMNL OG (md)',
  og_bwry: 'TRMNL OG Color (og_bwry / color-4bwry)',
  v2: 'TRMNL X (lg)',
};

const VIEWS = ['full', 'half_horizontal', 'half_vertical', 'quadrant'];

function firstLine(msg) {
  if (!msg) return '';
  return msg
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean)
    .join(' ')
    .replace(/\|/g, '\\|');
}

// Recreate tests/images/ so stale screenshots are never left behind
fs.rmSync(IMAGES_OUT_DIR, { recursive: true, force: true });
fs.mkdirSync(IMAGES_OUT_DIR, { recursive: true });

let copiedCount = 0;

function copyScreenshot(srcRelPath, targetFileName) {
  const srcAbs = path.join(REPORT_DIR, srcRelPath);
  const destAbs = path.join(IMAGES_OUT_DIR, targetFileName);
  fs.copyFileSync(srcAbs, destAbs);
  copiedCount += 1;
  return `images/${targetFileName}`;
}

function renderMatrixTable(items, prefix) {
  const rows = [];
  const devices = [...new Set(items.map((i) => i.device))];
  const orientations = ['landscape', 'portrait'];

  rows.push('| Device & Orientation | Full | Half Horizontal | Half Vertical | Quadrant |');
  rows.push('| :--- | :---: | :---: | :---: | :---: |');

  for (const device of devices) {
    for (const orientation of orientations) {
      const cells = VIEWS.map((view) => {
        const item = items.find(
          (i) => i.device === device && i.orientation === orientation && i.view === view
        );
        if (!item) return '—';
        const badge = item.status === 'passed' ? 'PASS' : '**FAIL**';
        const relImg = copyScreenshot(
          item.image,
          `${prefix}-${device}-${orientation}-${view}.png`
        );
        return `${badge}<br>![${device} ${orientation} ${view}](${relImg})`;
      });
      const devLabel = DEVICE_LABELS[device] || device;
      rows.push(`| **${devLabel}**<br>${orientation} | ${cells.join(' | ')} |`);
    }
  }
  return rows.join('\n');
}

const lines = [];
lines.push('# Calendar XL — Layout & Data Variation Test Gallery');
lines.push('');
lines.push(
  '> Auto-generated from `report/report.json` via `node scripts/generate-layout-tests-md.js` after running `./bin/trmnlp test --report report`.'
);
lines.push(
  '> Screenshots are copied into `tests/images/` so they render directly on GitHub.'
);
lines.push('');
lines.push('## Summary');
lines.push('');
lines.push(`- **Total RSpec examples:** ${examples.length}`);
lines.push(`- **Passed:** ${passed.length}`);
lines.push(`- **Failed:** ${failed.length}`);
lines.push('');

lines.push('| Scenario | Passed | Failed | Total |');
lines.push('| :--- | :---: | :---: | :---: |');
for (const [name, items] of scenarioGroups.entries()) {
  const p = items.filter((i) => i.status === 'passed').length;
  const f = items.length - p;
  lines.push(`| [${name}](#${name.replace(/_/g, '-')}) | ${p} | ${f > 0 ? `**${f}**` : '0'} | ${items.length} |`);
}
if (matrixItems.length > 0) {
  const p = matrixItems.filter((i) => i.status === 'passed').length;
  const f = matrixItems.length - p;
  lines.push(`| [demo_mode_matrix](#demo-mode-device--orientation-matrix) | ${p} | ${f > 0 ? `**${f}**` : '0'} | ${matrixItems.length} |`);
}
lines.push('');

if (failed.length > 0) {
  lines.push('## Failures Found');
  lines.push('');
  lines.push('| Test | Failure Details |');
  lines.push('| :--- | :--- |');
  for (const ex of failed) {
    lines.push(`| ${ex.description.replace(/^Calendar XL /, '')} | ${firstLine(ex.message)} |`);
  }
  lines.push('');
}

for (const [name, items] of scenarioGroups.entries()) {
  const meta = SCENARIO_META[name] || { title: name, desc: '' };
  const p = items.filter((i) => i.status === 'passed').length;
  const f = items.length - p;
  lines.push(`<a id="${name.replace(/_/g, '-')}"></a>`);
  lines.push(`## ${meta.title} (${p}/${items.length} passed${f > 0 ? `, ${f} failed` : ''})`);
  lines.push('');
  if (meta.desc) {
    lines.push(meta.desc);
    lines.push('');
  }
  lines.push(renderMatrixTable(items, name));
  lines.push('');
}

if (matrixItems.length > 0) {
  const p = matrixItems.filter((i) => i.status === 'passed').length;
  const f = matrixItems.length - p;
  lines.push('<a id="demo-mode-device--orientation-matrix"></a>');
  lines.push(`## Demo Mode Device & Orientation Matrix (${p}/${matrixItems.length} passed${f > 0 ? `, ${f} failed` : ''})`);
  lines.push('');
  lines.push('Default built-in demo data across small (`amazon_kindle_2024`), medium (`og_png`), and large (`v2`) devices.');
  lines.push('');
  lines.push(renderMatrixTable(matrixItems, 'demo_mode'));
  lines.push('');
}

fs.writeFileSync(OUT_PATH, `${lines.join('\n')}\n`, 'utf8');
console.log(
  `Generated ${path.relative(ROOT_DIR, OUT_PATH)} and copied ${copiedCount} images to ${path.relative(ROOT_DIR, IMAGES_OUT_DIR)} (${examples.length} examples: ${passed.length} passed, ${failed.length} failed)`
);
