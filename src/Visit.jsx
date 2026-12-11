import VisitTabs from './VisitTabs';
import './Visit.css';

function Visit({ onNavigate }) {
  function handleReserveClick(event) {
    event.preventDefault();
    onNavigate('reserve');
  }

  return (
    <div className="visit">
      <section className="visit__intro">
        <h1 className="visit__title">Visit Us</h1>
        <p className="visit__text">
          Find our hours, directions, and parking details before you come in
          for dim sum.
        </p>
      </section>

      <VisitTabs />

      <section className="visit__reserve">
        <h2 className="visit__reserve-title">Coming with a Group?</h2>
        <p className="visit__text">
          Weekend lunch fills up fast. Save a table for up to 20 guests.
        </p>
        <a className="visit__reserve-link" href="#reserve" onClick={handleReserveClick}>
          Book Ahead on the Reserve Page
        </a>
      </section>
    </div>
  );
}

export default Visit;