'use client';

import { useState, type FormEvent } from 'react';

const IDLE = 'We hold booths for twenty minutes past the time.';
const DONE = "Thanks, we'll confirm your booth by email within a day.";
const ERROR = 'Please fill in your name, email and date.';

/** The booth booking form. It only checks the fields and shows a line: nothing is sent anywhere yet. */
export default function BookingForm() {
  const [status, setStatus] = useState(IDLE);
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const ok = form.checkValidity();
    setStatus(ok ? DONE : ERROR);
    if (ok) form.reset();
  };
  return (
    <form data-8b-placeholder="form" className="visit__form" action="#" data-form="booking" onSubmit={submit}>
      <h3 className="m-text-5 visit__form-title">Book a booth</h3>
      <div className="visit__fields">
        <label className="m-field">
          <span className="m-field__label">Your name</span>
          <input className="m-field__input" name="name" type="text" autoComplete="name" required />
        </label>
        {" "}
        <label className="m-field">
          <span className="m-field__label">Email</span>
          <input className="m-field__input" name="email" type="email" autoComplete="email" required />
        </label>
        {" "}
        <label className="m-field">
          <span className="m-field__label">Date</span>
          <input className="m-field__input" name="date" type="date" required />
        </label>
        {" "}
        <label className="m-field">
          <span className="m-field__label">How many of you</span>
          <select className="m-field__input" name="party">
            <option>2 to 4</option>
            <option>5 to 8</option>
            <option>9 to 16</option>
            <option>More than 16</option>
          </select>
        </label>
        {" "}
        <label className="m-field visit__note">
          <span className="m-field__label">Anything we should know</span>
          <textarea className="m-field__input" name="note" rows={3} />
        </label>
      </div>
      <div className="visit__submit">
        <button className="m-btn" type="submit">
          <span className="m-btn__label">Send the booking</span>
        </button>
        {" "}
        <p className="m-text-2 visit__status" aria-live="polite" data-done={DONE} data-error={ERROR}>{status}</p>
      </div>
    </form>
  );
}
