#!/usr/bin/env node
/**
 * Deterministic Liquid + TRMNL Framework preview renderer.
 *
 * Renders all 4 Calendar XL layouts across 4 device profiles:
 *   - TRMNL OG Landscape (800x480, 1x)
 *   - TRMNL OG Portrait (480x800, 1x)
 *   - TRMNL X Landscape (1040x780 @ 1.8x -> 1872x1404)
 *   - TRMNL X Portrait (780x1040 @ 1.8x -> 1404x1872)
 *
 * Usage:
 *   node scripts/render-previews.js [--out-dir assets/demo]
 */

const fs = require('fs');
const path = require('path');
const { Liquid, defaultOperators } = require('liquidjs');
const puppeteer = require('puppeteer-core');

const ROOT_DIR = path.resolve(__dirname, '..');
const TEMPLATES_DIR = path.join(ROOT_DIR, 'templates');
const DEFAULT_OUT_DIR = path.join(ROOT_DIR, 'assets', 'demo');

// Fixed UTC timestamp for deterministic demo snapshots (Thu, Mar 19 2026 20:08:00 UTC)
const FIXED_NOW_MS = Date.UTC(2026, 2, 19, 20, 8, 0);

const CHROME_CANDIDATES = [
  process.env.CHROME_PATH,
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/Applications/Chromium.app/Contents/MacOS/Chromium',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser',
].filter(Boolean);

function findChromeExecutable() {
  for (const candidate of CHROME_CANDIDATES) {
    if (fs.existsSync(candidate)) {
      return candidate;
    }
  }
  throw new Error(
    'Could not find Chrome/Chromium executable. Set CHROME_PATH environment variable.'
  );
}

/**
 * Formats a Date in UTC using Ruby/Liquid strftime tokens used by Calendar XL.
 */
function formatStrftimeUTC(date, fmt) {
  const MONTHS_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const DAYS_SHORT = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const pad2 = (n) => String(n).padStart(2, '0');

  const hours24 = date.getUTCHours();
  const hours12 = hours24 % 12 === 0 ? 12 : hours24 % 12;

  return fmt.replace(/%-?[a-zA-Z%]/g, (token) => {
    switch (token) {
      case '%%': return '%';
      case '%s': return String(Math.floor(date.getTime() / 1000));
      case '%Y': return String(date.getUTCFullYear());
      case '%m': return pad2(date.getUTCMonth() + 1);
      case '%-m': return String(date.getUTCMonth() + 1);
      case '%d': return pad2(date.getUTCDate());
      case '%-d': return String(date.getUTCDate());
      case '%b': return MONTHS_SHORT[date.getUTCMonth()];
      case '%a': return DAYS_SHORT[date.getUTCDay()];
      case '%H': return pad2(hours24);
      case '%-H': return String(hours24);
      case '%I': return pad2(hours12);
      case '%-I': return String(hours12);
      case '%M': return pad2(date.getUTCMinutes());
      case '%S': return pad2(date.getUTCSeconds());
      case '%p': return hours24 < 12 ? 'AM' : 'PM';
      case '%P': return hours24 < 12 ? 'am' : 'pm';
      default: return token;
    }
  });
}

function parseLiquidDate(value) {
  if (value === 'now' || value === 'today') {
    return new Date(FIXED_NOW_MS);
  }
  if (typeof value === 'number') {
    // Unix seconds vs milliseconds heuristic
    return new Date(value < 1e11 ? value * 1000 : value);
  }
  if (typeof value === 'string') {
    const trimmed = value.trim();
    if (/^\d+$/.test(trimmed)) {
      const num = Number(trimmed);
      return new Date(num < 1e11 ? num * 1000 : num);
    }
    const parsed = new Date(trimmed);
    if (!Number.isNaN(parsed.getTime())) {
      return parsed;
    }
  }
  if (value instanceof Date) {
    return value;
  }
  return new Date(FIXED_NOW_MS);
}

