import 'dotenv/config';

const supportedBrowsers = new Set(['chromium', 'firefox', 'webkit']);
const browserName = process.env.BROWSER || 'chromium';

if (!supportedBrowsers.has(browserName)) {
  throw new Error(
    `Unsupported BROWSER "${browserName}". Choose chromium, firefox, or webkit.`,
  );
}

export const config = Object.freeze({
  baseURL: process.env.BASE_URL || 'https://gobiqatest.vercel.app/',
  browserName,
});
