/**
 * Renders scripts/og/og-image.html to public/og-image.png (1200×630) with headless Chrome.
 *   node scripts/og/render.mjs
 * Set CHROME to the browser binary if it is not Google Chrome in /Applications.
 */
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const chrome = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const source = new URL('./og-image.html', import.meta.url).href;
const target = fileURLToPath(new URL('../../public/og-image.png', import.meta.url));
execFileSync(chrome, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=1', '--window-size=1200,630', `--screenshot=${target}`, source], { stdio: 'inherit' });
console.log(`Wrote ${target}`);
