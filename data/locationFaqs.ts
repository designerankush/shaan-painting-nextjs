export type LocationFaq = {
    question: string;
    answer: string;
};

const commonFaqs: LocationFaq[] = [
    {
        question: 'Do I need to pay a deposit before painting begins?',
        answer:
            'No. Shaan Painting does not require an upfront deposit. You pay after completion of the agreed painting work.',
    },
    {
        question: 'What paint products do you use?',
        answer:
            'We use premium Dulux paint products, selecting suitable coatings and finishes based on your property, surface conditions and painting requirements.',
    },
    {
        question: 'How do you prepare surfaces before painting?',
        answer:
            'We assess existing coatings, protect surrounding areas and carry out suitable cleaning, sanding, filling and priming before applying paint.',
    },
];


const localFaqs: Record<string, LocationFaq[]> = {
    traralgon: [
        {
            question:
                'Can you repaint older weatherboard homes in Traralgon?',
            answer:
                'Yes. We assess existing timber and coatings before recommending suitable surface preparation and premium exterior paint products.',
        },
        {
            question:
                'Can I stay in my Traralgon home while painting is underway?',
            answer:
                'Yes, where practical. We can discuss a staged painting schedule to minimise disruption to your everyday routine.',
        },
    ],
    morwell: [
        {
            question:
                'Do you paint rental properties in Morwell?',
            answer:
                'Yes. We provide interior and exterior painting for rental properties, including property refreshes between tenancies.',
        },
        {
            question:
                'Can you repaint older homes in Morwell?',
            answer:
                'Yes. We assess worn paintwork and existing surface conditions before recommending appropriate preparation and coatings.',
        },
    ],
    moe: [
        {
            question:
                'Can you modernise an older home in Moe?',
            answer:
                'Yes. We can refresh dated interiors, ceilings, feature walls and trims using coordinated colours and premium Dulux finishes.',
        },
        {
            question:
                'Do you paint fences and exterior doors in Moe?',
            answer:
                'Yes. Suitable fences, exterior doors and timber surfaces can be included in your painting quotation.',
        },
    ],
    warragul: [
        {
            question:
                'Do you paint newly built homes in Warragul?',
            answer:
                'Yes. We provide painting services for new homes and renovations, subject to surface readiness and project requirements.',
        },
        {
            question:
                'Can you paint rendered exterior walls in Warragul?',
            answer:
                'Yes. We assess the condition of rendered surfaces before recommending suitable preparation and compatible exterior paint products.',
        },
    ],
    'mirboo-north': [
        {
            question:
                'Can you repaint traditional homes in Mirboo North?',
            answer:
                'Yes. We can help preserve the character of traditional homes while refreshing interior and exterior paintwork.',
        },
        {
            question:
                'Do you paint timber features in Mirboo North?',
            answer:
                'Yes. We assess decorative timber, architraves, verandahs and cladding to determine suitable preparation and finishes.',
        },
    ],
    inverloch: [
        {
            question:
                'Do you paint coastal homes in Inverloch?',
            answer:
                'Yes. We consider coastal exposure, moisture and salt deposits when assessing exterior surfaces and selecting suitable paint products.',
        },
        {
            question:
                'Can you repaint holiday properties in Inverloch?',
            answer:
                'Yes. We can discuss scheduling your painting project around property access and accommodation bookings.',
        },
    ],
    drouin: [
        {
            question:
                'Can you repaint newly purchased homes in Drouin?',
            answer:
                'Yes. We can personalise your new home with coordinated interior and exterior paint finishes.',
        },
        {
            question:
                'Can I request painting for individual rooms in Drouin?',
            answer:
                'Yes. We can discuss painting individual rooms or completing a full property repaint based on your requirements.',
        },
    ],
    'willow-grove': [
        {
            question:
                'Do you paint rural residential properties in Willow Grove?',
            answer:
                'Yes. We provide residential painting services, including suitable outdoor timber and exterior surfaces.',
        },
        {
            question:
                'Can you repaint verandahs and decks in Willow Grove?',
            answer:
                'Yes. We assess the condition of existing timber and coatings before recommending suitable preparation and products.',
        },
    ],
    churchill: [
        {
            question:
                'Do you paint homes before they are sold in Churchill?',
            answer:
                'Yes. We can refresh interior and exterior surfaces to improve the presentation of your property before sale.',
        },
        {
            question:
                'Do you paint rental properties in Churchill?',
            answer:
                'Yes. We provide painting services for property owners and landlords, including practical interior colour schemes.',
        },
    ],
    hazelwood: [
        {
            question:
                'Do you paint exterior timber surfaces in Hazelwood?',
            answer:
                'Yes. Suitable timber cladding, fences, trims and verandahs can be included following a property assessment.',
        },
        {
            question:
                'Can you maintain older paintwork in Hazelwood?',
            answer:
                'Yes. We assess existing coatings and discuss whether targeted maintenance or a complete repaint is appropriate.',
        },
    ],
    sale: [
        {
            question:
                'Do you provide commercial painting in Sale?',
            answer:
                'Yes. We provide residential and commercial painting services, with the scope and scheduling agreed during quotation.',
        },
        {
            question:
                'Can you paint both interiors and exteriors in Sale?',
            answer:
                'Yes. We offer interior and exterior painting for suitable residential and commercial properties.',
        },
    ],
    leongatha: [
        {
            question: 'Do you provide renovation painting in Leongatha?',
            answer: 'Yes. We can help complete your renovation with coordinated interior and exterior painting finishes.',
        },
        {
            question: 'Do you repaint weatherboard homes in Leongatha?',
            answer: 'Yes. We assess the condition of weatherboards and existing paintwork before recommending appropriate preparation and coatings.',
        },
    ],
    yinnar: [
        {
            question:
                'Do you paint rural homes in Yinnar?',
            answer:
                'Yes. We provide painting services for residential and rural properties, with preparation and finishes selected according to the property.',
        },
        {
            question:
                'Can you repaint weatherboard homes in Yinnar?',
            answer:
                'Yes. We assess existing weatherboards and coatings before recommending suitable preparation and premium exterior paint products.',
        },
    ],
    boolarra: [
        {
            question:
                'Do you paint traditional homes in Boolarra?',
            answer:
                'Yes. We can help refresh traditional properties while retaining their existing architectural character.',
        },
        {
            question:
                'Can you repaint verandahs and timber features in Boolarra?',
            answer:
                'Yes. We assess timber surfaces and existing coatings before recommending appropriate preparation and finishes.',
        },
    ],
    'hazelwood-north': [
        {
            question:
                'Do you paint large residential properties in Hazelwood North?',
            answer:
                'Yes. We provide painting services for residential properties of different sizes, with quotations based on the agreed scope of work.',
        },
        {
            question:
                'Can you paint rendered and timber exterior walls?',
            answer:
                'Yes. We assess each exterior material individually and recommend suitable preparation and compatible paint products.',
        },
    ],
    glengarry: [
        {
            question:
                'Do you paint newly purchased homes in Glengarry?',
            answer:
                'Yes. We can help personalise your new home with coordinated interior and exterior paint finishes.',
        },
        {
            question:
                'Do you offer complete house repaints in Glengarry?',
            answer:
                'Yes. We provide individual room painting and complete property repaints based on your requirements.',
        },
    ],
    toongabbie: [
        {
            question:
                'Do you provide painting services in Toongabbie, Victoria?',
            answer:
                'Yes. Shaan Painting offers residential and commercial painting services in Toongabbie, Victoria.',
        },
        {
            question:
                'Can you repaint older timber homes in Toongabbie?',
            answer:
                'Yes. We assess the existing timber and coatings to determine suitable preparation and exterior painting requirements.',
        },
    ],
    cowwarr: [
        {
            question:
                'Do you provide painting services for rural properties in Cowwarr?',
            answer:
                'Yes. We provide interior and exterior painting for residential and rural properties in Cowwarr.',
        },
        {
            question:
                'Can you repaint exterior fences and verandahs in Cowwarr?',
            answer:
                'Yes. Suitable fences, verandahs and timber surfaces can be included in your painting quotation.',
        },
    ],
    rosedale: [
        {
            question:
                'Do you paint established homes in Rosedale?',
            answer:
                'Yes. We can refresh traditional and modern homes with suitable interior and exterior paint finishes.',
        },
        {
            question:
                'Do you provide commercial painting in Rosedale?',
            answer:
                'Yes. We provide commercial painting services, with the project scope and scheduling discussed during quotation.',
        },
    ],
    flynn: [
        {
            question:
                'Do you provide residential painting in Flynn, Victoria?',
            answer:
                'Yes. We provide professional interior and exterior painting services for residential properties in Flynn.',
        },
        {
            question:
                'Can you maintain exterior paintwork on rural properties?',
            answer:
                'Yes. We assess existing exterior coatings and recommend suitable preparation and painting based on the condition of your property.',
        },
    ],
    korumburra: [
        {
            question:
                'Do you paint traditional weatherboard homes in Korumburra?',
            answer:
                'Yes. We assess existing weatherboards and timber features before recommending appropriate preparation and exterior coatings.',
        },
        {
            question:
                'Can you provide painting services during home renovations in Korumburra?',
            answer:
                'Yes. We can coordinate painting with your renovation requirements, subject to surface readiness and the agreed project schedule.',
        },
    ],
};

export function getLocationFaqs(
    town: string,
    slug: string
): LocationFaq[] {
    return [
        commonFaqs[0],
        {
            question: `Do you offer free painting quotes in ${town}?`,
            answer: `Yes. Shaan Painting provides free, no-obligation on-site painting quotations throughout ${town}. Call 0451 644 200 to arrange an assessment.`,
        },
        commonFaqs[1],
        ...(localFaqs[slug] || []),
        commonFaqs[2],
    ];
}