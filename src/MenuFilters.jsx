import { useId } from 'react';
import { CATEGORIES } from './dishes';
import './MenuFilters.css';

function MenuFilters({ searchText, category, onSearchChange, onCategoryChange }) {
  const id = useId();
  const searchId = `${id}-search`;

  return (
    <div className="menu-filters">
      <div className="menu-filters__search">
        <label className="menu-filters__label" htmlFor={searchId}>
          Search by dish name
        </label>
        <input
          className="menu-filters__input"
          id={searchId}
          type="search"
          value={searchText}
          onChange={(event) => onSearchChange(event.target.value)}
        />
      </div>

      <fieldset className="menu-filters__categories">
        <legend className="menu-filters__legend">Filter by category</legend>
        <div className="menu-filters__options">
          {CATEGORIES.map((item) => {
            const optionId = `${id}-${item.id}`;
            const isSelected = category === item.id;

            return (
              <div
                className={isSelected ? 'menu-filters__option menu-filters__option--selected' : 'menu-filters__option'}
                key={item.id}
              >
                <input
                  className="menu-filters__radio"
                  type="radio"
                  id={optionId}
                  name="category"
                  value={item.id}
                  checked={isSelected}
                  onChange={() => onCategoryChange(item.id)}
                />
                <label className="menu-filters__option-label" htmlFor={optionId}>
                  {item.label}
                </label>
              </div>
            );
          })}
        </div>
      </fieldset>
    </div>
  );
}

export default MenuFilters;