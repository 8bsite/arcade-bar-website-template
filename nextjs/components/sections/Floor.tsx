/** features: dark rounded panel with the h1, a short intro, two actions and four framed room cards that stack as you scroll (animation: scene:floor-stack) */
export default function Floor() {
  return (
    <section id="floor" data-8b-section="features" aria-labelledby="floor-title">
      <div className="floor__panel">
        <div className="floor__head">
          <h1 className="m-text-3" id="floor-title">What's on the floor</h1>
          <p className="m-text floor__intro">Four rooms under two arches. Walk in, take a cup of coins from the bar and play anything that's lit.</p>
          <div className="floor__cta">
            <a className="m-btn-2" href="#visit">
              <span className="m-btn__label">Book a booth</span>
              <svg className="m-btn__icon" viewBox="0 0 12 12" aria-hidden="true">
                <path d="M2.5 9.5 9.5 2.5M4 2.5h5.5V8" fill="none" stroke="currentColor" strokeWidth="1.6" />
              </svg>
            </a>
            <a className="m-link" href="#week">This week</a>
          </div>
        </div>
        <div className="floor__backdrop" aria-hidden="true">
          <span className="floor__band" />
          <span className="floor__band" />
          <span className="floor__band" />
        </div>
        <ol className="floor__stack" data-8b-items=":scope > li">
          <li className="floor__item">
            <figure className="m-frame-2 floor__card">
              <img fetchPriority="high" className="m-frame__img" src="https://images.unsplash.com/photo-1699413157949-2a4c56378065?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTN8fGFyY2FkZSUyMGNhYmluZXRzJTIwcm93fGVufDF8MHx8fDE3OTE0NzQ3MzB8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=990&amp;q=60" alt="A row of upright arcade cabinets glowing red and blue in a dark room" width="5818" height="3871" />
              {" "}
              <p className="m-frame__tab m-frame__tab--bottom m-text-2">Thirty uprights from 1979 to 1999: shooters, racers, fighters and one stubborn maze.</p>
              <figcaption className="m-frame__tab m-text-5">The uprights</figcaption>
            </figure>
          </li>
          <li className="floor__item">
            <figure className="m-frame-4 floor__card">
              <img className="m-frame__img" src="https://images.unsplash.com/photo-1692554987643-2fb74a4fdccb?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8cGluYmFsbCUyMG1hY2hpbmV8ZW58MXwwfHx8MTc5MTQ3NDczMXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=880&amp;q=60" alt="Close-up of a lit pinball playfield with bumpers and ramps" width="4032" height="3024" loading="lazy" />
              {" "}
              <p className="m-frame__tab m-frame__tab--bottom m-text-2">Twelve tables on the pinball row, levelled every Monday, rubbers changed every month.</p>
              <figcaption className="m-frame__tab m-text-5">Pinball row</figcaption>
            </figure>
          </li>
          <li className="floor__item">
            <figure className="m-frame-3 floor__card">
              <img className="m-frame__img" src="https://images.unsplash.com/photo-1780328344434-0bdd5d7a84da?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8Y29ja3RhaWwlMjBiYXIlMjBuZW9ufGVufDF8MHx8fDE3OTE0NzQ3MzJ8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=960&amp;q=60" alt="A bar counter lit from below, shelves of bottles glowing behind it" width="4653" height="3200" loading="lazy" />
              {" "}
              <p className="m-frame__tab m-frame__tab--bottom m-text-2">Fourteen metres of bar with a ledge for your drink beside every machine.</p>
              <figcaption className="m-frame__tab m-text-5">The long bar</figcaption>
            </figure>
          </li>
          <li className="floor__item">
            <figure className="m-frame floor__card">
              <img className="m-frame__img" src="https://images.unsplash.com/photo-1786989906332-775bbf6c918b?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTV8fHJldHJvJTIwYXJjYWRlJTIwYmFyfGVufDF8MHx8fDE3OTE0NzQ3MzV8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=990&amp;q=60" alt="Players side by side at racing cabinets in a dim neon arcade" width="7008" height="4672" loading="lazy" />
              {" "}
              <p className="m-frame__tab m-frame__tab--bottom m-text-2">Thursdays from eight: five machines, three tries each and a board that remembers.</p>
              <figcaption className="m-frame__tab m-text-5">League nights</figcaption>
            </figure>
          </li>
        </ol>
      </div>
    </section>
  );
}
