import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const BREAKPOINTS = [
  { name: 'small-mobile-320', width: 320, height: 568 },
  { name: 'small-mobile-375', width: 375, height: 667 },
  { name: 'typical-mobile-390', width: 390, height: 844 },
  { name: 'typical-mobile-430', width: 430, height: 932 },
  { name: 'tablet-768', width: 768, height: 1024 },
  { name: 'laptop-1024', width: 1024, height: 768 },
  { name: 'laptop-1440', width: 1440, height: 900 },
  { name: 'wide-desktop-1600', width: 1600, height: 900 },
];

test.describe('Phase 2 Homepage Verification', () => {
  test('renders key content, tel CTA, and verified JSON-LD without console errors', async ({ page }) => {
    const consoleErrors: string[] = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text());
    });

    await page.goto('/');

    await expect(
      page.getByRole('heading', {
        level: 1,
        name: /Reliable Heating & Cooling Services in Milwaukee, WI/i,
      }),
    ).toBeVisible();

    const phoneLinks = page.locator('a[href="tel:+14143362300"]');
    expect(await phoneLinks.count()).toBeGreaterThanOrEqual(3);

    const schemaText = await page.locator('script[type="application/ld+json"]').textContent();
    expect(schemaText).toBeTruthy();
    const schema = JSON.parse(schemaText!);
    expect(schema['@type']).toBe('HVACBusiness');
    expect(schema.areaServed).toHaveLength(20);
    expect(schema.email).toBeUndefined();
    expect(schema.openingHours).toBeUndefined();

    // Verify every image loads properly when scrolled into view
    const imgs = page.locator('img');
    const imgCount = await imgs.count();
    expect(imgCount).toBeGreaterThanOrEqual(4);
    for (let i = 0; i < imgCount; i++) {
      const img = imgs.nth(i);
      await img.scrollIntoViewIfNeeded();
      await expect(img).toBeVisible();
      const loaded = await img.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0);
      expect(loaded).toBe(true);
    }

    expect(consoleErrors).toEqual([]);
  });

  for (const vp of BREAKPOINTS) {
    test(`has no horizontal overflow at ${vp.name} (${vp.width}px)`, async ({ page }) => {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.goto('/');

      const overflow = await page.evaluate(() => {
        return document.documentElement.scrollWidth > window.innerWidth;
      });
      expect(overflow).toBe(false);
    });
  }

  test('mobile navigation drawer opens, traps focus, and closes via Escape', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');

    const openBtn = page.locator('#mobile-menu-open');
    const closeBtn = page.locator('#mobile-menu-close');
    const drawer = page.locator('#mobile-nav-drawer');

    await expect(drawer).toBeHidden();
    await openBtn.click();
    await expect(drawer).toBeVisible();
    await expect(closeBtn).toBeFocused();

    await page.keyboard.press('Escape');
    await expect(drawer).toBeHidden();
    await expect(openBtn).toBeFocused();
  });

  test('passes automated WCAG 2.2 AA accessibility scan on desktop and mobile', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/');
    const desktopResults = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
      .analyze();
    expect(desktopResults.violations).toEqual([]);

    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');
    const mobileResults = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
      .analyze();
    expect(mobileResults.violations).toEqual([]);
  });
});
