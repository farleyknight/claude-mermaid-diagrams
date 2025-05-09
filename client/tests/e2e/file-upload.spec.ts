import { test, expect } from '@playwright/test';

test('should upload a Java file and attempt to generate a diagram', async ({ page }, testInfo) => {
  await page.goto('/');

  // Upload a Java file
  const filePath = new URL('../fixtures/Example.java', import.meta.url).pathname;
  await page.setInputFiles('input[type="file"]', filePath);

  // Click "Generate Diagram" (only appears when a file is selected)
  await page.click('button.generate-btn');

  // Wait for diagram or error alert to appear
  // Adjust selectors as needed for your app
  const diagram = page.locator('.diagram-viewer');
  const errorAlert = page.locator('.error-alert');
  try {
    await expect(Promise.race([
      diagram.waitFor({ state: 'visible', timeout: 10000 }).then(() => 'diagram'),
      errorAlert.waitFor({ state: 'visible', timeout: 10000 }).then(() => 'error'),
    ])).resolves.toMatch(/diagram|error/);
  } catch (e) {
    await page.screenshot({ path: 'file-upload-failure.png', fullPage: true });
    throw e;
  }
  // Always take a screenshot at the end of the test
  const screenshot = await page.screenshot({ fullPage: true });
  await testInfo.attach('screenshot', { body: screenshot, contentType: 'image/png' });
  const html = await page.content();
  await testInfo.attach('html', { body: Buffer.from(html, 'utf-8'), contentType: 'text/html' });
});
