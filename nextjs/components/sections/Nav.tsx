'use client';

import { useEffect, useRef, useState } from 'react';

/** navigation: chunky two-colour wordmark, five links, a Book a booth button and a menu button that opens a full-screen overlay */
export default function Nav() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const openButton = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const openRef = useRef(false);
  const mounted = useRef(false);
  openRef.current = open;

  // The overlay covers the page: stop the smooth wheel scrolling under it and move focus into it.
  useEffect(() => {
    if (!mounted.current) { mounted.current = true; return; }
    if (open) { window.motionKit?.wheel?.stop(); closeButton.current?.focus(); }
    else window.motionKit?.wheel?.start();
  }, [open]);

  // Hide the bar when scrolling down, show it when scrolling up.
  useEffect(() => {
    let last = window.scrollY, run = 0;
    const onScroll = () => {
      const y = window.scrollY, delta = y - last;
      last = y;
      if (!delta || openRef.current) return;
      if (Math.sign(delta) !== Math.sign(run)) run = 0;
      run += delta;
      if (y < 120) setHidden(false);
      else if (run > 40) setHidden(true);
      else if (run < -40) setHidden(false);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // While open, Escape closes the menu.
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { setOpen(false); openButton.current?.focus(); }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  // Like classList in the pure HTML version: once a class was added, an empty class attribute stays.
  const touched = useRef(false);
  const classes = [open ? 'is-open' : '', hidden ? 'is-hidden' : ''].filter(Boolean).join(' ');
  if (classes) touched.current = true;

  return (
    <header id="nav" className={touched.current ? classes : undefined} data-8b-section="navigation">
      <div className="nav__bar">
        <a className="m-mark nav__logo" href="#floor"><span className="m-mark__line">Quarter</span> <span className="m-mark__line">M<span className="m-mark__o">o</span><span className="m-mark__o m-mark__o--2">o</span>n</span></a>
        {" "}
        <nav className="nav__links" aria-label="Main">
          <a className="m-link-2" href="#floor">The floor</a>
          {" "}
          <a className="m-link-2" href="#week">This week</a>
          {" "}
          <a className="m-link-2" href="#league">League</a>
          {" "}
          <a className="m-link-2" href="#menu">Menu</a>
          {" "}
          <a className="m-link-2" href="#visit">Visit</a>
        </nav>
        <div className="nav__end">
          <a className="m-btn-4 nav__cta" href="#visit">
            <span className="m-btn__label">Book a booth</span>
            <svg className="m-btn__icon" viewBox="0 0 12 12" aria-hidden="true">
              <path d="M2.5 9.5 9.5 2.5M4 2.5h5.5V8" fill="none" stroke="currentColor" strokeWidth="1.6" />
            </svg>
          </a>
          {" "}
          <button className="m-iconbtn nav__menu-btn" type="button" aria-label="Open the menu" aria-expanded={open} aria-controls="site-menu" ref={openButton} onClick={() => setOpen(true)}>
            <svg className="m-iconbtn__icon" viewBox="0 0 20 20" aria-hidden="true">
              <path d="M3 7h14M3 13h14" fill="none" stroke="currentColor" strokeWidth="1.8" />
            </svg>
          </button>
        </div>
      </div>
      <div className="nav__menu" id="site-menu" hidden={!open} onClick={event => { if ((event.target as HTMLElement).closest('a')) setOpen(false); }}>
        <div className="nav__menu-top">
          <span className="m-text-2">1 Example Mews, Glasgow</span>
          {" "}
          <button className="m-iconbtn nav__menu-close" type="button" aria-label="Close the menu" ref={closeButton} onClick={() => { setOpen(false); openButton.current?.focus(); }}>
            <svg className="m-iconbtn__icon" viewBox="0 0 20 20" aria-hidden="true">
              <path d="M4.5 4.5l11 11M15.5 4.5l-11 11" fill="none" stroke="currentColor" strokeWidth="1.8" />
            </svg>
          </button>
        </div>
        <nav className="nav__menu-links" aria-label="Menu">
          <a className="m-text-4" href="#floor">The floor</a>
          {" "}
          <a className="m-text-4" href="#week">This week</a>
          {" "}
          <a className="m-text-4" href="#league">League</a>
          {" "}
          <a className="m-text-4" href="#menu">Menu</a>
          {" "}
          <a className="m-text-4" href="#visit">Visit</a>
        </nav>
        <div className="nav__menu-foot">
          <a className="m-btn" href="#visit">
            <span className="m-btn__label">Book a booth</span>
          </a>
          {" "}
          <p className="m-text-2">Open tonight · 5pm till 2am</p>
        </div>
      </div>
    </header>
  );
}
