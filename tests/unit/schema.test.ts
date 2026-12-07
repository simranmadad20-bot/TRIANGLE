import { describe, expect, it } from 'vitest';
import { buildHvacBusinessSchema } from '../../src/utils/schema';

describe('buildHvacBusinessSchema', () => {
  it('includes url, email, and openingHours only when configured', () => {
    const configured = buildHvacBusinessSchema({
      siteUrl: 'https://www.example.com',
      contactEmail: 'info@example.com',
      businessHours: 'Mo-Sa 08:00-18:00',
    });

    expect(configured['@context']).toBe('https://schema.org');
    expect(configured['@type']).toBe('HVACBusiness');
    expect(configured.url).toBe('https://www.example.com');
    expect(configured['@id']).toBe('https://www.example.com/#hvacbusiness');
    expect(configured.email).toBe('info@example.com');
    expect(configured.openingHours).toBe('Mo-Sa 08:00-18:00');
    expect(configured.address).toEqual({
      '@type': 'PostalAddress',
      streetAddress: '3579 S Clement Ave',
      addressLocality: 'Milwaukee',
      addressRegion: 'WI',
      postalCode: '53207',
      addressCountry: 'US',
    });
  });

  it('omits unconfirmed optional properties when empty', () => {
    const minimal = buildHvacBusinessSchema({
      siteUrl: '',
      contactEmail: '',
      businessHours: '',
    });

    expect(minimal).not.toHaveProperty('url');
    expect(minimal).not.toHaveProperty('@id');
    expect(minimal).not.toHaveProperty('email');
    expect(minimal).not.toHaveProperty('openingHours');
    expect(minimal).not.toHaveProperty('aggregateRating');
    expect(minimal).not.toHaveProperty('geo');
    expect(minimal).not.toHaveProperty('sameAs');
  });
});
