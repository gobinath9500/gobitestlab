import { readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const automationRoot = fileURLToPath(new URL('../', import.meta.url));
const jsonPath = join(automationRoot, 'reports', 'cucumber-report.json');
const htmlPath = join(automationRoot, 'reports', 'cucumber-report.html');

function escapeHtml(value = '') {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function featureScenarios(feature) {
  return feature.elements || feature.children || [];
}

function scenarioStatus(scenario) {
  const statuses = (scenario.steps || [])
    .map((step) => step.result?.status || step.result?.status?.toLowerCase())
    .filter(Boolean);
  if (statuses.includes('failed')) return 'failed';
  if (statuses.includes('pending') || statuses.includes('undefined')) return 'pending';
  if (statuses.includes('skipped')) return 'skipped';
  return 'passed';
}

const source = await readFile(jsonPath, 'utf8').catch((error) => {
  if (error.code === 'ENOENT') {
    throw new Error('No JSON report found. Run npm test before generating the HTML report.');
  }
  throw error;
});
const features = JSON.parse(source);
const scenarios = features.flatMap((feature) =>
  featureScenarios(feature)
    .filter((scenario) => scenario.type !== 'background')
    .map((scenario) => ({ feature, scenario, status: scenarioStatus(scenario) })),
);
const counts = scenarios.reduce(
  (total, entry) => {
    total[entry.status] = (total[entry.status] || 0) + 1;
    return total;
  },
  {},
);
const rows = scenarios.map(({ feature, scenario, status }) => {
  const steps = (scenario.steps || []).map((step) => {
    const error = step.result?.error_message;
    return `<li class="${escapeHtml(step.result?.status || '')}">${escapeHtml(step.keyword || '')}${escapeHtml(step.name)}${error ? `<pre>${escapeHtml(error)}</pre>` : ''}</li>`;
  }).join('');
  return `<section class="scenario ${escapeHtml(status)}"><h2>${escapeHtml(feature.name)} — ${escapeHtml(scenario.name)}</h2><p>Status: <strong>${escapeHtml(status)}</strong></p><ol>${steps}</ol></section>`;
}).join('\n');

const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>GobiTestLab Cucumber Report</title>
  <style>
    body{font:16px/1.5 system-ui,sans-serif;max-width:1000px;margin:2rem auto;padding:0 1rem;color:#172033}
    .summary{display:flex;gap:1rem;flex-wrap:wrap}.scenario{border:1px solid #ccd3df;border-left:5px solid #718096;border-radius:6px;margin:1rem 0;padding:.5rem 1rem}
    .passed{border-left-color:#16803c}.failed{border-left-color:#c53030}.pending,.skipped{border-left-color:#b7791f}
    li.failed{color:#9b1c1c}pre{white-space:pre-wrap;overflow-wrap:anywhere;background:#fff0f0;padding:.75rem}
  </style>
</head>
<body>
  <h1>GobiTestLab Cucumber Report</h1>
  <p class="summary">${Object.entries(counts).map(([status, count]) => `<span><strong>${count}</strong> ${escapeHtml(status)}</span>`).join('')}</p>
  ${rows || '<p>No scenarios were executed.</p>'}
</body>
</html>`;

await writeFile(htmlPath, html, 'utf8');
console.log(`HTML report written to ${htmlPath}`);
