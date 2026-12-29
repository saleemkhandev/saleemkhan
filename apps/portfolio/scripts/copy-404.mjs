/**
 * Vercel serves `404.html` from the deployment root with HTTP 404 for missing
 * paths. Angular prerenders the not-found route at `/404/index.html`; copy it
 * to `404.html` after a production build.
 */
import { copyFile, access } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const browserDir = path.resolve(
  __dirname,
  '../../../dist/apps/portfolio/browser',
);
const source = path.join(browserDir, '404', 'index.html');
const destination = path.join(browserDir, '404.html');

try {
  await access(source);
} catch {
  console.error(`Expected prerendered 404 page at ${source}`);
  process.exit(1);
}

await copyFile(source, destination);
console.log(`Copied ${source} → ${destination}`);
