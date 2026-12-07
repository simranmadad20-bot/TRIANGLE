import { describe, expect, it } from 'vitest';
import { BUSINESS_INFO } from '../../src/config/business';
import { SERVICE_AREAS } from '../../src/data/serviceAreas';
import { buildHvacBusinessSchema } from '../../src/utils/schema';

describe('Business config and schema integrity', () => {
  it('exposes exact verified contact details from DATA.md', () => {
    expect(BUSINESS_INFO.name).toBe('Triangle Heating & Cooling');
    expect(BUSINESS_INFO.phoneDisplay).toBe('414-336-2300');
    expect(BUSINESS_INFO.phoneHref).toBe('tel:+14143362300');
    expect(BUSINESS_INFO.address.street).toBe('3579 S Clement Ave');
    expect(BUSINESS_INFO.address.city).toBe('Milwaukee');
    expect(BUSINESS_INFO.address.state).toBe('WI');
    expect(BUSINESS_INFO.address.postalCode).toBe('53207');
  });

  it('contains the exact 20 communities listed in DATA.md', () => {
    expect(SERVICE_AREAS).toHaveLength(20);
    expect(SERVICE_AREAS.map((a) => a.name)).toEqual([
      'Milwaukee',
      'Oak Creek',
      'South Milwaukee',
      'Cudahy',
      'St. Francis',
      'Franklin',
      'Greenfield',
      'Greendale',
      'West Allis',
      'Wauwatosa',
      'Brookfield',
      'New Berlin',
      'Hales Corners',
      'Glendale',
      'Shorewood',
      'Whitefish Bay',
      'Menomonee Falls',
      'Waukesha',
      'Muskego',
      'Mequon',
    ]);
  });

  it('builds HVACBusiness JSON-LD with verified fields only and omits unconfirmed data', () => {
    const schema = buildHvacBusinessSchema({
      siteUrl: '',
      contactEmail: '',
      businessHours: '',
    });

    expect(schema['@type']).toBe('HVACBusiness');
    expect(schema.name).toBe('Triangle Heating & Cooling');
    expect(schema.telephone).toBe('+1-414-336-2300');
    expect(schema).not.toHaveProperty('email');
    expect(schema).not.toHaveProperty('openingHours');
    expect(schema).not.toHaveProperty('url');
    expect(schema).not.toHaveProperty('aggregateRating');
    expect(schema).not.toHaveProperty('geo');
    expect(schema).not.toHaveProperty('sameAs');
  });
});
