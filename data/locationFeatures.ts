type LocationFeatures = {
  interior: string[];
  exterior: string[];
};

const defaultFeatures: LocationFeatures = {
  interior: [
    'Walls and ceilings',
    'Doors and skirting boards',
    'Bedrooms and living areas',
    'Complete interior repaints',
  ],

  exterior: [
    'Exterior walls and cladding',
    'Weatherboards and timber trims',
    'Fences and exterior doors',
    'Decks and verandahs',
  ],
};

const customFeatures: Record<string, LocationFeatures> = {

  traralgon: {
    interior: [
      'Complete house painting',
      'Commercial interior painting',
      'Walls, ceilings and doors',
      'Renovation painting',
    ],
    exterior: [
      'Residential exterior painting',
      'Commercial building painting',
      'Rendered walls and cladding',
      'Weatherboards and exterior trims',
    ],
  },

  morwell: {
    interior: [
      'Rental property repaints',
      'Durable neutral finishes',
      'Walls and ceilings',
      'Doors and skirting boards',
    ],
    exterior: [
      'Rental property exteriors',
      'Faded paintwork maintenance',
      'Fences and entrance doors',
      'Weatherboard repainting',
    ],
  },

  moe: {
    interior: [
      'Older home renovations',
      'Modern colour schemes',
      'Feature wall painting',
      'Ceilings and decorative trims',
    ],
    exterior: [
      'Exterior colour updates',
      'Weatherboard maintenance',
      'Fences and timber doors',
      'Exterior trim painting',
    ],
  },

  churchill: {
    interior: [
      'Pre-sale property painting',
      'Family home interiors',
      'Rental property painting',
      'Hallways and bedrooms',
    ],
    exterior: [
      'Pre-sale exterior refresh',
      'Weatherboards and cladding',
      'Fences and exterior doors',
      'Targeted exterior maintenance',
    ],
  },

  yinnar: {
    interior: [
      'Rural home interiors',
      'Traditional colour schemes',
      'Timber trims and doors',
      'Living area painting',
    ],
    exterior: [
      'Rural residence painting',
      'Weatherboard painting',
      'Timber fencing',
      'Verandahs and outdoor surfaces',
    ],
  },

  boolarra: {
    interior: [
      'Traditional home interiors',
      'Decorative architraves',
      'Timber feature painting',
      'Coordinated wall colours',
    ],
    exterior: [
      'Traditional weatherboards',
      'Timber cladding',
      'Decorative exterior trims',
      'Verandahs and exterior doors',
    ],
  },

  'hazelwood-north': {
    interior: [
      'Spacious home interiors',
      'Open-plan living spaces',
      'Complete property repaints',
      'Coordinated interior colours',
    ],
    exterior: [
      'Large residential exteriors',
      'Rendered surface painting',
      'Timber and cladding finishes',
      'Outdoor structure painting',
    ],
  },

  glengarry: {
    interior: [
      'Newly purchased homes',
      'Family room painting',
      'Complete interior repaints',
      'Bedrooms and trims',
    ],
    exterior: [
      'Full exterior repaints',
      'Rendered walls and cladding',
      'Fences and entrance areas',
      'Coordinated exterior colours',
    ],
  },

  toongabbie: {
    interior: [
      'Established home interiors',
      'Decorative timber features',
      'Walls and ceilings',
      'Traditional colour finishes',
    ],
    exterior: [
      'Older timber properties',
      'Weatherboard maintenance',
      'Window and door surrounds',
      'Verandah painting',
    ],
  },

  cowwarr: {
    interior: [
      'Rural residential interiors',
      'Warm interior colour palettes',
      'Timber trims',
      'Living rooms and bedrooms',
    ],
    exterior: [
      'Rural property exteriors',
      'Outdoor living areas',
      'Verandahs and fences',
      'Timber cladding maintenance',
    ],
  },

  rosedale: {
    interior: [
      'Residential renovations',
      'Commercial premises',
      'Customer-facing spaces',
      'Decorative trim painting',
    ],
    exterior: [
      'Commercial building exteriors',
      'Residential exterior painting',
      'Building entrance painting',
      'Window surrounds and trims',
    ],
  },

  flynn: {
    interior: [
      'Rural home painting',
      'Bedrooms and living areas',
      'Walls and ceilings',
      'Doors and skirting boards',
    ],
    exterior: [
      'Protective exterior coatings',
      'Weatherboard maintenance',
      'Rural residence exteriors',
      'Exposed timber surfaces',
    ],
  },

  'mirboo-north': {
    interior: [
      'Character home painting',
      'Decorative timber profiles',
      'Traditional colour schemes',
      'Architraves and trims',
    ],
    exterior: [
      'Traditional weatherboards',
      'Sheltered verandahs',
      'Timber cladding',
      'Exposed exterior trims',
    ],
  },

  leongatha: {
    interior: [
      'Renovation painting',
      'Contemporary colour schemes',
      'Newly renovated interiors',
      'Walls, ceilings and trims',
    ],
    exterior: [
      'Renovation exterior painting',
      'Updated exterior colours',
      'Rendered walls',
      'Weatherboards and verandahs',
    ],
  },

  korumburra: {
    interior: [
      'Traditional home interiors',
      'Modern residential painting',
      'Renovated living spaces',
      'Decorative timber trims',
    ],
    exterior: [
      'Weatherboard maintenance',
      'Traditional exterior painting',
      'Timber trim painting',
      'Verandahs and fencing',
    ],
  },

};

export function getLocationFeatures(
  slug: string
): LocationFeatures {
  return customFeatures[slug] ?? defaultFeatures;
}