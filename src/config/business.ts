import { SERVICE_AREAS } from '../data/serviceAreas';

const rawSiteUrl = (import.meta.env.PUBLIC_SITE_URL ?? '').trim().replace(/\/+$/, '');
const rawContactEmail = (import.meta.env.PUBLIC_CONTACT_EMAIL ?? '').trim();
const rawBusinessHours = (import.meta.env.PUBLIC_BUSINESS_HOURS ?? '').trim();
const rawEstimateCtaLabel = (import.meta.env.PUBLIC_ESTIMATE_CTA_LABEL ?? '').trim();

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const contactEmailConfigured = EMAIL_PATTERN.test(rawContactEmail);

export const BUSINESS_INFO = {
  name: 'Triangle Heating & Cooling',
  tagline: 'Residential Installation & Repair',
  category: 'Residential & Commercial HVAC Services',
  phoneDisplay: '414-336-2300',
  phoneHref: 'tel:+14143362300',
  phoneSchema: '+1-414-336-2300',
  address: {
    street: '3579 S Clement Ave',
    city: 'Milwaukee',
    state: 'WI',
    postalCode: '53207',
    country: 'US',
    formatted: '3579 S Clement Ave, Milwaukee, WI 53207',
  },
  siteUrl: rawSiteUrl || undefined,
  siteUrlConfigured: Boolean(rawSiteUrl),
  contactEmail: contactEmailConfigured ? rawContactEmail : '',
  contactEmailConfigured,
  businessHours: rawBusinessHours || undefined,
  businessHoursConfigured: Boolean(rawBusinessHours),
  estimateCtaLabel: rawEstimateCtaLabel || 'Request an Estimate',
  serviceAreas: SERVICE_AREAS,
} as const;

export type BusinessInfo = typeof BUSINESS_INFO;
