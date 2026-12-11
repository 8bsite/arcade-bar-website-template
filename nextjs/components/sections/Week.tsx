import type { CSSProperties } from 'react';

/** events: a featured event card with a Tonight tab and three dated event rows with thumbnails */
export default function Week() {
  return (
    <section id="week" data-8b-section="events" aria-labelledby="week-title">
      <div className="week__head">
        <h2 className="m-text-4" id="week-title">This week under the arches</h2>
        {" "}
        <a className="m-btn" href="#visit">
          <span className="m-btn__label">Book for a night</span>
          <svg className="m-btn__icon" viewBox="0 0 12 12" aria-hidden="true">
            <path d="M2.5 9.5 9.5 2.5M4 2.5h5.5V8" fill="none" stroke="currentColor" strokeWidth="1.6" />
          </svg>
        </a>
      </div>
      <div className="week__grid">
        <figure className="m-frame-5 week__feature">
          <img className="m-frame__img" src="https://images.unsplash.com/photo-1761493251925-f8c918b1d3e9?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTF8fGZyaWVuZHMlMjBwbGF5aW5nJTIwYXJjYWRlJTIwZ2FtZXN8ZW58MXwwfHx8MTc5MTQ3NDczNHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1060&amp;q=60" alt="A woman smiling down at the glowing screen of an arcade cabinet" width="5984" height="3989" loading="lazy" />
          {" "}
          <p className="m-frame__tab week__flag m-text-2" data-8b-motion="tabdrop">
            <time dateTime="2026-10-08T20:00">Tonight · from 8pm</time>
          </p>
          <figcaption className="m-frame__tab m-frame__tab--corner week__feature-tab">
            <span className="m-text-5">High-score league, round three</span>
            {" "}
            <span className="m-text-2">Five machines, three tries, one board. Walk-ins sign up at the bar until 7.45.</span>
          </figcaption>
        </figure>
        <ul className="week__list" data-8b-items=":scope > li">
          <li data-8b-motion="rowslide">
            <a className="week__row" href="#visit">
              {" "}
              <img className="week__thumb" src="https://images.unsplash.com/photo-1642433706033-82b795d91fe3?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTN8fGRqJTIwdmlueWwlMjBwYXJ0eXxlbnwxfDB8fHwxNzkxNDc0NzY3fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=210&amp;q=60" alt="A selector at the decks in front of a dancing crowd" width="6240" height="4160" loading="lazy" />
              {" "}
              <span className="week__text">
                <span className="m-text-2">
                  <time dateTime="2026-10-09T21:00">Fri 9 Oct · 9pm</time>
                </span>
                <span className="m-text-5">Synth night with the house selector</span>
              </span>
              {" "}
            </a>
          </li>
          <li data-8b-motion="rowslide" style={{ '--motion-side': "1" } as CSSProperties}>
            <a className="week__row" href="#visit">
              {" "}
              <img className="week__thumb" src="https://images.unsplash.com/photo-1786989906324-2255afc13c66?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OXx8ZnJpZW5kcyUyMHBsYXlpbmclMjBhcmNhZGUlMjBnYW1lc3xlbnwxfDB8fHwxNzkxNDc0NzM0fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=200&amp;q=60" alt="Two friends playing pinball side by side in a dim room" width="6316" height="4211" loading="lazy" />
              {" "}
              <span className="week__text">
                <span className="m-text-2">
                  <time dateTime="2026-10-10T14:00">Sat 10 Oct · 2pm</time>
                </span>
                <span className="m-text-5">Pinball doubles, walk-ins welcome</span>
              </span>
              {" "}
            </a>
          </li>
          <li data-8b-motion="rowslide">
            <a className="week__row" href="#visit">
              {" "}
              <img className="week__thumb" src="https://images.unsplash.com/photo-1681641095463-b4d3693a0ee3?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8ZnJpZW5kcyUyMGxhdWdoaW5nJTIwYmFyJTIwbmlnaHR8ZW58MXwwfHx8MTc5MTQ3NDc2Mnww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=210&amp;q=60" alt="Friends laughing round a table of drinks" width="7087" height="4724" loading="lazy" />
              {" "}
              <span className="week__text">
                <span className="m-text-2">
                  <time dateTime="2026-10-11T18:00">Sun 11 Oct · 6pm</time>
                </span>
                <span className="m-text-5">Two-player quiz, answers on the buzzer</span>
              </span>
              {" "}
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}
