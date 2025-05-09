import { test, expect } from '@playwright/test';

test.describe('Home Page', () => {
  test('should load and display main UI', async ({ page }, testInfo) => {
    await page.goto('/');
    // Try to find the heading, and print page HTML if not found
    const heading = page.getByRole('heading', { name: /Claude-Powered Mermaid Diagram Generator/i });
    try {
      await expect(heading).toBeVisible({ timeout: 5000 });
    } catch (e) {
      // Print page HTML for debugging
      const content = await page.content();
      console.log('PAGE HTML:', content);
      await page.screenshot({ path: 'home-page-failure.png', fullPage: true });
      throw e;
    }
    // Check for the instructions paragraph
    await expect(page.getByText(/Select your Java files and generate a Mermaid diagram/i)).toBeVisible();
    // Check for the file upload area (by label or placeholder)
    const fileInputs = await page.locator('input[type="file"]');
    await expect(fileInputs).toHaveCount(1);
    // Always take a screenshot at the end of the test
    const screenshot = await page.screenshot({ fullPage: true });
    await testInfo.attach('screenshot', { body: screenshot, contentType: 'image/png' });
    const html = await page.content();
    await testInfo.attach('html', { body: Buffer.from(html, 'utf-8'), contentType: 'text/html' });
  });
});
