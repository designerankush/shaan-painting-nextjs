import { additionalLocations } from './additionalLocations';
import { locationContent } from './locationContent';

export type LocationData = {
  town: string;
  slug: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  heroDescription: string;
  introduction: string;
  interior: string;
  exterior: string;
};

const existingLocations: LocationData[] = [
  {
    "town": "Traralgon",
    "slug": "traralgon",
    "h1": "Professional House Painters in Traralgon",
    "metaTitle": "House Painters Traralgon | Interior & Exterior Painting",
    "metaDescription": "Professional interior and exterior painters in Traralgon, Victoria. Request a free on-site painting quote from Shaan Painting. Call 0451 644 200.",
    "heroDescription": "Professional interior and exterior painting for homes and businesses in Traralgon. Careful preparation, quality workmanship and free on-site quotations.",
    "introduction": "Shaan Painting DS Group provides residential and commercial painting services in Traralgon. Whether you own family homes and established properties, we can help you plan a room-by-room renovation or a complete repaint. Our focus is on understanding the condition of your property and recommending painting work that suits the result you want to achieve. If you are renovating while living in the house, consider which rooms need to remain usable each day. We can discuss a staged approach so that preparation and drying time are factored into the proposed schedule.",
    "interior": "Our interior painting services in Traralgon cover walls, ceilings, doors, skirting boards and architraves. We can help you plan work involving busy hallways, living rooms and children's bedrooms. For a full interior repaint, deciding on ceiling white, wall colours and trim sheen together can prevent awkward differences at doorways. We can discuss samples in the actual lighting of your rooms. Before painting, we protect surrounding floors and fixtures, assess existing coatings and prepare suitable minor imperfections. The chosen paint system depends on the surface, its condition and how the room is used. We discuss the proposed scope with you so that you know which surfaces are included.",
    "exterior": "For exterior painting in Traralgon, we assess weatherboards, window surrounds and verandahs as part of the agreed project. Inspect the lower edges of cladding and areas around windows before committing to a colour change. Any moisture or damaged material should be addressed before a new finish is applied. Preparation may include cleaning, removing loose paint, sanding and applying compatible primers as required. We consider access and weather conditions before scheduling application, and discuss any additional repairs that are necessary. The aim is a neat, consistent finish that complements the property's existing materials and appearance. Contact our team for a free on-site quotation, where we can discuss colours, preparation requirements and the practical details of your next painting project."
  },
  {
    "town": "Morwell",
    "slug": "morwell",
    "h1": "Professional House Painters in Morwell",
    "metaTitle": "House Painters Morwell | Interior & Exterior Painting",
    "metaDescription": "Professional interior and exterior painters in Morwell, Victoria. Request a free on-site painting quote from Shaan Painting. Call 0451 644 200.",
    "heroDescription": "Professional interior and exterior painting for homes and businesses in Morwell. Careful preparation, quality workmanship and free on-site quotations.",
    "introduction": "Shaan Painting DS Group provides residential and commercial painting services in Morwell. Whether you own rental properties and established family homes, we can help you plan a refresh between tenancies or an update before moving in. Our focus is on understanding the condition of your property and recommending painting work that suits the result you want to achieve. For a rental refresh, a clear scope can distinguish worn surfaces that need repainting from sound coatings that can remain. This helps landlords plan their budget and coordinate work with other maintenance.",
    "interior": "Our interior painting services in Morwell cover walls, ceilings, doors, skirting boards and architraves. We can help you plan work involving durable neutral finishes for rental interiors. A consistent neutral palette can simplify future touch-ups. We can discuss washable coatings in high-contact areas and whether doors and skirting need a separate finish. Before painting, we protect surrounding floors and fixtures, assess existing coatings and prepare suitable minor imperfections. The chosen paint system depends on the surface, its condition and how the room is used. We discuss the proposed scope with you so that you know which surfaces are included.",
    "exterior": "For exterior painting in Morwell, we assess older exterior coatings and exposed timber trim as part of the agreed project. Older paint that is peeling or chalking needs assessment before recoating. We discuss appropriate preparation and any repairs separately so the proposed work is clear. Preparation may include cleaning, removing loose paint, sanding and applying compatible primers as required. We consider access and weather conditions before scheduling application, and discuss any additional repairs that are necessary. The aim is a neat, consistent finish that complements the property's existing materials and appearance. Contact our team for a free on-site quotation, where we can discuss colours, preparation requirements and the practical details of your next painting project."
  },
  {
    "town": "Moe",
    "slug": "moe",
    "h1": "Professional House Painters in Moe",
    "metaTitle": "House Painters Moe | Interior & Exterior Painting",
    "metaDescription": "Professional interior and exterior painters in Moe, Victoria. Request a free on-site painting quote from Shaan Painting. Call 0451 644 200.",
    "heroDescription": "Professional interior and exterior painting for homes and businesses in Moe. Careful preparation, quality workmanship and free on-site quotations.",
    "introduction": "Shaan Painting DS Group provides residential and commercial painting services in Moe. Whether you own established homes and properties being modernised, we can help you plan updating dated colours without a major renovation. Our focus is on understanding the condition of your property and recommending painting work that suits the result you want to achieve. A targeted repaint can be a practical alternative to replacing otherwise sound finishes. We can discuss how a new colour scheme fits existing flooring and fixtures.",
    "interior": "Our interior painting services in Moe cover walls, ceilings, doors, skirting boards and architraves. We can help you plan work involving small rooms, feature walls and connecting hallways. In smaller rooms, consider how daylight changes throughout the day. Test colours alongside furniture and flooring before deciding whether a contrasting feature wall will suit the space. Before painting, we protect surrounding floors and fixtures, assess existing coatings and prepare suitable minor imperfections. The chosen paint system depends on the surface, its condition and how the room is used. We discuss the proposed scope with you so that you know which surfaces are included.",
    "exterior": "For exterior painting in Moe, we assess faded coatings, fences and exterior doors as part of the agreed project. A change of exterior colour may require extra coats depending on the existing finish. We consider the condition of fences and entrance doors alongside the main walls when preparing a quote. Preparation may include cleaning, removing loose paint, sanding and applying compatible primers as required. We consider access and weather conditions before scheduling application, and discuss any additional repairs that are necessary. The aim is a neat, consistent finish that complements the property's existing materials and appearance. Contact our team for a free on-site quotation, where we can discuss colours, preparation requirements and the practical details of your next painting project."
  },
  {
    "town": "Warragul",
    "slug": "warragul",
    "h1": "Professional House Painters in Warragul",
    "metaTitle": "House Painters Warragul | Interior & Exterior Painting",
    "metaDescription": "Professional interior and exterior painters in Warragul, Victoria. Request a free on-site painting quote from Shaan Painting. Call 0451 644 200.",
    "heroDescription": "Professional interior and exterior painting for homes and businesses in Warragul. Careful preparation, quality workmanship and free on-site quotations.",
    "introduction": "Shaan Painting DS Group provides residential and commercial painting services in Warragul. Whether you own new homes and established residential properties, we can help you plan coordinating a new build finish with existing fittings. Our focus is on understanding the condition of your property and recommending painting work that suits the result you want to achieve. For a new build or recently renovated home, painting should be coordinated with the completion of other trades. We discuss surface readiness and the areas included before arranging work.",
    "interior": "Our interior painting services in Warragul cover walls, ceilings, doors, skirting boards and architraves. We can help you plan work involving open-plan living spaces and adjoining rooms. Open-plan rooms benefit from a palette that flows between kitchen, dining and living areas. Ceiling and trim colours can provide a consistent reference even when adjoining walls differ. Before painting, we protect surrounding floors and fixtures, assess existing coatings and prepare suitable minor imperfections. The chosen paint system depends on the surface, its condition and how the room is used. We discuss the proposed scope with you so that you know which surfaces are included.",
    "exterior": "For exterior painting in Warragul, we assess rendered walls, cladding and external architectural details as part of the agreed project. Where render and cladding meet, each material may need a different preparation and coating system. We consider these transitions and how the chosen colours complement windows and roofing. Preparation may include cleaning, removing loose paint, sanding and applying compatible primers as required. We consider access and weather conditions before scheduling application, and discuss any additional repairs that are necessary. The aim is a neat, consistent finish that complements the property's existing materials and appearance. Contact our team for a free on-site quotation, where we can discuss colours, preparation requirements and the practical details of your next painting project."
  },
  {
    "town": "Mirboo North",
    "slug": "mirboo-north",
    "h1": "Professional House Painters in Mirboo North",
    "metaTitle": "House Painters Mirboo North | Interior & Exterior Painting",
    "metaDescription": "Professional interior and exterior painters in Mirboo North, Victoria. Request a free on-site painting quote from Shaan Painting. Call 0451 644 200.",
    "heroDescription": "Professional interior and exterior painting for homes and businesses in Mirboo North. Careful preparation, quality workmanship and free on-site quotations.",
    "introduction": "Shaan Painting DS Group provides residential and commercial painting services in Mirboo North. Whether you own traditional homes and properties with timber features, we can help you plan preserving character while updating tired finishes. Our focus is on understanding the condition of your property and recommending painting work that suits the result you want to achieve. Traditional detailing can be retained without preserving every previous colour choice. We discuss which architectural features should remain visible and which surfaces would benefit from a fresh finish.",
    "interior": "Our interior painting services in Mirboo North cover walls, ceilings, doors, skirting boards and architraves. We can help you plan work involving decorative timber, architraves and traditional colour schemes. Decorative profiles and timber trim require careful attention at edges and junctions. Existing coatings are assessed before sanding or applying compatible primers, particularly where several finishes meet. Before painting, we protect surrounding floors and fixtures, assess existing coatings and prepare suitable minor imperfections. The chosen paint system depends on the surface, its condition and how the room is used. We discuss the proposed scope with you so that you know which surfaces are included.",
    "exterior": "For exterior painting in Mirboo North, we assess timber cladding, sheltered verandahs and exposed edges as part of the agreed project. Sheltered verandahs and exposed cladding can age differently. A site assessment helps distinguish areas requiring extensive preparation from those suitable for routine maintenance. Preparation may include cleaning, removing loose paint, sanding and applying compatible primers as required. We consider access and weather conditions before scheduling application, and discuss any additional repairs that are necessary. The aim is a neat, consistent finish that complements the property's existing materials and appearance. Contact our team for a free on-site quotation, where we can discuss colours, preparation requirements and the practical details of your next painting project."
  },
  {
    "town": "Inverloch",
    "slug": "inverloch",
    "h1": "Professional House Painters in Inverloch",
    "metaTitle": "House Painters Inverloch | Interior & Exterior Painting",
    "metaDescription": "Professional interior and exterior painters in Inverloch, Victoria. Request a free on-site painting quote from Shaan Painting. Call 0451 644 200.",
    "heroDescription": "Professional interior and exterior painting for homes and businesses in Inverloch. Careful preparation, quality workmanship and free on-site quotations.",
    "introduction": "Shaan Painting DS Group provides residential and commercial painting services in Inverloch. Whether you own coastal homes and holiday properties, we can help you plan planning a repaint around occupancy and coastal exposure. Our focus is on understanding the condition of your property and recommending painting work that suits the result you want to achieve. Holiday-property owners may prefer to schedule work between bookings. We discuss access arrangements and the intended use of each space before agreeing on a practical project schedule.",
    "interior": "Our interior painting services in Inverloch cover walls, ceilings, doors, skirting boards and architraves. We can help you plan work involving guest bedrooms, relaxed living areas and washable finishes. For rooms used by guests, finish selection can balance a relaxed appearance with routine cleaning. We discuss colour coordination across shared areas and bedrooms rather than assuming one coating suits every surface. Before painting, we protect surrounding floors and fixtures, assess existing coatings and prepare suitable minor imperfections. The chosen paint system depends on the surface, its condition and how the room is used. We discuss the proposed scope with you so that you know which surfaces are included.",
    "exterior": "For exterior painting in Inverloch, we assess salt deposits, exposed trims and coastal weatherboards as part of the agreed project. Coastal exposure varies by property. Where salt deposits or moisture are present, appropriate cleaning and drying are important before coating, and the existing substrate determines the recommended system. Preparation may include cleaning, removing loose paint, sanding and applying compatible primers as required. We consider access and weather conditions before scheduling application, and discuss any additional repairs that are necessary. The aim is a neat, consistent finish that complements the property's existing materials and appearance. Contact our team for a free on-site quotation, where we can discuss colours, preparation requirements and the practical details of your next painting project."
  },
  {
    "town": "Drouin",
    "slug": "drouin",
    "h1": "Professional House Painters in Drouin",
    "metaTitle": "House Painters Drouin | Interior & Exterior Painting",
    "metaDescription": "Professional interior and exterior painters in Drouin, Victoria. Request a free on-site painting quote from Shaan Painting. Call 0451 644 200.",
    "heroDescription": "Professional interior and exterior painting for homes and businesses in Drouin. Careful preparation, quality workmanship and free on-site quotations.",
    "introduction": "Shaan Painting DS Group provides residential and commercial painting services in Drouin. Whether you own family homes and recently completed properties, we can help you plan personalising a new home or refreshing a growing household's spaces. Our focus is on understanding the condition of your property and recommending painting work that suits the result you want to achieve. If you have recently moved, start with the rooms that matter most to your household. We can discuss whether a complete repaint or a staged improvement best fits your priorities.",
    "interior": "Our interior painting services in Drouin cover walls, ceilings, doors, skirting boards and architraves. We can help you plan work involving coordinated colours across bedrooms and living areas. Bedrooms and living spaces can share a coordinated base colour while allowing individual accents. We consider the wear on doors and skirting when discussing the finish for a busy household. Before painting, we protect surrounding floors and fixtures, assess existing coatings and prepare suitable minor imperfections. The chosen paint system depends on the surface, its condition and how the room is used. We discuss the proposed scope with you so that you know which surfaces are included.",
    "exterior": "For exterior painting in Drouin, we assess render, fences and exterior entryways as part of the agreed project. An exterior refresh can coordinate the entry, fencing and main walls without necessarily repainting every feature. We assess the existing coating and discuss suitable preparation for each material. Preparation may include cleaning, removing loose paint, sanding and applying compatible primers as required. We consider access and weather conditions before scheduling application, and discuss any additional repairs that are necessary. The aim is a neat, consistent finish that complements the property's existing materials and appearance. Contact our team for a free on-site quotation, where we can discuss colours, preparation requirements and the practical details of your next painting project."
  },
  {
    "town": "Willow Grove",
    "slug": "willow-grove",
    "h1": "Professional House Painters in Willow Grove",
    "metaTitle": "House Painters Willow Grove | Interior & Exterior Painting",
    "metaDescription": "Professional interior and exterior painters in Willow Grove, Victoria. Request a free on-site painting quote from Shaan Painting. Call 0451 644 200.",
    "heroDescription": "Professional interior and exterior painting for homes and businesses in Willow Grove. Careful preparation, quality workmanship and free on-site quotations.",
    "introduction": "Shaan Painting DS Group provides residential and commercial painting services in Willow Grove. Whether you own homes with outdoor living areas and timber features, we can help you plan prioritising maintenance of selected surfaces. Our focus is on understanding the condition of your property and recommending painting work that suits the result you want to achieve. Where a home has several outdoor features, it can be useful to prioritise surfaces that show the most wear. We discuss the scope of maintenance before recommending a complete repaint.",
    "interior": "Our interior painting services in Willow Grove cover walls, ceilings, doors, skirting boards and architraves. We can help you plan work involving existing timber details and comfortable living spaces. Existing timber details may complement a new wall colour without being painted themselves. We discuss protection of those features and the finish needed for the surrounding walls and ceilings. Before painting, we protect surrounding floors and fixtures, assess existing coatings and prepare suitable minor imperfections. The chosen paint system depends on the surface, its condition and how the room is used. We discuss the proposed scope with you so that you know which surfaces are included.",
    "exterior": "For exterior painting in Willow Grove, we assess decks, fences, verandahs and timber cladding as part of the agreed project. Outdoor timber needs an assessment of its existing coating and condition. Decks and vertical cladding may require different products, and unsound materials should be repaired before painting. Preparation may include cleaning, removing loose paint, sanding and applying compatible primers as required. We consider access and weather conditions before scheduling application, and discuss any additional repairs that are necessary. The aim is a neat, consistent finish that complements the property's existing materials and appearance. Contact our team for a free on-site quotation, where we can discuss colours, preparation requirements and the practical details of your next painting project."
  },
  {
    "town": "Churchill",
    "slug": "churchill",
    "h1": "Professional House Painters in Churchill",
    "metaTitle": "House Painters Churchill | Interior & Exterior Painting",
    "metaDescription": "Professional interior and exterior painters in Churchill, Victoria. Request a free on-site painting quote from Shaan Painting. Call 0451 644 200.",
    "heroDescription": "Professional interior and exterior painting for homes and businesses in Churchill. Careful preparation, quality workmanship and free on-site quotations.",
    "introduction": "Shaan Painting DS Group provides residential and commercial painting services in Churchill. Whether you own owner-occupied homes and rental properties, we can help you plan preparing a property for new occupants or updating it for everyday living. Our focus is on understanding the condition of your property and recommending painting work that suits the result you want to achieve. A property being prepared for new occupants may need a different scope from a long-term family renovation. We discuss the desired result, access and the surfaces that need attention.",
    "interior": "Our interior painting services in Churchill cover walls, ceilings, doors, skirting boards and architraves. We can help you plan work involving neutral palettes and frequently used rooms. A neutral scheme can be useful for a rental, while an owner may prefer individual accents. High-contact areas such as hallways and doors deserve particular consideration when selecting a finish. Before painting, we protect surrounding floors and fixtures, assess existing coatings and prepare suitable minor imperfections. The chosen paint system depends on the surface, its condition and how the room is used. We discuss the proposed scope with you so that you know which surfaces are included.",
    "exterior": "For exterior painting in Churchill, we assess weatherboards, doors and worn external coatings as part of the agreed project. Targeted exterior maintenance can be appropriate when most coatings remain sound. We assess exposed edges and worn areas before deciding whether a localised repaint or a broader scope is suitable. Preparation may include cleaning, removing loose paint, sanding and applying compatible primers as required. We consider access and weather conditions before scheduling application, and discuss any additional repairs that are necessary. The aim is a neat, consistent finish that complements the property's existing materials and appearance. Contact our team for a free on-site quotation, where we can discuss colours, preparation requirements and the practical details of your next painting project."
  },
  {
    "town": "Hazelwood",
    "slug": "hazelwood",
    "h1": "Professional House Painters in Hazelwood",
    "metaTitle": "House Painters Hazelwood | Interior & Exterior Painting",
    "metaDescription": "Professional interior and exterior painters in Hazelwood, Victoria. Request a free on-site painting quote from Shaan Painting. Call 0451 644 200.",
    "heroDescription": "Professional interior and exterior painting for homes and businesses in Hazelwood. Careful preparation, quality workmanship and free on-site quotations.",
    "introduction": "Shaan Painting DS Group provides residential and commercial painting services in Hazelwood. Whether you own residential properties with varied exterior materials, we can help you plan planning maintenance according to the condition of each surface. Our focus is on understanding the condition of your property and recommending painting work that suits the result you want to achieve. When several materials are involved, a single preparation method may not be appropriate for every surface. We assess the areas individually and explain the proposed scope before work begins.",
    "interior": "Our interior painting services in Hazelwood cover walls, ceilings, doors, skirting boards and architraves. We can help you plan work involving coordinating colours with existing flooring and fixtures. A coordinated colour scheme can tie rooms together even where flooring and fixtures differ. We discuss sheen and cleaning requirements for each room rather than applying the same finish indiscriminately. Before painting, we protect surrounding floors and fixtures, assess existing coatings and prepare suitable minor imperfections. The chosen paint system depends on the surface, its condition and how the room is used. We discuss the proposed scope with you so that you know which surfaces are included.",
    "exterior": "For exterior painting in Hazelwood, we assess timber, rendered surfaces and exposed outdoor features as part of the agreed project. Exposed outdoor features may deteriorate at a different rate from sheltered walls. We identify loose coatings and any material repairs that should be resolved before painting. Preparation may include cleaning, removing loose paint, sanding and applying compatible primers as required. We consider access and weather conditions before scheduling application, and discuss any additional repairs that are necessary. The aim is a neat, consistent finish that complements the property's existing materials and appearance. Contact our team for a free on-site quotation, where we can discuss colours, preparation requirements and the practical details of your next painting project."
  },
  {
    "town": "Sale",
    "slug": "sale",
    "h1": "Professional House Painters in Sale",
    "metaTitle": "House Painters Sale | Interior & Exterior Painting",
    "metaDescription": "Professional interior and exterior painters in Sale, Victoria. Request a free on-site painting quote from Shaan Painting. Call 0451 644 200.",
    "heroDescription": "Professional interior and exterior painting for homes and businesses in Sale. Careful preparation, quality workmanship and free on-site quotations.",
    "introduction": "Shaan Painting DS Group provides residential and commercial painting services in Sale. Whether you own homes and commercial premises, we can help you plan refreshing public-facing spaces or coordinating a residential renovation. Our focus is on understanding the condition of your property and recommending painting work that suits the result you want to achieve. For a commercial property, access and the normal use of the premises are important considerations. We can discuss scheduling and scope alongside the appearance you want to achieve.",
    "interior": "Our interior painting services in Sale cover walls, ceilings, doors, skirting boards and architraves. We can help you plan work involving customer-facing rooms, offices and family living areas. Customer-facing rooms may need a different colour and finish from private offices or residential rooms. We discuss practical cleaning requirements and coordinate the work around the agreed access arrangements. Before painting, we protect surrounding floors and fixtures, assess existing coatings and prepare suitable minor imperfections. The chosen paint system depends on the surface, its condition and how the room is used. We discuss the proposed scope with you so that you know which surfaces are included.",
    "exterior": "For exterior painting in Sale, we assess external walls, window surrounds and building entrances as part of the agreed project. Entrances and window surrounds can have a strong effect on a building's presentation. We consider their condition alongside the main exterior walls and discuss any access requirements for the proposed work. Preparation may include cleaning, removing loose paint, sanding and applying compatible primers as required. We consider access and weather conditions before scheduling application, and discuss any additional repairs that are necessary. The aim is a neat, consistent finish that complements the property's existing materials and appearance. Contact our team for a free on-site quotation, where we can discuss colours, preparation requirements and the practical details of your next painting project."
  },
  {
    "town": "Leongatha",
    "slug": "leongatha",
    "h1": "Professional House Painters in Leongatha",
    "metaTitle": "House Painters Leongatha | Interior & Exterior Painting",
    "metaDescription": "Professional interior and exterior painters in Leongatha, Victoria. Request a free on-site painting quote from Shaan Painting. Call 0451 644 200.",
    "heroDescription": "Professional interior and exterior painting for homes and businesses in Leongatha. Careful preparation, quality workmanship and free on-site quotations.",
    "introduction": "Shaan Painting DS Group provides residential and commercial painting services in Leongatha. Whether you own family homes and properties undergoing renovation, we can help you plan completing home improvements with a coordinated paint scheme. Our focus is on understanding the condition of your property and recommending painting work that suits the result you want to achieve. Painting often works best after other renovation tasks are complete. We discuss the readiness of surfaces, the desired finish and which existing features should be protected.",
    "interior": "Our interior painting services in Leongatha cover walls, ceilings, doors, skirting boards and architraves. We can help you plan work involving traditional details and contemporary interior colours. Traditional trim can complement a contemporary wall colour. We can discuss the transitions between old and new surfaces and the appropriate sheen for each part of the room. Before painting, we protect surrounding floors and fixtures, assess existing coatings and prepare suitable minor imperfections. The chosen paint system depends on the surface, its condition and how the room is used. We discuss the proposed scope with you so that you know which surfaces are included.",
    "exterior": "For exterior painting in Leongatha, we assess weatherboards, timber trims and verandahs as part of the agreed project. A coordinated exterior scheme can bring together weatherboards, trim and verandahs. We assess existing coatings and discuss the timing of preparation and painting around suitable weather. Preparation may include cleaning, removing loose paint, sanding and applying compatible primers as required. We consider access and weather conditions before scheduling application, and discuss any additional repairs that are necessary. The aim is a neat, consistent finish that complements the property's existing materials and appearance. Contact our team for a free on-site quotation, where we can discuss colours, preparation requirements and the practical details of your next painting project."
  }
];


export const locationsData: LocationData[] = [
  ...existingLocations,
  ...additionalLocations,
].map((location) => ({
  ...location,

  ...(locationContent[location.slug] ?? {}),

  metaTitle:
    `House Painters ${location.town} | Shaan Painting`,

  metaDescription:
    `Professional interior and exterior painters in ${location.town}. Premium Dulux paint, no deposit and free quotes. Call 0451 644 200.`,
}));