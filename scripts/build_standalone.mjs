/**
 * Bundles Vite dist/ (HTML + CSS + JS + WebP/PNG assets) into a single
 * self-contained offline HTML artifact so it works cleanly inside Antigravity
 * preview and as a single downloadable file.
 */
import fs from 'node:fs';
import path from 'node:path';

const APP_ROOT = '/home/antigravity/cantonese-st-animal-app';
const DIST_DIR = path.join(APP_ROOT, 'dist');
const OUT_ARTIFACT = '/home/antigravity/.gemini/jetski/brain/v1/default/jetski_remote_agents_3p_devbox/ac261a1a-071e-45c6-a443-8617029bcbb9/cantonese_st_animal_game.html';
const OUT_COPY = '/home/antigravity/cantonese-st-animal-game/index.html';

let html = fs.readFileSync(path.join(DIST_DIR, 'index.html'), 'utf8');

// Inline CSS
html = html.replace(/<link\s+rel="stylesheet"[^>]*href="([^"]+)"[^>]*>/g, (_, href) => {
  const clean = href.replace(/^\.\//, '');
  const cssPath = path.join(DIST_DIR, clean);
  if (!fs.existsSync(cssPath)) throw new Error(`Missing CSS: ${cssPath}`);
  const css = fs.readFileSync(cssPath, 'utf8');
  return `<style>\n${css}\n</style>`;
});

// Inline module JS
html = html.replace(/<script\s+type="module"[^>]*src="([^"]+)"[^>]*><\/script>/g, (_, src) => {
  const clean = src.replace(/^\.\//, '');
  const jsPath = path.join(DIST_DIR, clean);
  if (!fs.existsSync(jsPath)) throw new Error(`Missing JS: ${jsPath}`);
  const js = fs.readFileSync(jsPath, 'utf8');
  return `<script type="module">\n${js}\n</script>`;
});

// Remove manifest link in single-file offline HTML
html = html.replace(/<link\s+rel="manifest"[^>]*>\s*/g, '');

// Build base64 map for every file under dist/assets/images and dist/assets/icons
const dataMap = new Map();
function walk(dir, relPrefix) {
  if (!fs.existsSync(dir)) return;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    const rel = `${relPrefix}/${entry.name}`;
    if (entry.isDirectory()) walk(full, rel);
    else if (/\.(webp|png|jpg)$/i.test(entry.name)) {
      const ext = path.extname(entry.name).slice(1).toLowerCase();
      const mime = ext === 'webp' ? 'image/webp' : ext === 'png' ? 'image/png' : 'image/jpeg';
      const b64 = fs.readFileSync(full).toString('base64');
      dataMap.set(`./${rel}`, `data:${mime};base64,${b64}`);
    }
  }
}
walk(path.join(DIST_DIR, 'assets/images'), 'assets/images');
walk(path.join(DIST_DIR, 'assets/icons'), 'assets/icons');

// Replace static ./assets/images/... and ./assets/icons/... literals first
let replacedCount = 0;
for (const [relPath, uri] of dataMap.entries()) {
  if (html.includes(relPath)) {
    html = html.split(relPath).join(uri);
    replacedCount += 1;
  }
}

// Inject dynamic lookup helper for Vite template literal calls (`./assets/images/animals/${id}.webp`)
const dynamicObj = {};
for (const [relPath, uri] of dataMap.entries()) {
  if (relPath.startsWith('./assets/images/')) {
    dynamicObj[relPath] = uri;
  }
}
const patchScript = `<script>
window.__ST_INLINE_ASSETS = ${JSON.stringify(dynamicObj)};
</script>`;
html = html.replace('<script type="module">', `${patchScript}\n<script type="module">`);

// Rewrite ASSET_URLS arrow functions inside inlined JS if present
html = html
  .replace(/`\.\/*assets\/images\/animals\/\$\{([^}]+)\}\.webp`/g, `(window.__ST_INLINE_ASSETS['./assets/images/animals/' + ($1) + '.webp'] || '')`)
  .replace(/`\.\/*assets\/images\/objects\/\$\{([^}]+)\}\.webp`/g, `(window.__ST_INLINE_ASSETS['./assets/images/objects/' + ($1) + '.webp'] || '')`)
  .replace(/`\.\/*assets\/images\/verbs\/\$\{([^}]+)\}\.webp`/g, `(window.__ST_INLINE_ASSETS['./assets/images/verbs/' + ($1) + '.webp'] || '')`)
  .replace(/`\.\/*assets\/images\/scenes\/\$\{([^}]+)\}\.webp`/g, `(window.__ST_INLINE_ASSETS['./assets/images/scenes/' + ($1) + '.webp'] || '')`)
  .replace(/`\.\/*assets\/images\/actions\/\$\{([^}]+)\}\.webp`/g, `(window.__ST_INLINE_ASSETS['./assets/images/actions/' + ($1) + '.webp'] || '')`)
  .replace(/`\.\/*assets\/images\/sequencing\/\$\{([^}]+)\}\.webp`/g, `(window.__ST_INLINE_ASSETS['./assets/images/sequencing/' + ($1) + '.webp'] || '')`);

fs.mkdirSync(path.dirname(OUT_ARTIFACT), { recursive: true });
fs.mkdirSync(path.dirname(OUT_COPY), { recursive: true });
fs.writeFileSync(OUT_ARTIFACT, html, 'utf8');
fs.writeFileSync(OUT_COPY, html, 'utf8');

console.log(`STANDALONE_OK: ${Math.round(Buffer.byteLength(html) / 1024)} KB (static replaced=${replacedCount}, dynamic pool=${Object.keys(dynamicObj).length})`);
