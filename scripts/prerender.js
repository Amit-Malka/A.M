/**
 * Postbuild prerender for the CRA app.
 *
 * The site is client-rendered, so the raw HTML used to contain an empty <div id="root">.
 * After `react-scripts build`, this script renders <App /> to a string with
 * react-dom/server and injects it into build/index.html, so crawlers (search engines
 * and AI crawlers) get the full page text without running JavaScript.
 *
 * In the browser, src/index.tsx calls createRoot(...).render(...), which replaces the
 * prerendered markup, so runtime behaviour is unchanged.
 */
const fs = require('fs');
const os = require('os');
const path = require('path');
const esbuild = require('esbuild');

const root = path.resolve(__dirname, '..');
const buildDir = path.join(root, 'build');
const indexPath = path.join(buildDir, 'index.html');

async function main() {
  if (!fs.existsSync(indexPath)) {
    throw new Error('build/index.html not found. Run `react-scripts build` first.');
  }

  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'am-prerender-'));
  const bundlePath = path.join(tmpDir, 'prerender-entry.cjs');

  await esbuild.build({
    entryPoints: [path.join(__dirname, 'prerender-entry.tsx')],
    bundle: true,
    outfile: bundlePath,
    platform: 'node',
    format: 'cjs',
    target: 'node18',
    jsx: 'automatic',
    logLevel: 'warning',
    // Same compile-time replacements CRA applies to the client bundle.
    define: {
      'process.env.NODE_ENV': '"production"',
      'process.env.PUBLIC_URL': '""',
    },
    loader: {
      '.css': 'empty',
      '.svg': 'empty',
      '.png': 'empty',
      '.jpg': 'empty',
      '.webp': 'empty',
    },
  });

  const { render } = require(bundlePath);
  const appHtml = render();
  fs.rmSync(tmpDir, { recursive: true, force: true });

  const html = fs.readFileSync(indexPath, 'utf8');
  const placeholder = '<div id="root"></div>';
  if (!html.includes(placeholder)) {
    throw new Error('Could not find <div id="root"></div> in build/index.html');
  }
  fs.writeFileSync(indexPath, html.replace(placeholder, `<div id="root">${appHtml}</div>`));

  const checks = ['AI Builder &amp; Transformation Lead', 'I lead AI adoption', 'DIT Technologies'];
  const out = fs.readFileSync(indexPath, 'utf8');
  const missing = checks.filter((c) => !out.includes(c));
  if (missing.length) {
    throw new Error('Prerendered HTML is missing expected text: ' + missing.join(', '));
  }
  console.log('Prerendered build/index.html (' + appHtml.length + ' chars of app markup).');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