/**
 * Extracts `{% template name %}...{% endtemplate %}` blocks from shared.liquid
 * and returns `{ sharedBody, namedTemplates }`.
 */
function parseSharedTemplates(sharedSource) {
  const namedTemplates = {};
  const templateRegex = /\{%-?\s*template\s+([a-zA-Z0-9_]+)\s*-?%\}([\s\S]*?)\{%-?\s*endtemplate\s*-?%\}/g;
  const sharedBody = sharedSource.replace(templateRegex, (_, name, body) => {
    namedTemplates[name] = body.trim();
    return '';
  });
  return { sharedBody, namedTemplates };
}

function isBlankValue(v) {
  if (v === null || v === undefined || v === '' || v === false) return true;
  const ctor = v && v.constructor && v.constructor.name;
  if (ctor === 'BlankDrop' || ctor === 'NullDrop' || ctor === 'EmptyDrop') return true;
  if (Array.isArray(v) && v.length === 0) return true;
  return false;
}

function createLiquidEngine(namedTemplates) {
  const eq = function* (l, r) {
    const lCtor = l && l.constructor && l.constructor.name;
    const rCtor = r && r.constructor && r.constructor.name;
    if (lCtor === 'BlankDrop' || rCtor === 'BlankDrop') {
      return isBlankValue(l) && isBlankValue(r);
    }
    return yield defaultOperators['=='](l, r);
  };
  const neq = function* (l, r) {
    return !(yield eq(l, r));
  };

  const engine = new Liquid({
    strictFilters: false,
    strictVariables: false,
    relativeReference: false,
    operators: {
      ...defaultOperators,
      '==': eq,
      '!=': neq,
    },
    fs: {
      readFileSync: (file) => namedTemplates[file] ?? '',
      readFile: async (file) => namedTemplates[file] ?? '',
      existsSync: (file) => Object.prototype.hasOwnProperty.call(namedTemplates, file),
      exists: async (file) => Object.prototype.hasOwnProperty.call(namedTemplates, file),
      resolve: (_root, file) => file,
    },
  });

  engine.registerFilter('parse_json', (str) => {
    if (typeof str !== 'string') return str;
    return JSON.parse(str);
  });

  engine.registerFilter('date', (value, fmt) => {
    if (value === undefined || value === null || value === '') return '';
    const d = parseLiquidDate(value);
    return formatStrftimeUTC(d, fmt || '%Y-%m-%d');
  });

  return engine;
}

const DEVICES = [
  {
    id: 'og',
    prefix: 'preview',
    width: 800,
    height: 480,
    scaleFactor: 1,
    screenClasses: 'screen screen--og_png screen--md screen--density-1x screen--1bit',
  },
  {
    id: 'og-portrait',
    prefix: 'preview-portrait',
    width: 480,
    height: 800,
    scaleFactor: 1,
    screenClasses: 'screen screen--og_png screen--md screen--density-1x screen--1bit screen--portrait',
  },
  {
    id: 'trmnl-x-landscape',
    prefix: 'preview-trmnl-x-landscape',
    width: 1040,
    height: 780,
    scaleFactor: 1.8,
    screenClasses: 'screen screen--v2 screen--lg screen--density-2x screen--4bit',
  },
  {
    id: 'trmnl-x-portrait',
    prefix: 'preview-trmnl-x-portrait',
    width: 780,
    height: 1040,
    scaleFactor: 1.8,
    screenClasses: 'screen screen--v2 screen--lg screen--density-2x screen--4bit screen--portrait',
  },
];

const LAYOUTS = [
  { name: 'full', slug: 'full', templateFile: 'full.liquid', viewClass: 'view--full', mashupClass: null },
  { name: 'half_horizontal', slug: 'half-horizontal', templateFile: 'half_horizontal.liquid', viewClass: 'view--half_horizontal', mashupClass: 'mashup--1Tx1B' },
  { name: 'half_vertical', slug: 'half-vertical', templateFile: 'half_vertical.liquid', viewClass: 'view--half_vertical', mashupClass: 'mashup--1Lx1R' },
  { name: 'quadrant', slug: 'quadrant', templateFile: 'quadrant.liquid', viewClass: 'view--quadrant', mashupClass: 'mashup--2x2' },
];

