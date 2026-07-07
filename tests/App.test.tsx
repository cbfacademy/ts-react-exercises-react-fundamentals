import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import App from '../src/App';

// Autograding for Session 5: React fundamentals.
// Tests render the whole <App /> and assert on observable output, so they do
// not care where the student puts their <Card> component. The four tests map
// to the four tasks:
//   1. render the three starter destinations (Card component + reuse)
//   2. render each destination's description
//   3. add a fourth item and card (four cards total)
//   4. highlight the last card via a variant prop
//
// The starter renders only the first destination by hand, so all four fail
// until the tasks are done.

const starterTitles = ['Kyoto, Japan', 'Lisbon, Portugal', 'Banff, Canada'];
const starterDescriptions = [
    'Temple-hopping in autumn; would happily go back tomorrow.',
    'Trams, custard tarts, and a long list of miradouros.',
    'Still a daydream: turquoise lakes and very cold mornings.',
];

describe('session 5: destination cards', () => {
    it('renders all three starter destinations by title', () => {
        render(<App />);
        for (const title of starterTitles) {
            expect(
                screen.getByRole('heading', { level: 2, name: title }),
            ).toBeInTheDocument();
        }
    });

    it('renders a description for each starter destination', () => {
        render(<App />);
        for (const description of starterDescriptions) {
            expect(screen.getByText(description)).toBeInTheDocument();
        }
    });

    it('renders four destination cards (a fourth was added)', () => {
        render(<App />);
        expect(screen.getAllByRole('heading', { level: 2 })).toHaveLength(4);
    });

    it('highlights exactly one card', () => {
        const { container } = render(<App />);
        expect(container.querySelectorAll('.card.highlighted')).toHaveLength(1);
    });
});
