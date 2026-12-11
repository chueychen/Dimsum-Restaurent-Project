import { useRef, useState } from 'react';
import ReservationForm from './ReservationForm';
import ReservationList from './ReservationList';
import ReservationDialog from './ReservationDialog';
import FaqAccordion from './FaqAccordion';
import './Reserve.css';

function Reserve({ reservations, onAddReservation }) {
  const [latestReservation, setLatestReservation] = useState(null);
  const dialogRef = useRef(null);
  const listHeadingRef = useRef(null);

  function handleSubmitted(reservation) {
    onAddReservation(reservation);
    setLatestReservation(reservation);
    dialogRef.current.showModal();
  }

  function closeDialog() {
    dialogRef.current.close();
  }

  function handleDialogClosed() {
    listHeadingRef.current.focus();
  }

  return (
    <div className="reserve">
      <section className="reserve__intro">
        <h1 className="reserve__title">Reserve a Table</h1>
        <p className="reserve__text">
          Book ahead for dim sum lunch or dinner. We seat parties of 1 to 20 guests.
        </p>
      </section>

      <div className="reserve__layout">
        <section className="reserve__form-card">
          <h2 className="reserve__form-title">Booking Details</h2>
          <ReservationForm onSubmitted={handleSubmitted} />
        </section>

        <div className="reserve__side">
          <ReservationList reservations={reservations} headingRef={listHeadingRef} />
          <FaqAccordion />
        </div>
      </div>

      <ReservationDialog
        dialogRef={dialogRef}
        reservation={latestReservation}
        onClose={closeDialog}
        onClosed={handleDialogClosed}
      />
    </div>
  );
}

export default Reserve;