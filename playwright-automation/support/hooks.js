import { After, Before, Status, setDefaultTimeout } from '@cucumber/cucumber';
import { randomUUID } from 'node:crypto';
import { mkdir } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium, firefox, webkit, request } from 'playwright';
import config from '../playwright.config.js';
import { FormValidationMethods } from '../methods/form-validation.methods.js';
import { AuthenticationMethods } from '../methods/authentication.methods.js';
import { PopupModalMethods } from '../methods/popup-modal.methods.js';
import { ApiTestingMethods } from '../methods/api-testing-pending.methods.js';

const browserTypes = { chromium, firefox, webkit };
const automationRoot = fileURLToPath(new URL('../', import.meta.url));
setDefaultTimeout(config.defaultTimeout);

Before(async function () {
  this.browser = await browserTypes[config.browserName].launch({
    headless: config.headless,
  });
  this.context = await this.browser.newContext({ viewport: config.viewport });
  if (config.traceMode !== 'off') {
    await this.context.tracing.start({ screenshots: true, snapshots: true, sources: true });
  }
  this.page = await this.context.newPage();
  this.apiRequest = await request.newContext({ baseURL: config.baseURL });
  this.formPage = new FormValidationMethods(this.page, config.baseURL);
  this.authenticationPage = new AuthenticationMethods(this.page, config.baseURL);
  this.popupModalPage = new PopupModalMethods(this.page, config.baseURL);
  this.apiTesting = new ApiTestingMethods();
});

After(async function ({ pickle, result }) {
  const failed = result?.status === Status.FAILED;
  const slug = pickle.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const suffix = `${Date.now()}-${randomUUID()}-${slug}`;

  try {
    if (failed && this.page && config.screenshotOnFailure) {
      const directory = join(automationRoot, 'screenshots');
      await mkdir(directory, { recursive: true });
      await this.page.screenshot({
        path: join(directory, `${suffix}.png`),
        fullPage: true,
      });
    }

    if (this.context && config.traceMode !== 'off') {
      if (failed && config.traceMode !== 'off') {
        const directory = join(automationRoot, 'traces');
        await mkdir(directory, { recursive: true });
        await this.context.tracing.stop({ path: join(directory, `${suffix}.zip`) });
      } else if (config.traceMode === 'always') {
        const directory = join(automationRoot, 'traces');
        await mkdir(directory, { recursive: true });
        await this.context.tracing.stop({ path: join(directory, `${suffix}.zip`) });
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
