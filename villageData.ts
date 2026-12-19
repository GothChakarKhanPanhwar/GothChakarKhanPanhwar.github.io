export const VILLAGE_INFO = {
  name: 'Goth Chakar Khan Panhwar',
  sindhiName: 'ڳوٺ چاڪر خان پنھور',
  location: 'District Badin, Sindh, Pakistan',
  community: 'Panhwar Community',
  nativeLanguage: 'Sindhi',
  households: '500–600',
  websiteUrl: 'https://gothchakarkhanpanhwar.github.io/',
  creator: 'Shahnawaz Panhwer',
  coordinates: {
    lat: 24.491702,
    lng: 69.061354,
    label: '24.491702, 69.061354',
    mapsUrl: 'https://www.google.com/maps?q=24.491702,69.061354',
    directionsUrl: 'https://www.google.com/maps/dir/?api=1&destination=24.491702,69.061354',
  },
  contact: {
    whatsappDisplay: '03003603306',
    whatsappUrl: 'https://wa.me/923003603306',
    facebookUrl: 'https://www.facebook.com/share/1dD8h4VbMh/',
  },
} as const;

export interface MapLocationItem {
  id: 'village' | 'hospital' | 'school' | 'mosque';
  title: string;
  shortLabel: string;
  category: 'Main Village' | 'Healthcare' | 'Education' | 'Religious';
  subtitle: string;
  description: string;
  lat: number;
  lng: number;
  coordinatesText: string;
  mapsUrl: string;
  directionsUrl: string;
  pinColor: string;
  borderColor: string;
  glyphColor: string;
  isPrimary?: boolean;
}

export const MAP_LOCATIONS: MapLocationItem[] = [
  {
    id: 'village',
    title: 'Goth Chakar Khan Panhwar',
    shortLabel: 'Main Village',
    category: 'Main Village',
    subtitle: 'District Badin, Sindh, Pakistan',
    description:
      'Main village location of Goth Chakar Khan Panhwar, home to approximately 500–600 households belonging to the Panhwar community.',
    lat: 24.491702,
    lng: 69.061354,
    coordinatesText: '24.491702, 69.061354',
    mapsUrl: 'https://www.google.com/maps?q=24.491702,69.061354',
    directionsUrl: 'https://www.google.com/maps/dir/?api=1&destination=24.491702,69.061354',
    pinColor: '#0F4C36',
    borderColor: '#C19436',
    glyphColor: '#FFFFFF',
    isPrimary: true,
  },
  {
    id: 'hospital',
    title: 'Village Hospital Building',
    shortLabel: 'Hospital',
    category: 'Healthcare',
    subtitle: 'Completed Building — Not Yet Operational',
    description:
      'Large, fully constructed hospital building awaiting qualified doctors, medical staff, medical equipment, and essential medicines.',
    lat: 24.4903434,
    lng: 69.0636893,
    coordinatesText: '24.4903434, 69.0636893',
    mapsUrl: 'https://www.google.com/maps?q=24.4903434,69.0636893',
    directionsUrl: 'https://www.google.com/maps/dir/?api=1&destination=24.4903434,69.0636893',
    pinColor: '#991B1B',
    borderColor: '#FFFFFF',
    glyphColor: '#FFFFFF',
  },
  {
    id: 'school',
    title: 'Government Boys Lower Secondary School Chakar Khan Panhwer',
    shortLabel: 'School',
    category: 'Education',
    subtitle: 'SEMIS Code: 401010804 · UC Chakar Khan Panhwar',
    description:
      'Official village lower secondary school situated near PO Kadhan, UC Chakar Khan Panhwar, District Badin.',
    lat: 24.4909463,
    lng: 69.0633252,
    coordinatesText: '24.4909463, 69.0633252',
    mapsUrl: 'https://www.google.com/maps?q=24.4909463,69.0633252',
    directionsUrl: 'https://www.google.com/maps/dir/?api=1&destination=24.4909463,69.0633252',
    pinColor: '#1E40AF',
    borderColor: '#FFFFFF',
    glyphColor: '#FFFFFF',
  },
  {
    id: 'mosque',
    title: 'Goth Chakar Khan Panhwar Masjid',
    shortLabel: 'Mosque',
    category: 'Religious',
    subtitle: 'Community Place of Worship',
    description:
      'Central village mosque serving the daily prayers and spiritual gatherings of Goth Chakar Khan Panhwar.',
    lat: 24.4910742,
    lng: 69.063228,
    coordinatesText: '24.4910742, 69.0632280',
    mapsUrl: 'https://www.google.com/maps?q=24.4910742,69.0632280',
    directionsUrl: 'https://www.google.com/maps/dir/?api=1&destination=24.4910742,69.0632280',
    pinColor: '#9F7520',
    borderColor: '#FFFFFF',
    glyphColor: '#FFFFFF',
  },
];

