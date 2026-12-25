// Outillage commun. Playwright est emprunté à ../frontend le temps de la migration.
import { createRequire } from 'node:module';

const { chromium } = createRequire(new URL('../../../frontend/package.json', import.meta.url))('@playwright/test');

export async function harness() {
  const BASE = process.env.BASE_URL || 'http://localhost:4300';
  const browser = await chromium.launch({ channel: process.env.BROWSER_CHANNEL || (process.platform === 'win32' ? 'msedge' : undefined) });
  const context = await browser.newContext({ baseURL: BASE, viewport: { width: 1280, height: 800 } });
  const page = await context.newPage();
  page.setDefaultTimeout(15_000);
  const crashes = [];
  page.on('pageerror', (error) => crashes.push(error.message));
  let failures = 0;
  return {
    BASE, browser, context, page, crashes,
    async step(name, run) {
      try {
        await run();
        console.log(`OK     ${name}`);
      } catch (error) {
        failures += 1;
        console.log(`ÉCHEC  ${name}\n       ${error.message.split('\n').slice(0, 3).join('\n       ')}`);
      }
    },
    async finish() {
      await browser.close();
      console.log(failures ? `\n${failures} échec(s)` : '\nTout est vert');
      process.exit(failures ? 1 : 0);
    },
  };
}
