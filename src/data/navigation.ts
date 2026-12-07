export interface NavItem {
  label: string;
  href: string;
}

export const PRIMARY_NAV_ITEMS: readonly NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/services' },
  { label: 'Residential', href: '/residential' },
  { label: 'Commercial', href: '/commercial' },
  { label: 'Service Areas', href: '/service-areas' },
  { label: 'About', href: '/about' },
] as const;

export const FOOTER_SERVICE_LINKS: readonly NavItem[] = [
  { label: 'All HVAC Services', href: '/services' },
  { label: 'Residential HVAC', href: '/residential' },
  { label: 'Commercial HVAC', href: '/commercial' },
] as const;

export const FOOTER_COMPANY_LINKS: readonly NavItem[] = [
  { label: 'About Triangle', href: '/about' },
  { label: 'Service Areas', href: '/service-areas' },
  { label: 'Contact & Estimates', href: '/contact' },
  { label: 'Privacy Notice', href: '/privacy' },
] as const;
