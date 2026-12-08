import { After, Before, Status, setDefaultTimeout } from '@cucumber/cucumber';
import { randomUUID } from 'node:crypto';
import { chromium, firefox, webkit, request } from 'playwright';
import { mkdir } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { config } from './config.js';
import { FormValidationMethods } from '../pages/form-validation.methods.js';
import { AuthenticationMethods } from '../pages/authentication.methods.js';
import { ApiTestingMethods } from '../pages/api-testing-pending.methods.js';

const browserTypes = { chromium, firefox, webkit };
const automationRoot = fileURLToPath(new URL('../', import.meta.url));

setDefaultTimeout(30_000);

Before(
  /** @this {import('./world.js').AutomationWorld} */
  async function () {
    this.browser = await browserTypes[config.browserName].launch({
      headless: Boolean(process.env.CI),
    });
    this.context = await this.browser.newContext();
    await this.context.tracing.start({ screenshots: true, snapshots: true, sources: true });
    this.page = await this.context.newPage();
    this.apiRequest = await request.newContext({ baseURL: config.baseURL });
    this.formPage = new FormValidationMethods(this.page, config.baseURL);
    this.authenticationPage = new AuthenticationMethods(this.page, config.baseURL);
    this.apiTesting = new ApiTestingMethods();
  },
);

After(async function ({ pickle, result }) {
  const failed = result?.status === Status.FAILED;
  const slug = pickle.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const suffix = `${Date.now()}-${randomUUID()}-${slug}`;

  try {
    if (failed && this.page) {
      const screenshotDirectory = join(automationRoot, 'screenshots');
      await mkdir(screenshotDirectory, { recursive: true });
      const screenshotPath = join(screenshotDirectory, `${suffix}.png`);
      const screenshot = await this.page.screenshot({ path: screenshotPath, fullPage: true });
      await this.attach(screenshot, 'image/png');
    }

    if (this.context) {
      if (failed) {
        const traceDirectory = join(automationRoot, 'traces');
        await mkdir(traceDirectory, { recursive: true });
        await this.context.tracing.stop({ path: join(traceDirectory, `${suffix}.zip`) });
      } else {
        await this.context.tracing.stop();
      }
    }
  } finally {
    await this.apiRequest?.dispose();
    await this.context?.close();
    await this.browser?.close();
  }
});
