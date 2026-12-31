import { readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const automationRoot = fileURLToPath(new URL('../', import.meta.url));
const jsonPath = join(automationRoot, 'reports', 'cucumber-report.json');
const htmlPath = join(automationRoot, 'reports', 'cucumber-report.html');
const features = JSON.parse(await readFile(jsonPath, 'utf8'));

const rows = features.map((feature) => {
  const scenarios = (feature.elements || feature.children || [])
    .filter((scenario) => scenario.type !== 'background')
    .map((scenario) => {
      const statuses = (scenario.steps || []).map((step) => step.result?.status || '');
      const status = statuses.includes('failed') ? 'failed'
        : statuses.includes('pending') || statuses.includes('undefined') ? 'pending'
          : statuses.includes('skipped') ? 'skipped'
            : 'passed';
      const steps = (scenario.steps || []).map((step) =>
        `<li class="${step.result?.status || ''}">${step.keyword || ''}${step.name}</li>`
      ).join('');
      return `<section class="scenario ${status}"><h2>${feature.name} - ${scenario.name}</h2><ol>${steps}</ol></section>`;
    }).join('');
  return scenarios;
}).join('');

await writeFile(
  htmlPath,
  `<!doctype html><html><head><meta charset="utf-8"><title>GobiTestLab Playwright Cucumber Report</title>
  <style>body{font:16px/1.5 system-ui,sans-serif;max-width:1000px;margin:2rem auto}
  .scenario{border:1px solid #ccd;border-left:5px solid #718096;padding:.5rem 1rem;margin:1rem 0}
  .passed{border-left-color:#16803c}.failed{border-left-color:#c53030}.pending,.skipped{border-left-color:#b7791f}</style>
  </head><body><h1>GobiTestLab Playwright Cucumber Report</h1>${rows}</body></html>`,
  'utf8',
);
