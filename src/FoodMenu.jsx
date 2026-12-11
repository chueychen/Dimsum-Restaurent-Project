import { useState } from 'react';
import { CATEGORIES, DISHES } from './dishes';
import MenuFilters from './MenuFilters';
import DishCard from './DishCard';
import './FoodMenu.css';

function FoodMenu() {
  const [searchText, setSearchText] = useState('');
  const [category, setCategory] = useState('all');

  const query = searchText.trim().toLowerCase();

  const filteredDishes = DISHES.filter((dish) => {
    const matchesCategory = category === 'all' || dish.category === category;
    const matchesSearch = dish.name.toLowerCase().includes(query);
    return matchesCategory && matchesSearch;
  });

  const categoryLabel = CATEGORIES.find((item) => item.id === category).label;
  const resultsTitle = category === 'all' ? 'All Dishes' : categoryLabel;

  let statusMessage = `Showing ${filteredDishes.length} of ${DISHES.length} dishes`;

  if (filteredDishes.length === 0) {
    statusMessage = category === 'all'
      ? `No dishes match "${searchText.trim()}". Try another name.`
      : `No dishes match "${searchText.trim()}" in ${categoryLabel}. Try another name or choose All.`;
  }

  return (
    <div className="food-menu">
      <section className="food-menu__intro">
        <h1 className="food-menu__title">Our Menu</h1>
        <p className="food-menu__text">
          Every basket is made by hand each morning. Search by name or choose
          a category to find your favorites.
        </p>
      </section>

      <MenuFilters
        searchText={searchText}
        category={category}
        onSearchChange={setSearchText}
        onCategoryChange={setCategory}
      />

      <section className="food-menu__results">
        <h2 className="food-menu__results-title">{resultsTitle}</h2>
        <p className="food-menu__status" role="status">{statusMessage}</p>

        {filteredDishes.length > 0 && (
          <ul className="food-menu__list">
            {filteredDishes.map((dish) => (
              <li className="food-menu__item" key={dish.id}>
                <DishCard dish={dish} isCompact />
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}

export default FoodMenu;