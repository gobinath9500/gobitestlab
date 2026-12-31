export default Object.freeze({
  // Change these values only when you want a different local run.
  baseURL: 'https://gobiqatest.vercel.app/',
  browserName: 'chromium',
  headless: true,
  traceMode: 'retain-on-failure',
  screenshotOnFailure: true,
  defaultTimeout: 30_000,
  viewport: Object.freeze({
    width: 1280,
    height: 720,
  }),
});
