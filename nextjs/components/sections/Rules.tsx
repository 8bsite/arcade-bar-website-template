import type { CSSProperties } from 'react';

/** quote: black-and-white photo of friends in a dark frame with the house rule laid over it */
export default function Rules() {
  return (
    <section id="rules" data-8b-section="quote" aria-label="Our house rule">
      <div className="rules__stage">
        <figure className="m-frame-5 rules__frame">
          <img className="m-frame__img rules__img" src="https://images.unsplash.com/photo-1654835727516-c7ef5ccfbbc8?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTB8fGZyaWVuZHMlMjBsYXVnaGluZyUyMGJhciUyMG5pZ2h0fGVufDF8MHx8fDE3OTE0NzQ3NjJ8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1460&amp;q=60" alt="Friends laughing round a table late at night" width="6000" height="4000" loading="lazy" />
          {" "}
          <figcaption className="m-frame__tab rules__tab m-text-2" data-8b-motion="tabdrop">The house rule</figcaption>
        </figure>
        <blockquote className="rules__quote">
          <p className="m-text-6" data-8b-motion="rowslide">“Nobody here is too good to lose. Put your coin on the glass and wait your turn.”</p>
          <footer className="m-text-2" data-8b-motion="rowslide" style={{ '--motion-side': "1" } as CSSProperties}>Ailsa, behind the bar since night one</footer>
        </blockquote>
      </div>
    </section>
  );
}
