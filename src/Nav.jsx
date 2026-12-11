import { useState } from 'react';
import './Nav.css';

const LINKS = [
  { page: 'home', label: 'Home' },
  { page: 'menu', label: 'Our Menu' },
  { page: 'big-four', label: 'The Big Four' },
  { page: 'visit', label: 'Visit Us' },
  { page: 'reserve', label: 'Reserve' },
];

function Nav({ page, onNavigate }) {
  const [isOpen, setIsOpen] = useState(false);

  function handleToggleClick() {
    setIsOpen((current) => !current);
  }

  function handleLinkClick(event, nextPage) {
    event.preventDefault();
    setIsOpen(false);
    onNavigate(nextPage);
  }

  return (
    <nav className="nav" aria-label="Main">
      <button
        className="nav__toggle"
        type="button"
        aria-expanded={isOpen}
        aria-controls="nav-list"
        onClick={handleToggleClick}
      >
        <span className="nav__toggle-icon" aria-hidden="true">☰</span>
        Menu
      </button>

      <ul
        id="nav-list"
        className={isOpen ? 'nav__list nav__list--open' : 'nav__list'}
      >
        {LINKS.map((link) => {
          const isCurrent = page === link.page;

          return (
            <li className="nav__item" key={link.page}>
              <a
                className={isCurrent ? 'nav__link nav__link--active' : 'nav__link'}
                href={`#${link.page}`}
                aria-current={isCurrent ? 'page' : undefined}
                onClick={(event) => handleLinkClick(event, link.page)}
              >
                {link.label}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

export default Nav;