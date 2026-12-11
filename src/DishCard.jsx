import './DishCard.css';

function DishCard({ dish, isCompact = false }) {
  return (
    <article className={isCompact ? 'dish-card dish-card--compact' : 'dish-card'}>
      <img className="dish-card__image" src={dish.image} alt={dish.alt} />
      <h3 className="dish-card__name">{dish.name}</h3>
      <p className="dish-card__description">{dish.description}</p>
    </article>
  );
}

export default DishCard;