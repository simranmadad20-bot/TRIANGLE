export type ServiceIconName =
  | 'flame'
  | 'snowflake'
  | 'wrench'
  | 'shield-check'
  | 'building'
  | 'sliders';

export type IconName =
  | ServiceIconName
  | 'phone'
  | 'map-pin'
  | 'clock'
  | 'menu'
  | 'close'
  | 'arrow-right'
  | 'home'
  | 'check-circle'
  | 'chevron-right';

export interface ServiceHighlight {
  id: string;
  title: string;
  summary: string;
  href: string;
  icon: ServiceIconName;
  items: readonly string[];
}

export interface ServiceCategory {
  id: string;
  title: string;
  audience: 'residential' | 'commercial' | 'both';
  summary: string;
  offerings: readonly string[];
}

/**
 * Homepage 6 service highlights aligned with DATA.md §8.
 */
export const HOMEPAGE_SERVICE_HIGHLIGHTS: readonly ServiceHighlight[] = [
  {
    id: 'heating-furnace',
    title: 'Heating (Furnace)',
    summary:
      'Dependable furnace installation, repair, replacement, and diagnostics to keep Wisconsin homes warm through winter.',
    href: '/services#heating',
    icon: 'flame',
    items: ['Furnace installation & replacement', 'Furnace repair & troubleshooting', 'Heating system maintenance'],
  },
  {
    id: 'air-conditioning',
    title: 'Air Conditioning (AC)',
    summary:
      'Central air conditioning installation, repair, and seasonal tune-ups built for warm Milwaukee summers.',
    href: '/services#cooling',
    icon: 'snowflake',
    items: ['AC installation & replacement', 'Central AC repair', 'AC maintenance & tune-ups'],
  },
  {
    id: 'installation-replacement',
    title: 'Installation & Replacement',
    summary:
      'Complete HVAC system installation and replacement tailored for residential comfort and commercial spaces.',
    href: '/services#general',
    icon: 'sliders',
    items: ['HVAC system installation', 'Equipment replacement & upgrades', 'Thermostats & ductwork'],
  },
  {
    id: 'repair-troubleshooting',
    title: 'Repair & Troubleshooting',
    summary:
      'Systematic diagnostics and troubleshooting to identify equipment issues and restore reliable indoor comfort.',
    href: '/services#general',
    icon: 'wrench',
    items: ['System diagnostics', 'Heating & cooling repairs', 'Airflow & thermostat checks'],
  },
  {
    id: 'preventive-maintenance',
    title: 'Preventive Maintenance',
    summary:
      'Routine seasonal maintenance and tune-ups designed to support reliable performance and system efficiency.',
    href: '/services#general',
    icon: 'shield-check',
    items: ['Seasonal heating tune-ups', 'Seasonal AC tune-ups', 'Filter, coil & ventilation checks'],
  },
  {
    id: 'commercial-hvac',
    title: 'Commercial HVAC Services',
    summary:
      'Practical heating, cooling, maintenance, and upgrade solutions for offices, retail, and commercial buildings.',
    href: '/commercial',
    icon: 'building',
    items: ['Commercial heating & AC install', 'Commercial repair & diagnostics', 'System upgrades & maintenance'],
  },
] as const;

/**
 * Full service catalog strictly grounded in DATA.md §4.
 */
export const SERVICE_CATEGORIES: readonly ServiceCategory[] = [
  {
    id: 'heating',
    title: 'Heating & Furnace Services',
    audience: 'both',
    summary:
      'Full-scope furnace installation, repair, replacement, diagnostics, and seasonal heating maintenance for Milwaukee homes and businesses.',
    offerings: [
      'Furnace installation',
      'Furnace repair',
      'Furnace replacement',
      'Heating system maintenance',
      'Heating diagnostics and troubleshooting',
    ],
  },
  {
    id: 'cooling',
    title: 'Air Conditioning Services',
    audience: 'both',
    summary:
      'Central air conditioning installation, repair, replacement, and preventive tune-ups for dependable warm-weather comfort.',
    offerings: [
      'Air conditioning (AC) installation',
      'AC repair',
      'AC replacement',
      'Central air conditioning installation and repair',
      'AC maintenance and tune-ups',
    ],
  },
  {
    id: 'general',
    title: 'General HVAC Solutions',
    audience: 'both',
    summary:
      'Complete heating and cooling installation, preventive maintenance, and system troubleshooting throughout the year.',
    offerings: [
      'HVAC system installation and replacement',
      'Preventive maintenance and tune-ups',
      'System diagnostics and troubleshooting',
      'HVAC repair and maintenance',
    ],
  },
  {
    id: 'commercial',
    title: 'Commercial HVAC Services',
    audience: 'commercial',
    summary:
      'Heating and cooling installation, repair, upgrades, and ongoing maintenance for offices, retail stores, and commercial buildings.',
    offerings: [
      'Commercial heating system installation',
      'Commercial air conditioning installation',
      'Commercial HVAC repair and troubleshooting',
      'System replacement and upgrades',
      'Commercial HVAC maintenance',
      'HVAC solutions for offices, retail, and other commercial buildings',
    ],
  },
  {
    id: 'additional',
    title: 'Additional Equipment & Indoor Comfort',
    audience: 'both',
    summary:
      'Supporting heating, cooling, airflow, and indoor air quality equipment services to complete your building’s HVAC system.',
    offerings: [
      'Boilers',
      'Heat pumps',
      'Ductwork',
      'Ventilation',
      'Thermostats',
      'Indoor air quality',
    ],
  },
] as const;

export const WHY_CHOOSE_ITEMS: readonly { title: string; description: string }[] = [
  {
    title: 'Residential & Commercial Expertise',
    description:
      'Equipped to handle both home comfort systems and commercial HVAC needs for local offices and retail spaces.',
  },
  {
    title: 'Local Milwaukee-Area Service',
    description:
      'Based on South Clement Avenue in Milwaukee, serving homeowners and businesses across 20 area communities.',
  },
  {
    title: 'Quality Workmanship',
    description:
      'Focused on neat, dependable installations, thorough diagnostics, and careful repairs done right.',
  },
  {
    title: 'Built for Wisconsin Seasons',
    description:
      'Heating and cooling solutions designed to keep indoor spaces comfortable through sub-freezing winters and humid summers.',
  },
  {
    title: 'Customer-Focused Approach',
    description:
      'Clear communication, straightforward service options, and direct phone access when you need answers.',
  },
  {
    title: 'Year-Round System Care',
    description:
      'From new equipment installations and replacements to preventive tune-ups and indoor air quality support.',
  },
] as const;
