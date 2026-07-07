// Session 5 reference solution: a fourth item added for task 3.

export interface CardItem {
    title: string;
    subtitle?: string;
    description: string;
}

export const items: CardItem[] = [
    {
        title: 'Kyoto, Japan',
        subtitle: 'Already been',
        description: 'Temple-hopping in autumn; would happily go back tomorrow.',
    },
    {
        title: 'Lisbon, Portugal',
        subtitle: 'Booked for spring',
        description: 'Trams, custard tarts, and a long list of miradouros.',
    },
    {
        title: 'Banff, Canada',
        description: 'Still a daydream: turquoise lakes and very cold mornings.',
    },
    {
        title: 'Reykjavik, Iceland',
        subtitle: 'Someday',
        description: 'Northern lights, geothermal pools, and long June daylight.',
    },
];