export const NAV_SECTIONS = [
  { id: 'home', label: 'Home' },
  { id: 'introduction', label: 'Introduction' },
  { id: 'about', label: 'About Our Village' },
  { id: 'community', label: 'Community' },
  { id: 'history', label: 'History & Heritage' },
  { id: 'education', label: 'Education' },
  { id: 'healthcare', label: 'Healthcare' },
  { id: 'mosque-madrasa', label: 'Mosque & Madrasa' },
  { id: 'gallery', label: 'Village Gallery' },
  { id: 'maps', label: 'Google Maps' },
  { id: 'development', label: 'Development Needs' },
  { id: 'creator', label: 'Website Creator' },
  { id: 'contact', label: 'Contact Us' },
] as const;

export const GALLERY_CATEGORIES = [
  'All',
  'Village Views',
  'Village Buildings',
  'Village Hospital',
  'School',
  'Mosque',
  'Community Life',
  'Cultural Activities',
  'Village Events',
  'Daily Life',
  'Nature and Landscapes',
] as const;

export interface GalleryPhoto {
  id: string;
  image: string;
  title: string;
  description: string;
  category: string;
  date: string;
}

export const FALLBACK_GALLERY_ITEMS: GalleryPhoto[] = [
  {
    id: 'village-001',
    image: 'assets/gallery/village-001.jpg',
    title: 'Golden Hour Over Goth Chakar Khan Panhwar',
    description:
      'Wide evening light across village lanes, green fields, and palm-lined homesteads in District Badin, Sindh.',
    category: 'Village Views',
    date: '2026-12-19',
  },
  {
    id: 'hospital-001',
    image: 'assets/gallery/hospital-001.jpg',
    title: 'Village Hospital Building — Completed, Awaiting Operations',
    description:
      'The fully constructed hospital building located at 24.4903434, 69.0636893, awaiting doctors, medical staff, equipment, and essential medicines.',
    category: 'Village Hospital',
    date: '2026-12-19',
  },
  {
    id: 'school-001',
    image: 'assets/gallery/school-001.jpg',
    title: 'Government Boys Lower Secondary School Chakar Khan Panhwer',
    description:
      'Official village school (SEMIS Code: 401010804), UC Chakar Khan Panhwar, near PO Kadhan, District Badin.',
    category: 'School',
    date: '2026-12-19',
  },
  {
    id: 'mosque-001',
    image: 'assets/gallery/mosque-001.jpg',
    title: 'Goth Chakar Khan Panhwar Masjid',
    description:
      'A serene place of prayer and gathering for the Panhwar community at coordinates 24.4910742, 69.0632280.',
    category: 'Mosque',
    date: '2026-12-19',
  },
  {
    id: 'landscape-001',
    image: 'assets/gallery/landscape-001.jpg',
    title: 'Morning Fields and Canal Pathways',
    description:
      'Peaceful sunrise over agricultural land and calm irrigation channels surrounding our village in District Badin.',
    category: 'Nature and Landscapes',
    date: '2026-12-19',
  },
  {
    id: 'culture-001',
    image: 'assets/gallery/culture-001.jpg',
    title: 'Sindhi Hospitality and Cultural Heritage',
    description:
      'A sunlit courtyard featuring traditional Sindhi Ajrak and handwoven rilli textiles symbolizing warmth and welcome.',
    category: 'Cultural Activities',
    date: '2026-12-19',
  },
];