function buildHtmlDocument({ screenClasses, viewClass, mashupClass, renderedMarkup }) {
  const viewHtml = `<div class="view ${viewClass}">${renderedMarkup}</div>`;
  const innerHtml = mashupClass
    ? `<div class="mashup ${mashupClass}">${viewHtml}</div>`
    : viewHtml;

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <link rel="stylesheet" href="https://trmnl.com/css/latest/plugins.css" />
  <script src="https://trmnl.com/js/latest/plugins.js"></script>
  <style>
    html, body {
      margin: 0;
      padding: 0;
      background: #ffffff;
    }
  </style>
</head>
<body class="environment trmnl">
  <div class="${screenClasses}">
    ${innerHtml}
  </div>
</body>
</html>`;
}

async function renderAllPreviews(outDir = DEFAULT_OUT_DIR) {
  fs.mkdirSync(outDir, { recursive: true });

  const sharedSource = fs.readFileSync(path.join(TEMPLATES_DIR, 'shared.liquid'), 'utf8');
  const { sharedBody, namedTemplates } = parseSharedTemplates(sharedSource);
  const engine = createLiquidEngine(namedTemplates);

  const chromePath = findChromeExecutable();
  const browser = await puppeteer.launch({
    executablePath: chromePath,
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  });

  const generatedFiles = [];

  try {
    for (const device of DEVICES) {
      const page = await browser.newPage();
      await page.setViewport({
        width: device.width,
        height: device.height,
        deviceScaleFactor: device.scaleFactor,
      });

      const context = {
        trmnl: {
          device: {
            width: device.width,
            height: device.height,
          },
          plugin_settings: {
            custom_fields_values: {
              demo_mode: 'true',
              capitalize_text: 'true',
              show_all_day_in_later: 'true',
            },
          },
        },
        calendar_source: null,
      };

      for (const layout of LAYOUTS) {
        const layoutSource = fs.readFileSync(path.join(TEMPLATES_DIR, layout.templateFile), 'utf8');
        const combinedLiquid = `${sharedBody}\n${layoutSource}`;
        const renderedMarkup = await engine.parseAndRender(combinedLiquid, context);

        const html = buildHtmlDocument({
          screenClasses: device.screenClasses,
          viewClass: layout.viewClass,
          mashupClass: layout.mashupClass,
          renderedMarkup,
        });

        await page.setContent(html, { waitUntil: 'load', timeout: 30000 });
        // Give TRMNL plugins.js (e.g. data-value-fit / text fitting) a brief tick to settle
        await page.evaluate(() => document.fonts.ready);
        await new Promise((r) => setTimeout(r, 150));

        const outFile = path.join(outDir, `${device.prefix}-${layout.slug}.png`);
        const target = layout.name === 'full' ? await page.$('.screen') : await page.$('.view');
        await target.screenshot({ path: outFile });

        generatedFiles.push(outFile);
        console.log(`Rendered ${path.relative(ROOT_DIR, outFile)}`);
      }

      await page.close();
    }
  } finally {
    await browser.close();
  }

  return generatedFiles;
}

if (require.main === module) {
  const args = process.argv.slice(2);
  const outIdx = args.indexOf('--out-dir');
  const outDir = outIdx !== -1 && args[outIdx + 1] ? path.resolve(args[outIdx + 1]) : DEFAULT_OUT_DIR;

  renderAllPreviews(outDir)
    .then((files) => {
      console.log(`Successfully rendered ${files.length} preview images.`);
    })
    .catch((err) => {
      console.error('Failed to render previews:', err);
      process.exit(1);
    });
}

module.exports = { renderAllPreviews, DEVICES, LAYOUTS };
