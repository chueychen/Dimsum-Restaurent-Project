import { formatDate } from './formatDate';
import './ReservationList.css';

function ReservationList({ reservations, headingRef }) {
  return (
    <section className="reservation-list">
      <h2 className="reservation-list__title" ref={headingRef} tabIndex={-1}>
        Your Reservations
      </h2>
      {reservations.length === 0 ? (
        <p className="reservation-list__empty">
          No reservations yet. Your booking will appear here after you submit the form.
        </p>
      ) : (
        <ul className="reservation-list__items">
          {reservations.map((reservation) => (
            <li className="reservation-list__item" key={reservation.id}>
              <p className="reservation-list__name">{reservation.name}</p>
              <p className="reservation-list__detail">
                {formatDate(reservation.date)} at {reservation.time}
              </p>
              <p className="reservation-list__detail">Party of {reservation.partySize}</p>
              {reservation.notes && (
                <p className="reservation-list__notes">Special requests: {reservation.notes}</p>
              )}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default ReservationList;