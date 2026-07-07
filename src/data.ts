// The starter data for the independent exercise. Task 3 asks you to add a
// fourth item here.

export interface CardItem {
    title: string;
    subtitle?: string;
    description: string;
}

export const items: CardItem[] = [
    {
        title: 'Kyoto, Japan',
        subtitle: 'Already been',
        description:
            'Temple-hopping in autumn; would happily go back tomorrow.',
    },
    {
        title: 'Lisbon, Portugal',
        subtitle: 'Booked for spring',
        description: 'Trams, custard tarts, and a long list of miradouros.',
    },
    {
        title: 'Banff, Canada',
        description:
            'Still a daydream: turquoise lakes and very cold mornings.',
    },
];
