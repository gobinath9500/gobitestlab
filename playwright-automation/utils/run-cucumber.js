import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, rmSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const automationRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const cucumberCli = join(
  automationRoot,
  'node_modules',
  '@cucumber',
  'cucumber',
  'bin',
  'cucumber.js',
);
const args = process.argv.slice(2);
let featurePath = 'features';

if (args[0] === '--feature') {
  args.shift();
  featurePath = args.shift();
  if (!featurePath) {
    throw new Error('Provide a feature file, for example features/form-validation.feature.');
  }
}

const explicitlyRunningApi = args.some((argument) => argument.includes('@api'))
  || featurePath.includes('api-testing-pending');
if (!explicitlyRunningApi) args.push('--tags', 'not @pending');

mkdirSync(join(automationRoot, 'reports'), { recursive: true });
const jsonReport = join(automationRoot, 'reports', 'cucumber-report.json');
const htmlReport = join(automationRoot, 'reports', 'cucumber-report.html');
for (const reportPath of [jsonReport, htmlReport]) {
  if (existsSync(reportPath)) rmSync(reportPath);
}

const cucumberArgs = [
  featurePath,
  '--import',
  'support/**/*.js',
  '--import',
  'step-definitions/**/*.js',
  '--format',
  'progress',
  '--format',
  'json:reports/cucumber-report.json',
  ...args,
];
const result = spawnSync(process.execPath, [cucumberCli, ...cucumberArgs], {
  cwd: automationRoot,
  env: process.env,
  stdio: 'inherit',
});

if (existsSync(jsonReport)) {
  const reportResult = spawnSync(process.execPath, [join(automationRoot, 'utils', 'generate-report.js')], {
    cwd: automationRoot,
    env: process.env,
    stdio: 'inherit',
  });
  if (reportResult.status !== 0) process.exitCode = reportResult.status ?? 1;
}

if (result.error) throw result.error;
if (result.status !== 0) process.exitCode = result.status ?? 1;
