import type { CSSProperties } from 'react';

/** private-hire: three hire options with prices beside a framed party photo */
export default function Hire() {
  return (
    <section id="hire" data-8b-section="private-hire" aria-labelledby="hire-title">
      <div className="hire__grid">
        <div className="hire__copy">
          <h2 className="m-text-4" id="hire-title">Have the arches to yourselves</h2>
          <p className="m-text">Birthdays, leaving dos, launches and one memorable wedding. We set the machines to free play, the bar pours what you choose and the playlist is yours.</p>
          <ul className="hire__options" data-8b-items=":scope > li">
            <li data-8b-motion="rowslide">
              <h3 className="m-text-5">A booth for eight</h3>
              <p className="m-text-2">Two hours, a coin cup each · from £120</p>
            </li>
            <li data-8b-motion="rowslide" style={{ '--motion-side': "1" } as CSSProperties}>
              <h3 className="m-text-5">The back arch</h3>
              <p className="m-text-2">Up to forty guests, twelve machines · from £650</p>
            </li>
            <li data-8b-motion="rowslide">
              <h3 className="m-text-5">The whole floor</h3>
              <p className="m-text-2">Up to 160 guests, everything on free play · from £2,400</p>
            </li>
          </ul>
          {" "}
          <a className="m-btn" href="#visit">
            <span className="m-btn__label">Ask about a date</span>
          </a>
        </div>
        <figure className="m-frame-3 hire__photo">
          <img className="m-frame__img" src="https://images.unsplash.com/photo-1785123550437-aaae0311cde5?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTB8fGZyaWVuZHMlMjBwbGF5aW5nJTIwYXJjYWRlJTIwZ2FtZXN8ZW58MXwwfHx8MTc5MTQ3NDczNHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=840&amp;q=60" alt="A group gathered round a games console at a party" width="5184" height="3456" loading="lazy" />
          {" "}
          <figcaption className="m-frame__tab m-text-5" data-8b-motion="tabdrop">Free play, your playlist</figcaption>
        </figure>
      </div>
    </section>
  );
}
