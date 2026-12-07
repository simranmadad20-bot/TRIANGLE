export interface ServiceArea {
  name: string;
  state: 'WI';
  isPrimary?: boolean;
}

/**
 * Exact 20 communities listed in DATA.md §6.
 * Do not add cities or expand coverage claims without owner approval.
 */
export const SERVICE_AREAS: readonly ServiceArea[] = [
  { name: 'Milwaukee', state: 'WI', isPrimary: true },
  { name: 'Oak Creek', state: 'WI' },
  { name: 'South Milwaukee', state: 'WI' },
  { name: 'Cudahy', state: 'WI' },
  { name: 'St. Francis', state: 'WI' },
  { name: 'Franklin', state: 'WI' },
  { name: 'Greenfield', state: 'WI' },
  { name: 'Greendale', state: 'WI' },
  { name: 'West Allis', state: 'WI' },
  { name: 'Wauwatosa', state: 'WI' },
  { name: 'Brookfield', state: 'WI' },
  { name: 'New Berlin', state: 'WI' },
  { name: 'Hales Corners', state: 'WI' },
  { name: 'Glendale', state: 'WI' },
  { name: 'Shorewood', state: 'WI' },
  { name: 'Whitefish Bay', state: 'WI' },
  { name: 'Menomonee Falls', state: 'WI' },
  { name: 'Waukesha', state: 'WI' },
  { name: 'Muskego', state: 'WI' },
  { name: 'Mequon', state: 'WI' },
] as const;
