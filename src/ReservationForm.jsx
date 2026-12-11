import { useState } from 'react';
import {
  getDateError,
  getEmailError,
  getNameError,
  getPartySizeError,
  getPhoneError,
  getTimeError,
  getTodayString,
} from './validate';
import './ReservationForm.css';

const TIMES = [
  '10:00 AM',
  '11:00 AM',
  '12:00 PM',
  '1:00 PM',
  '2:00 PM',
  '5:00 PM',
  '6:00 PM',
  '7:00 PM',
  '8:00 PM',
  '9:00 PM',
];

const INITIAL_VALUES = {
  name: '',
  email: '',
  phone: '',
  partySize: '',
  date: '',
  time: '',
  notes: '',
};

const INITIAL_ERRORS = {
  name: '',
  email: '',
  phone: '',
  partySize: '',
  date: '',
  time: '',
};

const validators = {
  name: getNameError,
  email: getEmailError,
  phone: getPhoneError,
  partySize: getPartySizeError,
  date: getDateError,
  time: getTimeError,
};

function ReservationForm({ onSubmitted }) {
  const [values, setValues] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState(INITIAL_ERRORS);

  function handleChange(event) {
    const { name, value } = event.target;
    setValues({ ...values, [name]: value });

    if (errors[name]) {
      setErrors({ ...errors, [name]: validators[name](value) });
    }
  }

  function handleBlur(event) {
    const { name, value } = event.target;
    setErrors({ ...errors, [name]: validators[name](value) });
  }

  function handleSubmit(event) {
    event.preventDefault();

    const newErrors = {};
    Object.keys(validators).forEach((field) => {
      newErrors[field] = validators[field](values[field]);
    });
    setErrors(newErrors);

    const firstErrorField = Object.keys(newErrors).find((field) => newErrors[field] !== '');
    if (firstErrorField) {
      event.target.elements[firstErrorField].focus();
      return;
    }

    onSubmitted({
      name: values.name.trim(),
      email: values.email.trim(),
      phone: values.phone.trim(),
      partySize: Number(values.partySize.trim()),
      date: values.date,
      time: values.time,
      notes: values.notes.trim(),
    });
    setValues(INITIAL_VALUES);
  }

  function getInputClass(field) {
    return errors[field]
      ? 'reservation-form__input reservation-form__input--invalid'
      : 'reservation-form__input';
  }

  return (
    <form className="reservation-form" noValidate onSubmit={handleSubmit}>
      <div className="reservation-form__field">
        <label className="reservation-form__label" htmlFor="reservation-name">
          Full Name (Required)
        </label>
        <input
          id="reservation-name"
          className={getInputClass('name')}
          type="text"
          name="name"
          autoComplete="name"
          value={values.name}
          onChange={handleChange}
          onBlur={handleBlur}
          required
          aria-invalid={!!errors.name}
          aria-describedby="reservation-name-error"
        />
        <p id="reservation-name-error" className="reservation-form__error" aria-live="polite">
          {errors.name}
        </p>
      </div>

      <div className="reservation-form__field">
        <label className="reservation-form__label" htmlFor="reservation-email">
          Email (Required)
        </label>
        <p id="reservation-email-hint" className="reservation-form__hint">
          Format: name@example.com
        </p>
        <input
          id="reservation-email"
          className={getInputClass('email')}
          type="email"
          name="email"
          autoComplete="email"
          value={values.email}
          onChange={handleChange}
          onBlur={handleBlur}
          required
          aria-invalid={!!errors.email}
          aria-describedby="reservation-email-hint reservation-email-error"
        />
        <p id="reservation-email-error" className="reservation-form__error" aria-live="polite">
          {errors.email}
        </p>
      </div>

      <div className="reservation-form__field">
        <label className="reservation-form__label" htmlFor="reservation-phone">
          Phone Number (Optional)
        </label>
        <p id="reservation-phone-hint" className="reservation-form__hint">
          7 to 15 digits. Country codes, spaces, dashes, and parentheses are fine. We will text you when your table is ready.
        </p>
        <input
          id="reservation-phone"
          className={getInputClass('phone')}
          type="tel"
          name="phone"
          autoComplete="tel"
          value={values.phone}
          onChange={handleChange}
          onBlur={handleBlur}
          aria-invalid={!!errors.phone}
          aria-describedby="reservation-phone-hint reservation-phone-error"
        />
        <p id="reservation-phone-error" className="reservation-form__error" aria-live="polite">
          {errors.phone}
        </p>
      </div>

      <div className="reservation-form__field">
        <label className="reservation-form__label" htmlFor="reservation-party-size">
          Party Size (Required)
        </label>
        <p id="reservation-party-size-hint" className="reservation-form__hint">
          A whole number from 1 to 20
        </p>
        <input
          id="reservation-party-size"
          className={getInputClass('partySize')}
          type="text"
          inputMode="numeric"
          name="partySize"
          value={values.partySize}
          onChange={handleChange}
          onBlur={handleBlur}
          required
          aria-invalid={!!errors.partySize}
          aria-describedby="reservation-party-size-hint reservation-party-size-error"
        />
        <p id="reservation-party-size-error" className="reservation-form__error" aria-live="polite">
          {errors.partySize}
        </p>
      </div>

      <div className="reservation-form__field">
        <label className="reservation-form__label" htmlFor="reservation-date">
          Date (Required)
        </label>
        <input
          id="reservation-date"
          className={getInputClass('date')}
          type="date"
          name="date"
          min={getTodayString()}
          value={values.date}
          onChange={handleChange}
          onBlur={handleBlur}
          required
          aria-invalid={!!errors.date}
          aria-describedby="reservation-date-error"
        />
        <p id="reservation-date-error" className="reservation-form__error" aria-live="polite">
          {errors.date}
        </p>
      </div>

      <div className="reservation-form__field">
        <label className="reservation-form__label" htmlFor="reservation-time">
          Time (Required)
        </label>
        <p id="reservation-time-hint" className="reservation-form__hint">
          Lunch from 10:00 AM to 2:00 PM, dinner from 5:00 PM to 9:00 PM
        </p>
        <select
          id="reservation-time"
          className={getInputClass('time')}
          name="time"
          value={values.time}
          onChange={handleChange}
          onBlur={handleBlur}
          required
          aria-invalid={!!errors.time}
          aria-describedby="reservation-time-hint reservation-time-error"
        >
          <option value="">Choose a time</option>
          {TIMES.map((time) => (
            <option key={time} value={time}>{time}</option>
          ))}
        </select>
        <p id="reservation-time-error" className="reservation-form__error" aria-live="polite">
          {errors.time}
        </p>
      </div>

      <div className="reservation-form__field">
        <label className="reservation-form__label" htmlFor="reservation-notes">
          Special Requests (Optional)
        </label>
        <p id="reservation-notes-hint" className="reservation-form__hint">
          e.g., high chair, birthday celebration, quiet table
        </p>
        <textarea
          id="reservation-notes"
          className="reservation-form__input reservation-form__input--textarea"
          name="notes"
          rows="3"
          value={values.notes}
          onChange={handleChange}
          aria-describedby="reservation-notes-hint"
        />
      </div>

      <button type="submit" className="reservation-form__submit">Book My Table</button>
    </form>
  );
}

export default ReservationForm;