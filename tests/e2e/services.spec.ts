import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const PHASE3_ROUTES = [
  {
    path: '/services',
    heading: /Heating, Cooling & HVAC Services in Milwaukee, WI/i,
    activeNav: 'Services',
  },
  {
    path: '/residential',
    heading: /Residential Heating & Cooling Services/i,
    activeNav: 'Residential',
  },
  {
    path: '/commercial',
    heading: /Commercial HVAC Services in Milwaukee, WI/i,
    activeNav: 'Commercial',
  },
  {
    path: '/service-areas',
    heading: /Milwaukee & Nearby Service Areas/i,
    activeNav: 'Service Areas',
  },
];

const VIEWPORTS = [320, 390, 768, 1024, 1440, 1600];

test.describe('Phase 3 Service & Service Area Pages', () => {
  for (const route of PHASE3_ROUTES) {
    test(`${route.path} renders H1, active nav, breadcrumbs, images, and zero console errors`, async ({ page }) => {
      const consoleErrors: string[] = [];
      page.on('console', (msg) => {
        if (msg.type() === 'error') consoleErrors.push(msg.text());
      });

      await page.setViewportSize({ width: 1440, height: 900 });
      await page.goto(route.path);

      await expect(page.getByRole('heading', { level: 1, name: route.heading })).toBeVisible();
      await expect(page.getByRole('navigation', { name: 'Breadcrumb' })).toBeVisible();

      const activeLink = page
        .getByRole('navigation', { name: 'Primary navigation' })
        .locator('a[aria-current="page"]');
      await expect(activeLink).toHaveText(route.activeNav);

      const imgs = page.locator('img');
      const count = await imgs.count();
      for (let i = 0; i < count; i++) {
        const img = imgs.nth(i);
        await img.scrollIntoViewIfNeeded();
        await expect(img).toBeVisible();
        const loaded = await img.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0);
        expect(loaded).toBe(true);
      }

      expect(consoleErrors).toEqual([]);
    });

    test(`${route.path} passes WCAG 2.2 AA scan on desktop and mobile`, async ({ page }) => {
      await page.setViewportSize({ width: 1440, height: 900 });
      await page.goto(route.path);
      const deskAxe = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
        .analyze();
      expect(deskAxe.violations).toEqual([]);

      await page.setViewportSize({ width: 390, height: 844 });
      await page.goto(route.path);
      const mobAxe = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
        .analyze();
      expect(mobAxe.violations).toEqual([]);
    });

    for (const width of VIEWPORTS) {
      test(`${route.path} has zero horizontal overflow at ${width}px`, async ({ page }) => {
        await page.setViewportSize({ width, height: 844 });
        await page.goto(route.path);
        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth > window.innerWidth,
        );
        expect(overflow).toBe(false);
      });
    }
  }

  test('/service-areas renders all 20 Wisconsin communities without unapproved claims', async ({ page }) => {
    await page.goto('/service-areas');
    const items = page.locator('main ul li');
    expect(await items.count()).toBe(20);
    await expect(page.locator('main')).toContainText('Oak Creek, WI');
    await expect(page.locator('main')).toContainText('Mequon, WI');
    await expect(page.locator('main')).toContainText('3579 S Clement Ave, Milwaukee, WI 53207');
  });

  test('internal navigation links work across Homepage and Phase 3 pages', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/');
    await page.getByRole('navigation', { name: 'Primary navigation' }).getByRole('link', { name: 'Services' }).click();
    await expect(page).toHaveURL(/\/services\/?$/);
    await page.getByRole('navigation', { name: 'Primary navigation' }).getByRole('link', { name: 'Residential' }).click();
    await expect(page).toHaveURL(/\/residential\/?$/);
    await page.getByRole('navigation', { name: 'Primary navigation' }).getByRole('link', { name: 'Commercial' }).click();
    await expect(page).toHaveURL(/\/commercial\/?$/);
    await page.getByRole('navigation', { name: 'Primary navigation' }).getByRole('link', { name: 'Service Areas' }).click();
    await expect(page).toHaveURL(/\/service-areas\/?$/);
  });
});
