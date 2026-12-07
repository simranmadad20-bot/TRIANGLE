import { BUSINESS_INFO } from '../config/business';

export interface HvacSchemaInput {
  name?: string;
  telephone?: string;
  siteUrl?: string;
  contactEmail?: string;
  businessHours?: string;
}

/**
 * Builds Schema.org HVACBusiness JSON-LD strictly from verified facts.
 * Unverified fields (email, hours, url, ratings, geo, sameAs) are omitted
 * unless explicitly confirmed and configured.
 */
export function buildHvacBusinessSchema(overrides?: HvacSchemaInput): Record<string, unknown> {
  const siteUrl = overrides?.siteUrl ?? BUSINESS_INFO.siteUrl;
  const contactEmail = overrides?.contactEmail ?? BUSINESS_INFO.contactEmail;
  const businessHours = overrides?.businessHours ?? BUSINESS_INFO.businessHours;

  const schema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'HVACBusiness',
    name: overrides?.name ?? BUSINESS_INFO.name,
    telephone: overrides?.telephone ?? BUSINESS_INFO.phoneSchema,
    address: {
      '@type': 'PostalAddress',
      streetAddress: BUSINESS_INFO.address.street,
      addressLocality: BUSINESS_INFO.address.city,
      addressRegion: BUSINESS_INFO.address.state,
      postalCode: BUSINESS_INFO.address.postalCode,
      addressCountry: BUSINESS_INFO.address.country,
    },
    areaServed: BUSINESS_INFO.serviceAreas.map((area) => ({
      '@type': 'City',
      name: `${area.name}, ${area.state}`,
    })),
  };

  if (siteUrl) {
    schema.url = siteUrl;
    schema['@id'] = `${siteUrl}/#hvacbusiness`;
  }

  if (contactEmail) {
    schema.email = contactEmail;
  }

  if (businessHours) {
    schema.openingHours = businessHours;
  }

  return schema;
}
