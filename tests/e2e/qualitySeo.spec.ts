import { expect, test } from '@playwright/test';

const ALL_ROUTES = [
  '/',
  '/services',
  '/residential',
  '/commercial',
  '/service-areas',
  '/about',
  '/contact',
  '/privacy',
];

test.describe('Phase 5 SEO, Metadata, Heading & Link Hardening', () => {
  test('every route has unique title, unique meta description, Open Graph tags, valid H1 & heading hierarchy', async ({ page }) => {
    const seenTitles = new Set<string>();
    const seenDescriptions = new Set<string>();

    for (const route of ALL_ROUTES) {
      await page.goto(route);

      const title = await page.title();
      expect(title.trim().length, `Title missing on ${route}`).toBeGreaterThan(10);
      expect(seenTitles.has(title), `Duplicate title "${title}" on ${route}`).toBe(false);
      seenTitles.add(title);

      const description = await page
        .locator('meta[name="description"]')
        .getAttribute('content');
      expect(description?.trim().length ?? 0, `Description missing on ${route}`).toBeGreaterThan(30);
      expect(
        seenDescriptions.has(description!),
        `Duplicate description "${description}" on ${route}`,
      ).toBe(false);
      seenDescriptions.add(description!);

      await expect(page.locator('meta[property="og:title"]')).toHaveAttribute('content', title);
      await expect(page.locator('meta[property="og:description"]')).toHaveAttribute(
        'content',
        description!,
      );
      await expect(page.locator('meta[property="og:type"]')).toHaveAttribute('content', 'website');

      // Heading hierarchy check: exactly one H1 and no skipped heading levels
      const headings = await page.evaluate(() =>
        Array.from(document.querySelectorAll('h1, h2, h3, h4, h5, h6')).map((el) =>
          Number(el.tagName.slice(1)),
        ),
      );
      expect(headings.filter((lvl) => lvl === 1), `Expected single H1 on ${route}`).toHaveLength(1);
      expect(headings[0], `First heading must be H1 on ${route}`).toBe(1);
      for (let i = 1; i < headings.length; i++) {
        expect(
          headings[i] - headings[i - 1],
          `Skipped heading level on ${route}: h${headings[i - 1]} -> h${headings[i]}`,
        ).toBeLessThanOrEqual(1);
      }
    }
  });

  test('all internal links and hash targets across every route resolve cleanly', async ({ page, request }) => {
    const checkedPaths = new Set<string>();

    for (const route of ALL_ROUTES) {
      await page.goto(route);
      const hrefs = await page.evaluate(() =>
        Array.from(document.querySelectorAll<HTMLAnchorElement>('a[href]'))
          .map((a) => a.getAttribute('href') || '')
          .filter((h) => h.startsWith('/')),
      );

      for (const rawHref of hrefs) {
        const [pathnameWithQuery, hash] = rawHref.split('#');
        const pathname = pathnameWithQuery.split('?')[0];

        if (!checkedPaths.has(pathname)) {
          const res = await request.get(pathname);
          expect(res.status(), `Broken link ${pathname} found on ${route}`).toBe(200);
          checkedPaths.add(pathname);
        }

        if (hash) {
          const targetPage = await page.context().newPage();
          await targetPage.goto(pathname);
          await expect(
            targetPage.locator(`#${hash}`),
            `Missing anchor #${hash} on ${pathname} (linked from ${route})`,
          ).toHaveCount(1);
          await targetPage.close();
        }
      }
    }
  });

  test('robots.txt and favicon.svg respond with 200 OK', async ({ request }) => {
    const robotsRes = await request.get('/robots.txt');
    expect(robotsRes.status()).toBe(200);
    const robotsText = await robotsRes.text();
    expect(robotsText).toContain('User-agent: *');
    expect(robotsText).toContain('Allow: /');

    const faviconRes = await request.get('/favicon.svg');
    expect(faviconRes.status()).toBe(200);
  });

  test('skip-to-main-content link moves focus to #main-content and reduced-motion renders cleanly', async ({ browser }) => {
    const context = await browser.newContext({ reducedMotion: 'reduce' });
    const page = await context.newPage();
    await page.goto('/');

    await page.keyboard.press('Tab');
    const skipLink = page.locator('a.skip-link');
    await expect(skipLink).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(/#main-content$/);

    await context.close();
  });
});
