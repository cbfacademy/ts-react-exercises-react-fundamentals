import { items } from './data';

// Your tasks (Session 5, Part 7):
//
// TODO 1: Create a typed <Card> component in its own file and use it in
//         place of the hand-written markup below.
// TODO 2: Render a card for each of the three items in src/data.ts
//         (no map yet; three manual renders is fine).
// TODO 3: Add a fourth item to the data and a fourth card by hand.
// TODO 4: Add an optional variant prop to <Card> with a literal union type
//         ('default' | 'highlighted') and render the last card as
//         highlighted. The .card.highlighted class is ready in index.css.

function App() {
    return (
        <div>
            <h1>Destination cards</h1>
            {/* A placeholder card, written out by hand. Once your <Card>
                component exists, this markup is exactly what it should
                replace. */}
            <div className="card">
                <h2>{items[0].title}</h2>
                <p>{items[0].subtitle}</p>
                <p>{items[0].description}</p>
            </div>
        </div>
    );
}

export default App;
