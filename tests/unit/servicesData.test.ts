import { describe, expect, it } from 'vitest';
import { HOMEPAGE_SERVICE_HIGHLIGHTS, SERVICE_CATEGORIES } from '../../src/data/services';

describe('Service catalog integrity', () => {
  it('covers all 5 required service categories from DATA.md', () => {
    expect(SERVICE_CATEGORIES.map((c) => c.id)).toEqual([
      'heating',
      'cooling',
      'general',
      'commercial',
      'additional',
    ]);
  });

  it('includes all required additional equipment offerings', () => {
    const additional = SERVICE_CATEGORIES.find((c) => c.id === 'additional');
    expect(additional?.offerings).toEqual([
      'Boilers',
      'Heat pumps',
      'Ductwork',
      'Ventilation',
      'Thermostats',
      'Indoor air quality',
    ]);
  });

  it('has 6 homepage service highlights linking to valid routes', () => {
    expect(HOMEPAGE_SERVICE_HIGHLIGHTS).toHaveLength(6);
    for (const item of HOMEPAGE_SERVICE_HIGHLIGHTS) {
      expect(item.href).toMatch(/^\/(services|commercial)/);
    }
  });
});
