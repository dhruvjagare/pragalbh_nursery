export type ClientSector =
  | 'Real Estate & Builders'
  | 'Hospitality & Hotels'
  | 'Healthcare & Education'
  | 'Infrastructure & Government';

export interface ClientItem {
  id: string;
  name: string;
  monogram: string;
  sector: ClientSector;
  role: string;
  description: string;
  locationNote?: string;
  projectSlug?: string;
}

export const CLIENT_SECTORS: ClientSector[] = [
  'Real Estate & Builders',
  'Hospitality & Hotels',
  'Healthcare & Education',
  'Infrastructure & Government',
];

export const CLIENTS: ClientItem[] = [
  {
    id: 'puranik-builders',
    name: 'Puranik Builders Pvt Ltd',
    monogram: 'PB',
    sector: 'Real Estate & Builders',
    role: 'Residential & Township Landscaping Partner',
    description:
      'Supporting large-scale residential townships and landscaped community spaces with structured softscape development, ornamental plantations, and green-belt execution.',
    locationNote: 'Thane & MMR Region',
  },
  {
    id: 'nagrik-group',
    name: 'Nagrik Group',
    monogram: 'NG',
    sector: 'Real Estate & Builders',
    role: 'Green Building Terrace & Podium Development',
    description:
      'Delivered the Giriraj Dream Green Building terrace garden and podium landscaping—transforming concrete slabs into vibrant lawns, pergola walkways, and vertical greenery.',
    locationNote: 'Giriraj Dream Project',
    projectSlug: 'giriraj-dream-nagrik-group-green-building',
  },
  {
    id: 'vascon-builders',
    name: 'Vascon Builders',
    monogram: 'VB',
    sector: 'Real Estate & Builders',
    role: 'Commercial & Residential Landscape Execution',
    description:
      'Contributing botanical expertise, avenue tree planting, and manicured courtyard softscapes tailored to modern residential and commercial architectural developments.',
    locationNote: 'Maharashtra',
  },
  {
    id: 'sagar-enterprises',
    name: 'Sagar Enterprises',
    monogram: 'SE',
    sector: 'Infrastructure & Government',
    role: 'Site Plantation & Landscape Contracting',
    description:
      'Providing reliable plant supply, soilscape preparation, perimeter greening, and site-ready horticultural execution for enterprise and development premises.',
    locationNote: 'Maharashtra',
  },
  {
    id: 'buildcast-adani',
    name: 'Buildcast Solution Pvt Ltd (Adani Group)',
    monogram: 'BS',
    sector: 'Infrastructure & Government',
    role: 'Industrial & Infrastructure Greening',
    description:
      'Executing durable perimeter plantations, dust-mitigating green buffers, and structured industrial site landscaping engineered for long-term resilience.',
    locationNote: 'Industrial & Infra',
  },
  {
    id: 'american-school-bombay',
    name: 'American School of Bombay',
    monogram: 'AS',
    sector: 'Healthcare & Education',
    role: 'Educational Campus Grounds & Care',
    description:
      'Cultivating safe, serene, and student-friendly green zones with lush shaded foliage, clean lawn edges, and attentive horticultural maintenance.',
    locationNote: 'Mumbai',
  },
  {
    id: 'madhav-baug-hospital',
    name: 'Madhav Baug Hospital',
    monogram: 'MB',
    sector: 'Healthcare & Education',
    role: 'Healing Garden Maintenance Contract',
    description:
      'Ongoing horticultural maintenance across therapeutic hospital lawns, central water fountain beds, flowering borders, and shaded stone walkways.',
    locationNote: 'Khopoli, Maharashtra',
    projectSlug: 'madhavbaug-hospital-khopoli-maintenance',
  },
  {
    id: 'range-forest-office-airoli',
    name: 'Range Forest Office Airoli',
    monogram: 'RF',
    sector: 'Infrastructure & Government',
    role: 'Institutional Campus Landscaping & Upkeep',
    description:
      'Developed and maintained institutional campus lawns, bamboo perimeter screens, radial cobblestone courtyard planters, and shaded parkland turf.',
    locationNote: 'Airoli, Navi Mumbai',
    projectSlug: 'range-forest-office-airoli',
  },
  {
    id: 'hayat-hotel',
    name: 'Hayat Hotel',
    monogram: 'HH',
    sector: 'Hospitality & Hotels',
    role: 'Hospitality Gardens & Foliage Styling',
    description:
      'Curating welcoming hotel arrival greens, lush tropical foliage borders, and polished outdoor ambiance designed to elevate guest hospitality.',
    locationNote: 'Hospitality Sector',
  },
  {
    id: 'grand-hayat-hotel',
    name: 'Grand Hayat Hotel',
    monogram: 'GH',
    sector: 'Hospitality & Hotels',
    role: 'Luxury Hospitality Landscape & Planter Care',
    description:
      'Supporting grand hotel grounds and interior-exterior botanical displays with vibrant specimen palms, manicured greens, and attentive plant care.',
    locationNote: 'Luxury Hospitality',
  },
];
