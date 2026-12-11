/** league: copy and a join button beside a six-row high-score board that sorts itself into rank order (animation: scene:league-sort) */
export default function League() {
  return (
    <section id="league" data-8b-section="league" aria-labelledby="league-title">
      <div className="league__grid">
        <div className="league__copy">
          <h2 className="m-text-4" id="league-title">Your initials on the board by Sunday</h2>
          <p className="m-text">Every Thursday from eight: five machines, three tries each, one board. The top six stay up until somebody beats them, and the season's champion drinks free for a month.</p>
          {" "}
          <a className="m-btn" href="#visit">
            <span className="m-btn__label">Join on Thursday</span>
          </a>
          {" "}
          <figure className="league__print">
            <img src="https://images.unsplash.com/photo-1759171053096-e7dbe7c36eb6?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8YXJjYWRlJTIwZ2FtZSUyMHBsYXllciUyMGZhY2UlMjBsaXR8ZW58MXwwfHx8MTc5MTQ3NDcyOHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=410&amp;q=60" alt="Arcade cabinets glowing in a dark room" width="5472" height="3648" loading="lazy" />
          </figure>
        </div>
        <div className="league__board">
          <p className="league__badge m-text-2">House record since 2021</p>
          <ol className="league__rows" data-8b-items=":scope > li">
            <li className="league__row">
              <span className="league__rank m-text-2">1</span>
              <span className="league__initials m-text-5">KAT</span>
              <span className="league__game m-text-2">Starfall Deluxe</span>
              <span className="league__score m-text-5">2,914,600</span>
            </li>
            <li className="league__row">
              <span className="league__rank m-text-2">2</span>
              <span className="league__initials m-text-5">DEV</span>
              <span className="league__game m-text-2">Neon Derby</span>
              <span className="league__score m-text-5">2,406,150</span>
            </li>
            <li className="league__row">
              <span className="league__rank m-text-2">3</span>
              <span className="league__initials m-text-5">MOR</span>
              <span className="league__game m-text-2">Orbit Alley</span>
              <span className="league__score m-text-5">1,988,020</span>
            </li>
            <li className="league__row">
              <span className="league__rank m-text-2">4</span>
              <span className="league__initials m-text-5">JJB</span>
              <span className="league__game m-text-2">Brick Baron</span>
              <span className="league__score m-text-5">1,471,300</span>
            </li>
            <li className="league__row">
              <span className="league__rank m-text-2">5</span>
              <span className="league__initials m-text-5">PRI</span>
              <span className="league__game m-text-2">Turbo Tide</span>
              <span className="league__score m-text-5">1,202,775</span>
            </li>
            <li className="league__row">
              <span className="league__rank m-text-2">6</span>
              <span className="league__initials m-text-5">ODS</span>
              <span className="league__game m-text-2">Dragon Hall</span>
              <span className="league__score m-text-5">986,440</span>
            </li>
          </ol>
          <p className="m-text-2 league__note">Updated after every league night. Round three closes at 11pm tonight.</p>
        </div>
      </div>
    </section>
  );
}
