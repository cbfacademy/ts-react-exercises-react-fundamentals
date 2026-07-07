import Card from './Card';
import { items } from './data';

// Session 5 reference solution: the four hand-written cards, the last one
// highlighted via the variant prop.
function App() {
    return (
        <div>
            <h1>Destination cards</h1>
            <Card item={items[0]} />
            <Card item={items[1]} />
            <Card item={items[2]} />
            <Card item={items[3]} variant="highlighted" />
        </div>
    );
}

export default App;