export const VILLAGE_VALUES = [
  {
    title: 'Friendly and Welcoming People',
    detail: 'Neighbors greet guests and travelers with warmth, openness, and genuine kindness.',
  },
  {
    title: 'Traditional Sindhi Hospitality',
    detail: 'Hospitality remains a living cornerstone of daily household and community life.',
  },
  {
    title: 'Unity and Cooperation',
    detail: 'Families stand beside one another during joyous occasions, daily work, and times of need.',
  },
  {
    title: 'Family Relationships',
    detail: 'Close-knit extended families preserve respect for elders and care for younger generations.',
  },
  {
    title: 'Cultural Values',
    detail: 'Sindhi language, traditions, and social etiquette remain deeply respected across the village.',
  },
  {
    title: 'Respect for Education',
    detail: 'Families encourage schooling and lifelong learning for a stronger future.',
  },
  {
    title: 'Religious and Social Values',
    detail: 'Shared faith, compassion, and responsibility guide everyday community conduct.',
  },
];

export const HOSPITAL_NEEDS = [
  'Qualified doctors',
  'Medical staff',
  'Medical equipment',
  'Essential medicines',
  'Functional healthcare services',
];

export const DEVELOPMENT_NEEDS = [
  {
    index: '01',
    title: 'Making the Completed Hospital Operational',
    description:
      'Staffing and equipping the already completed hospital building so families can access dependable medical care within the village.',
  },
  {
    index: '02',
    title: 'Improving Healthcare',
    description:
      'Consistent access to doctors, essential medicines, maternal support, and preventive healthcare services close to home.',
  },
  {
    index: '03',
    title: 'Improving School Infrastructure',
    description:
      'Continued support and modern classroom resources for Government Boys Lower Secondary School Chakar Khan Panhwer.',
  },
  {
    index: '04',
    title: 'Better Roads',
    description:
      'Safer, reliable road connectivity linking Goth Chakar Khan Panhwar with Kadhan, Badin, and surrounding areas.',
  },
  {
    index: '05',
    title: 'Electricity and Basic Facilities',
    description:
      'Dependable power supply and essential civic utilities that strengthen daily household comfort and productivity.',
  },
  {
    index: '06',
    title: 'Educational Opportunities',
    description:
      'Broader learning pathways, resources, and encouragement for youth across primary, secondary, and higher education.',
  },
  {
    index: '07',
    title: 'Community Development',
    description:
      'Respectful, sustainable initiatives that preserve village identity while improving living standards for every household.',
  },
];

export const HISTORY_PLACEHOLDERS = [
  {
    index: '01',
    title: 'Founding & Early Settlement',
    status: 'Editable Placeholder',
    note: 'Insert verified founding date and early settlement history once confirmed by village elders and family records.',
  },
  {
    index: '02',
    title: 'Village Name & Origins',
    status: 'Editable Placeholder',
    note: 'Add documented background about the naming of Goth Chakar Khan Panhwar and its historical roots in District Badin.',
  },
  {
    index: '03',
    title: 'Respected Elders & Community Figures',
    status: 'Editable Placeholder',
    note: 'Reserve space for verified names and contributions of respected elders and community stewards.',
  },
  {
    index: '04',
    title: 'Oral Traditions & Milestones',
    status: 'Editable Placeholder',
    note: 'Preserve verified stories, cultural traditions, and important milestones shared by the Panhwar community.',
  },
];
