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