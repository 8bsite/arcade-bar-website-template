import type { CSSProperties } from 'react';

/** about: tall portrait in a yellow frame, the owners' story in a blue panel, social links and three loose prints (animation: scene:crew-prints) */
export default function Crew() {
  return (
    <section id="crew" data-8b-section="about" aria-labelledby="crew-title">
      <div className="crew__grid">
        <figure className="m-frame-2 crew__portrait">
          <div className="m-frame__clip">
            <img className="m-frame__img crew__img" src="https://images.unsplash.com/photo-1632995561688-d382b4c5c735?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8YmFydGVuZGVyJTIwcG9ydHJhaXR8ZW58MXwxfHx8MTc5MTQ0MDUxNXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=790&amp;q=60" alt="A bartender grinning as he stirs a drink at a red-walled bar" width="4266" height="6398" loading="lazy" />
          </div>
          <figcaption className="m-frame__tab m-frame__tab--corner crew__tab m-text-5">Behind the bar</figcaption>
        </figure>
        <div className="crew__panel">
          <h2 className="m-text-4" id="crew-title">We're Ailsa and Dev. We fixed our first cabinet on a kitchen table in Partick.</h2>
          <div className="crew__story">
            <p className="m-text">Quarter Moon opened in 2019 under two railway arches with eleven machines bought from a seaside arcade that was closing for good.</p>
            <p className="m-text">Now the floor holds forty-two, the long bar pours till two and the back room rebuilds whatever the league breaks. Same rule as night one: if it's lit, it plays.</p>
          </div>
          <div className="crew__actions">
            <a className="m-btn" href="#rules">
              <span className="m-btn__label">Our house rule</span>
            </a>
            {" "}
            <a className="m-btn-2" href="#hire">
              <span className="m-btn__label">Hire the arches</span>
            </a>
          </div>
          <div className="crew__foot">
            <div className="crew__social">
              <p className="m-text-2">Find us elsewhere</p>
              <ul className="crew__links">
                <li>
                  <a data-8b-placeholder="social" className="m-link" href="https://www.instagram.com/">Instagram</a>
                </li>
                <li>
                  <a data-8b-placeholder="social" className="m-link" href="https://www.tiktok.com/">TikTok</a>
                </li>
                <li>
                  <a data-8b-placeholder="social" className="m-link" href="https://www.youtube.com/">YouTube</a>
                </li>
              </ul>
            </div>
            <div className="crew__prints" data-8b-items=":scope > figure" data-8b-fixed="3">
              <figure className="crew__print" style={{ '--crew-figure-crew-print-rotate-from': "2deg", '--crew-figure-crew-print-rotate-to': "-8deg" } as CSSProperties}>
                <img src="https://images.unsplash.com/photo-1578004612790-5c32842373b1?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8YmFydGVuZGVyJTIwcG9ydHJhaXR8ZW58MXwxfHx8MTc5MTQ0MDUxNXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=160&amp;q=60" alt="Dev shaking a cocktail behind the bar" width="5304" height="7952" loading="lazy" />
              </figure>
              <figure className="crew__print" style={{ '--crew-figure-crew-print-rotate-from': "0deg", '--crew-figure-crew-print-rotate-to': "4deg" } as CSSProperties}>
                <img src="https://images.unsplash.com/photo-1672638219074-c250c547810a?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OXx8d29tYW4lMjBwb3J0cmFpdCUyMG5lb24lMjBsaWdodHxlbnwxfDF8fHwxNzkxNDc0NzY2fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=160&amp;q=60" alt="A regular in sunglasses and a scarf" width="3309" height="4963" loading="lazy" />
              </figure>
              <figure className="crew__print" style={{ '--crew-figure-crew-print-rotate-from': "-2deg", '--crew-figure-crew-print-rotate-to': "11deg" } as CSSProperties}>
                <img src="https://images.unsplash.com/photo-1632995561223-6b69f855b014?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8YmFydGVuZGVyJTIwcG9ydHJhaXR8ZW58MXwxfHx8MTc5MTQ0MDUxNXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=160&amp;q=60" alt="A regular on the phone at the end of the bar" width="2133" height="3199" loading="lazy" />
              </figure>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
