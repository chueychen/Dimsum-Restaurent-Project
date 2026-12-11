import { DISHES } from './dishes';
import DishCard from './DishCard';
import heroImage from './assets/hero-image.jpg';
import ReservationList from './ReservationList';
import './Home.css';

const FEATURED_DISHES = DISHES.filter((dish) => dish.featured);

function Home({ onNavigate, reservations }) {
  function handleLinkClick(event, nextPage) {
    event.preventDefault();
    onNavigate(nextPage);
  }

  return (
    <div className="home">
      <section className="home__hero">
        <div className="home__hero-text">
          <h1 className="home__title">Handmade Cantonese Dim Sum</h1>
          <p className="home__intro">
            Fresh baskets from our kitchen every morning, hot tea on every table,
            and room for the whole family.
          </p>
          <a
            className="home__cta"
            href="#reserve"
            onClick={(event) => handleLinkClick(event, 'reserve')}
          >
            Reserve a Table
          </a>
        </div>
        <img
          className="home__hero-image"
          src={heroImage}
          alt="A collage of eight dim sum dishes, including chicken feet, har gow, siu mai, and lychee balls"
        />
      </section>

      {reservations.length > 0 && (
        <div className="home__reservations">
          <ReservationList reservations={reservations} />
        </div>
      )}

      <section className="home__section">
        <h2 className="home__section-title">Why Guests Keep Coming Back</h2>
        <ul className="home__highlights-list">
          <li className="home__highlight">
            <h3 className="home__highlight-title">Handmade Every Morning</h3>
            <p className="home__highlight-text">Every dish is wrapped and folded by our chefs each day, never frozen or factory-made.</p>
          </li>
          <li className="home__highlight">
            <h3 className="home__highlight-title">Tea for Every Table</h3>
            <p className="home__highlight-text">Choose from jasmine, oolong, and pu-erh, refilled as often as you like.</p>
          </li>
          <li className="home__highlight">
            <h3 className="home__highlight-title">Room for Every Gathering</h3>
            <p className="home__highlight-text">Round tables seat up to 20 guests, with private rooms for more intimate meals.</p>
          </li>
        </ul>
      </section>

      <section className="home__section home__favorites">
        <h2 className="home__section-title">Guest Favorites</h2>
        <ul className="home__favorites-list">
          {FEATURED_DISHES.map((dish) => (
            <li className="home__favorites-item" key={dish.id}>
              <DishCard dish={dish} />
            </li>
          ))}
        </ul>
        <a
          className="home__secondary-link"
          href="#menu"
          onClick={(event) => handleLinkClick(event, 'menu')}
        >
          Explore the Full Menu
        </a>
      </section>
    </div>
  );
}

export default Home;