'use client';

import { useState, type FormEvent } from 'react';

const IDLE = 'One email a month. Leave whenever.';
const DONE = "You're on the list. See you at the coin slot.";
const ERROR = "That email doesn't look right yet.";

/** The footer sign-up form. It only checks the field and shows a line: nothing is sent anywhere yet. */
export default function NewsletterForm() {
  const [status, setStatus] = useState(IDLE);
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const ok = form.checkValidity();
    setStatus(ok ? DONE : ERROR);
    if (ok) form.reset();
  };
  return (
    <form data-8b-placeholder="form" className="footer__form" action="#" data-form="newsletter" onSubmit={submit}>
      <label className="m-text-2 footer__label" htmlFor="news-email">Your email</label>
      {" "}
      <div className="footer__form-row">
        <input className="footer__input" id="news-email" name="email" type="email" autoComplete="email" placeholder="you@example.com" required />
        {" "}
        <button className="m-iconbtn-2" type="submit" aria-label="Sign up">
          <svg className="m-iconbtn__icon" viewBox="0 0 20 20" aria-hidden="true">
            <path d="M3 10h13M11 5l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.8" />
          </svg>
        </button>
      </div>
      <p className="m-text-2 footer__status" aria-live="polite" data-done={DONE} data-error={ERROR}>{status}</p>
    </form>
  );
}
