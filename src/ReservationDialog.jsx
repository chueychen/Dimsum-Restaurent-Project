import { formatDate } from './formatDate';
import './ReservationDialog.css';

function ReservationDialog({ dialogRef, reservation, onClose, onClosed }) {
  return (
    <dialog
      ref={dialogRef}
      className="reservation-dialog"
      aria-labelledby="reservation-dialog-title"
      onClose={onClosed}
    >
      <button
        type="button"
        className="reservation-dialog__x"
        aria-label="Close"
        onClick={onClose}
      >
        ×
      </button>

      <h2 id="reservation-dialog-title" className="reservation-dialog__title">
        Your Table Is Booked!
      </h2>

      {reservation && (
        <p className="reservation-dialog__text">
          Thank you, {reservation.name}. We have a table for {reservation.partySize}{' '}
          {reservation.partySize === 1 ? 'guest' : 'guests'} on {formatDate(reservation.date)} at{' '}
          {reservation.time}.
        </p>
      )}

      <p className="reservation-dialog__text">
        You can find it under Your Reservations on this page.
      </p>

      <button type="button" className="reservation-dialog__close" onClick={onClose}>
        Close
      </button>
    </dialog>
  );
}

export default ReservationDialog;