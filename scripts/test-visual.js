#!/usr/bin/env node
/**
 * Automated visual regression test for Calendar XL.
 *
 * Re-renders all 16 device/orientation/layout previews into a temporary directory
 * and compares each against the committed baseline in assets/demo/.
 *
 * Usage:
 *   node scripts/test-visual.js
 */

const fs = require('fs');
const os = require('os');
const path = require('path');
const { PNG } = require('pngjs');
const { renderAllPreviews, DEVICES, LAYOUTS } = require('./render-previews');

const ROOT_DIR = path.resolve(__dirname, '..');
const BASELINE_DIR = path.join(ROOT_DIR, 'assets', 'demo');
const MAX_DIFF_RATIO = 0.001; // 0.1% pixel tolerance

async function runVisualTests() {
  const { default: pixelmatch } = await import('pixelmatch');
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'trmnl-calendar-xl-visual-'));
  let hasFailures = false;

  const expectedFiles = [];
  for (const device of DEVICES) {
    for (const layout of LAYOUTS) {
      expectedFiles.push(`${device.prefix}-${layout.slug}.png`);
    }
  }

  try {
    console.log(`Rendering current templates to ${tmpDir}...`);
    await renderAllPreviews(tmpDir);

    for (const filename of expectedFiles) {
      const baselinePath = path.join(BASELINE_DIR, filename);
      const actualPath = path.join(tmpDir, filename);

      if (!fs.existsSync(baselinePath)) {
        console.error(`FAIL ${filename}: missing baseline at ${path.relative(ROOT_DIR, baselinePath)}`);
        hasFailures = true;
        continue;
      }

      const baselinePng = PNG.sync.read(fs.readFileSync(baselinePath));
      const actualPng = PNG.sync.read(fs.readFileSync(actualPath));

      if (baselinePng.width !== actualPng.width || baselinePng.height !== actualPng.height) {
        console.error(
          `FAIL ${filename}: dimension mismatch (baseline ${baselinePng.width}x${baselinePng.height} vs actual ${actualPng.width}x${actualPng.height})`
        );
        hasFailures = true;
        continue;
      }

      const diffPng = new PNG({ width: baselinePng.width, height: baselinePng.height });
      const diffPixels = pixelmatch(
        baselinePng.data,
        actualPng.data,
        diffPng.data,
        baselinePng.width,
        baselinePng.height,
        { threshold: 0.1 }
      );

      const totalPixels = baselinePng.width * baselinePng.height;
      const diffRatio = diffPixels / totalPixels;

      if (diffRatio > MAX_DIFF_RATIO) {
        const diffPath = path.join(tmpDir, filename.replace(/\.png$/, '-diff.png'));
        fs.writeFileSync(diffPath, PNG.sync.write(diffPng));
        console.error(
          `FAIL ${filename}: ${diffPixels} pixels differ (${(diffRatio * 100).toFixed(3)}%, max ${(MAX_DIFF_RATIO * 100).toFixed(2)}%). Diff saved to ${diffPath}`
        );
        hasFailures = true;
      } else {
        console.log(`PASS ${filename} (${diffPixels} diff pixels, ${(diffRatio * 100).toFixed(4)}%)`);
      }
    }
  } finally {
    if (!hasFailures) {
      fs.rmSync(tmpDir, { recursive: true, force: true });
    }
  }

  if (hasFailures) {
    console.error('\nVisual regression check failed. If layout changes are intentional, run: npm run render:demo');
    process.exit(1);
  }

  console.log(`\nAll ${expectedFiles.length} visual regression checks passed.`);
}

runVisualTests().catch((err) => {
  console.error('Visual regression test crashed:', err);
  process.exit(1);
});
