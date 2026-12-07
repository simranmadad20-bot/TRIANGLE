import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const PHASE4_ROUTES = [
  { path: '/about', heading: /About Triangle Heating & Cooling/i },
  { path: '/contact', heading: /Contact Triangle Heating & Cooling/i },
  { path: '/privacy', heading: /Privacy Notice/i },
];

const VIEWPORTS = [320, 390, 768, 1024, 1440, 1600];

test.describe('Phase 4 About, Contact, Privacy & Gmail Handoff', () => {
  for (const route of PHASE4_ROUTES) {
    test(`${route.path} renders H1, breadcrumbs, zero console errors, and passes WCAG 2.2 AA`, async ({ page }) => {
      const consoleErrors: string[] = [];
      page.on('console', (msg) => {
        if (msg.type() === 'error') consoleErrors.push(msg.text());
      });

      await page.setViewportSize({ width: 1440, height: 900 });
      await page.goto(route.path);

      await expect(page.getByRole('heading', { level: 1, name: route.heading })).toBeVisible();
      await expect(page.getByRole('navigation', { name: 'Breadcrumb' })).toBeVisible();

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

      expect(consoleErrors).toEqual([]);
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

  test('/contact shows unconfigured-email notice by default and handles validation & unconfigured submit honestly', async ({ page }) => {
    await page.goto('/contact?property=commercial');

    await expect(page.locator('#unconfigured-email-banner')).toBeVisible();
    await expect(page.locator('input[name="propertyType"][value="Commercial"]')).toBeChecked();

    // Submit empty form -> accessible error summary + field errors
    await page.getByRole('button', { name: /Prepare Estimate Email in Gmail/i }).click();
    await expect(page.locator('#form-error-summary')).toBeVisible();
    await expect(page.locator('#error-fullName')).toBeVisible();
    await expect(page.locator('#field-fullName')).toHaveAttribute('aria-invalid', 'true');

    // Fill valid required fields while leaving optional fields blank
    await page.fill('#field-fullName', 'Alex Morgan');
    await page.fill('#field-phone', '414-555-0142');
    await page.fill('#field-email', 'alex@example.com');
    await page.selectOption('#field-serviceType', 'Commercial HVAC Service');
    await page.fill('#field-message', 'Need diagnostic check for rooftop heating unit at retail store.');

    await page.getByRole('button', { name: /Prepare Estimate Email in Gmail/i }).click();

    await expect(page.locator('#form-error-summary')).toBeHidden();
    await expect(page.locator('#estimate-handoff-panel')).toBeVisible();
    await expect(page.locator('#handoff-heading')).toContainText('Owner Email Not Configured Yet');
    await expect(page.locator('#handoff-gmail-link')).toBeHidden();
  });

  test('/contact launches synchronous Gmail compose URL and shows popup-blocker/mailto fallback when email is configured', async ({ page }) => {
    await page.goto('/contact');

    // Simulate configured PUBLIC_CONTACT_EMAIL on the form dataset and capture window.open
    await page.evaluate(() => {
      const form = document.getElementById('estimate-request-form');
      if (form) {
        form.dataset.contactEmail = 'service@example.com';
        form.dataset.emailConfigured = 'true';
      }
      (window as unknown as { __openedUrls: string[]; __openReturn: unknown }).__openedUrls = [];
      (window as unknown as { __openReturn: unknown }).__openReturn = null; // Simulate popup blocked
      window.open = ((url?: string | URL) => {
        (window as unknown as { __openedUrls: string[] }).__openedUrls.push(String(url ?? ''));
        return (window as unknown as { __openReturn: Window | null }).__openReturn;
      }) as typeof window.open;
    });

    await page.fill('#field-fullName', 'Sam Taylor & Co');
    await page.fill('#field-phone', '(414) 555-0188');
    await page.fill('#field-email', 'sam@example.com');
    await page.selectOption('#field-serviceType', 'AC Repair / Cooling Diagnostics');
    await page.fill('#field-message', 'Outdoor AC unit is running warm? Check coil & thermostat.');

    await page.getByRole('button', { name: /Prepare Estimate Email in Gmail/i }).click();

    const openedUrls = await page.evaluate(
      () => (window as unknown as { __openedUrls: string[] }).__openedUrls,
    );
    expect(openedUrls).toHaveLength(1);
    expect(openedUrls[0]).toContain('https://mail.google.com/mail/?view=cm&fs=1&to=service%40example.com');
    expect(openedUrls[0]).toContain('Sam%20Taylor%20%26%20Co');
    expect(openedUrls[0]).toContain('warm%3F');

    await expect(page.locator('#estimate-handoff-panel')).toBeVisible();
    await expect(page.locator('#handoff-popup-note')).toBeVisible();
    await expect(page.locator('#handoff-gmail-link')).toHaveAttribute('href', openedUrls[0]);
    await expect(page.locator('#handoff-mailto-link')).toHaveAttribute(
      'href',
      /^mailto:service%40example\.com\?subject=/,
    );
  });
});
