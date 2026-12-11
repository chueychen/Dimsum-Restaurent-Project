import Nav from './Nav';
import './Header.css';

function Header({ page, onNavigate }) {
  return (
    <header className="header">
      <p className="header__logo">
        <img
          className="header__logo-image"
          src={`${import.meta.env.BASE_URL}favicon.svg`}
          alt=""
        />
        Dim Sum Family
      </p>
      <Nav page={page} onNavigate={onNavigate} />
    </header>
  );
}

export default Header;