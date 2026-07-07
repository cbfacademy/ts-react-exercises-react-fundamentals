# Session 5: React fundamentals

**What you are practising:** building your first typed React component in a real Vite project: JSX, functional components, and props typed with interfaces.

## Setup

Accept the assignment, clone **your** repository, then install once:

```bash
npm install
```

## Run

```bash
npm run dev
```

Open the URL it prints (usually `http://localhost:5173`) and leave the server running; the page updates as you save. `npm run typecheck` runs the compiler on its own when you want a clean yes or no.

## What is in the starter

- `src/data.ts`: a typed array of three destination items.
- `src/App.tsx`: placeholder JSX with one card written out by hand, plus TODO comments matching the tasks below.
- `src/index.css`: styling is already done. A `.card` class and a `.card.highlighted` variant are waiting for you.

## Your task

1. Create a typed `<Card>` component in its own file.
2. Render a card for each of the three items in the data array (no `map` yet; three manual renders is fine).
3. Add a fourth item to the data and a fourth card by hand.
4. Add an optional `variant` prop to `<Card>` with a literal union type (`'default' | 'highlighted'`) and render the last card as highlighted. The literal union is Session 2's tool; the `.card.highlighted` CSS class is waiting in `index.css`.

## Stretch goals

- Extract a `<CardList>` component that takes the array of items and renders the cards (a forward reference to Session 6's list rendering; see how far you get without `map`).
- Type a `footer` prop on `<Card>` that accepts any React content.
- What error does TypeScript give if you pass `variant='purple'`? Is that the error you expected?

## Done when

All four items render through your `<Card>` component, the last card is visibly highlighted, `npm run typecheck` passes, and your work is committed and pushed.

## How your work is graded

Every push runs two GitHub Actions checks:

- **Type check** — runs `tsc -b` on your project under the course's strict settings.
- **Autograding** — renders your `<App />` with React Testing Library and checks the four tasks (all four destinations render, and exactly one card is highlighted), plus an automated code-quality review. Keep the destination titles and descriptions from `src/data.ts` intact so the grader can find them.
