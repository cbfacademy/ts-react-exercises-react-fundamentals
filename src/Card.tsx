import type { CardItem } from './data';

type CardVariant = 'default' | 'highlighted';

interface CardProps {
    item: CardItem;
    variant?: CardVariant;
}

function Card({ item, variant = 'default' }: CardProps) {
    const className = variant === 'highlighted' ? 'card highlighted' : 'card';
    return (
        <div className={className}>
            <h2>{item.title}</h2>
            {item.subtitle && <p>{item.subtitle}</p>}
            <p>{item.description}</p>
        </div>
    );
}

export default Card;
