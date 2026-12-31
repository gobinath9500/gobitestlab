import { chromium, firefox, webkit } from 'playwright';

const supportedBrowsers = { chromium, firefox, webkit };
const browserName = process.env.BROWSER || 'chromium';
const browserType = supportedBrowsers[browserName];

if (!browserType) {
  throw new Error(`Unsupported BROWSER "${browserName}". Choose chromium, firefox, or webkit.`);
}

const browser = await browserType.launch({ headless: true });
await browser.close();
console.log(`Verified ${browserName} Playwright browser`);
