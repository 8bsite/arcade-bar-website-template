import type { CSSProperties } from 'react';
import NewsletterForm from '@/components/ui/NewsletterForm';

/** footer: big wordmark, email sign-up with a photo, a dark card with a blurb, three link columns and the base line (animation: scene:footer-mark) */
export default function Footer() {
  return (
    <footer id="footer" data-8b-section="footer">
      <p className="m-mark footer__mark" style={{ '--len': "12" } as CSSProperties}>Quarter M<span className="m-mark__o">o</span><span className="m-mark__o m-mark__o--2">o</span>n</p>
      <div className="footer__grid">
        <div className="footer__news">
          <h2 className="m-text-5">One new machine on the floor every month. Hear about it first.</h2>
          {" "}
          <img className="footer__news-photo" src="https://images.unsplash.com/photo-1549482198-c56c2ff9dc42?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTN8fGFyY2FkZSUyMGdhbWUlMjBwbGF5ZXIlMjBmYWNlJTIwbGl0fGVufDF8MHx8fDE3OTE0NzQ3Mjh8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=550&amp;q=60" alt="A young woman resting her cheek on the glass of a pinball table" width="7952" height="5304" loading="lazy" />
          {" "}
          <NewsletterForm />
        </div>
        <div className="footer__card">
          <div className="footer__top">
            <div className="footer__blurb">
              <p className="m-text">Birthdays, leaving dos and the odd wedding: the inbox is open, and we answer within a day.</p>
              {" "}
              <a data-8b-placeholder="email" className="m-btn-3" href="mailto:hello@quarter-moon.example">
                <span className="m-btn__label">Email the bar</span>
              </a>
            </div>
            <div className="footer__cols">
              <div className="footer__col">
                <h3 className="m-text-2">Visit</h3>
                <ul>
                  <li>
                    <a className="m-link-2" href="#floor">The floor</a>
                  </li>
                  <li>
                    <a className="m-link-2" href="#week">This week</a>
                  </li>
                  <li>
                    <a className="m-link-2" href="#league">League</a>
                  </li>
                  <li>
                    <a className="m-link-2" href="#menu">Menu</a>
                  </li>
                </ul>
              </div>
              <div className="footer__col">
                <h3 className="m-text-2">Book</h3>
                <ul>
                  <li>
                    <a className="m-link-2" href="#visit">Book a booth</a>
                  </li>
                  <li>
                    <a className="m-link-2" href="#hire">Private hire</a>
                  </li>
                  <li>
                    <a className="m-link-2" href="#play">Coins and bands</a>
                  </li>
                </ul>
              </div>
              <div className="footer__col">
                <h3 className="m-text-2">Follow</h3>
                <ul>
                  <li>
                    <a data-8b-placeholder="social" className="m-link-2" href="https://www.instagram.com/">Instagram</a>
                  </li>
                  <li>
                    <a data-8b-placeholder="social" className="m-link-2" href="https://www.tiktok.com/">TikTok</a>
                  </li>
                  <li>
                    <a data-8b-placeholder="social" className="m-link-2" href="https://www.youtube.com/">YouTube</a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          <div className="footer__base m-text-2">
            <p>© 2026 Quarter Moon Arcade Bar Ltd · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a></p>
            <p>Over-18s after 7pm · 1 Example Mews, Glasgow</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
