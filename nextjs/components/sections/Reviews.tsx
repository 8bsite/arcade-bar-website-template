import type { CSSProperties } from 'react';

/** testimonials: three regulars' reviews whose words light up as they rise (animation: scene:reviews-light) */
export default function Reviews() {
  return (
    <section id="reviews" data-8b-section="testimonials" aria-labelledby="reviews-title">
      <h2 className="m-text-4 reviews__title" id="reviews-title">What the regulars say</h2>
      <ul className="reviews__list" data-8b-items=":scope > li">
        <li className="reviews__item">
          <blockquote>
            <p className="m-text-6 reviews__quote" data-8b-split="words">“The only bar in town where my phone stays in my coat. Forty minutes on the racing cabinets and I'd forgotten it existed.”</p>
            <footer className="m-text-2 reviews__author" data-8b-motion="rowslide">Priya, league regular since 2022</footer>
          </blockquote>
        </li>
        <li className="reviews__item">
          <blockquote>
            <p className="m-text-6 reviews__quote" data-8b-split="words">“They fixed the flipper on my favourite table while I finished my drink, then let me have the first go.”</p>
            <footer className="m-text-2 reviews__author" data-8b-motion="rowslide" style={{ '--motion-side': "1" } as CSSProperties}>Tom, every second Friday</footer>
          </blockquote>
        </li>
        <li className="reviews__item">
          <blockquote>
            <p className="m-text-6 reviews__quote" data-8b-split="words">“We had the back arch for my fortieth. Free play, our playlist, and my initials on the board by midnight.”</p>
            <footer className="m-text-2 reviews__author" data-8b-motion="rowslide">Morag, a birthday on the back arch</footer>
          </blockquote>
        </li>
      </ul>
    </section>
  );
}
