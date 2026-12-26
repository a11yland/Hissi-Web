#!/usr/bin/env node
/**
 * Automated accessibility check: axe-core over every built page in dist/.
 *
 * Every page (all *.html files, so the route table plus 404.html) is checked in a light and a dark
 * colour scheme at 1280 and 320 CSS pixels. Violations of level A and AA rules fail the run;
 * AAA and best-practice violations are printed as warnings. Motion is reduced so that results do
 * not depend on the state of an animation.
 *
 *   npm run build && npm run axe
 *
 * Needs a browser once: npx playwright install chromium
 */
import { createServer } from 'node:http';
import { readdir, readFile } from 'node:fs/promises';
import { extname, join, normalize, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import { AxeBuilder } from '@axe-core/playwright';

const DIST = fileURLToPath(new URL('../dist/', import.meta.url));
const REQUIRED = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];
const BONUS = ['wcag2aaa', 'wcag22aaa', 'best-practice'];
/** Rules axe leaves off by default; they run here because AAA is the bonus goal. */
const OPT_IN = ['color-contrast-enhanced', 'identical-links-same-purpose', 'meta-refresh-no-exceptions', 'target-size'];
const SCHEMES = ['light', 'dark'];
const WIDTHS = [1280, 320];
const TYPES = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.avif': 'image/avif', '.woff2': 'font/woff2',
  '.xml': 'application/xml', '.txt': 'text/plain', '.json': 'application/json', '.ico': 'image/x-icon',
};

async function* pages(dir, prefix = '/') {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    if (entry.isDirectory() && !entry.name.startsWith('_')) yield* pages(join(dir, entry.name), `${prefix}${entry.name}/`);
    else if (entry.name === 'index.html') yield prefix;
    else if (entry.name.endsWith('.html')) yield `${prefix}${entry.name}`;
  }
}

/** Serves dist/ like the CDN does: directories answer with their index.html. */
const server = createServer(async (req, res) => {
  const pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
  const file = normalize(join(DIST, pathname.endsWith('/') ? `${pathname}index.html` : pathname));
  if (!file.startsWith(DIST.endsWith(sep) ? DIST : DIST + sep)) return res.writeHead(403).end();
  try {
    const body = await readFile(file);
    res.writeHead(200, { 'content-type': TYPES[extname(file)] ?? 'application/octet-stream' }).end(body);
  } catch {
    res.writeHead(404).end();
  }
});
await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
const origin = `http://127.0.0.1:${server.address().port}`;

const paths = [];
for await (const path of pages(DIST)) paths.push(path);
paths.sort();
if (paths.length === 0) {
  console.error('No pages in dist/. Run `npm run build` first.');
  process.exit(1);
}

const browser = await chromium.launch();
const errors = [];
const warnings = [];
let runs = 0;

for (const colorScheme of SCHEMES) {
  for (const width of WIDTHS) {
    const context = await browser.newContext({ colorScheme, reducedMotion: 'reduce', viewport: { width, height: 800 } });
    const page = await context.newPage();
    for (const path of paths) {
      await page.goto(origin + path, { waitUntil: 'load' });
      const { violations } = await new AxeBuilder({ page })
        .withTags([...REQUIRED, ...BONUS])
        .options({ rules: Object.fromEntries(OPT_IN.map((id) => [id, { enabled: true }])) })
        .analyze();
      runs += 1;
      for (const v of violations) {
        const required = v.tags.some((tag) => REQUIRED.includes(tag));
        (required ? errors : warnings).push({ path, colorScheme, width, id: v.id, help: v.help, nodes: v.nodes.map((n) => n.target.join(' ')) });
      }
    }
    await context.close();
  }
}

await browser.close();
server.close();

/** One line per rule and page; the schemes and widths it occurred in are collected. */
function report(title, items) {
  if (items.length === 0) return;
  const grouped = new Map();
  for (const item of items) {
    const key = `${item.path}  ${item.id}`;
    const entry = grouped.get(key) ?? { ...item, where: new Set(), nodes: new Set() };
    entry.where.add(`${item.colorScheme} ${item.width}`);
    item.nodes.forEach((node) => entry.nodes.add(node));
    grouped.set(key, entry);
  }
  console.log(`\n${title} (${grouped.size})`);
  for (const [key, entry] of grouped) {
    console.log(`  ${key}: ${entry.help} [${[...entry.where].join(', ')}]`);
    for (const node of entry.nodes) console.log(`    ${node}`);
  }
}

report('Warnings: AAA and best practice', warnings);
report('Errors: level A and AA', errors);
console.log(`\naxe: ${paths.length} pages, ${runs} runs, ${errors.length} errors, ${warnings.length} warnings`);
process.exitCode = errors.length > 0 ? 1 : 0;
