import PlayWall from '@/components/ui/PlayWall';

/** pricing: pink wall of repeated Insert coin rows around a dark card with three ways to play (animation: scene:play-wall) */
export default function Play() {
  return (
    <section id="play" data-8b-section="pricing" aria-labelledby="play-title">
      <PlayWall>
        <div className="play__card">
          <h2 className="play__tab m-text-5" id="play-title" data-8b-motion="tabdrop">Three ways to play</h2>
          <ul className="play__options" data-8b-items=":scope > li">
            <li className="play__option">
              <h3 className="m-text-5">Coin cup</h3>
              <p className="play__price m-text-2">£5 for twenty coins</p>
              <p className="m-text">Any machine on the floor, any night. Coins never expire, so keep the rest for next time.</p>
            </li>
            <li className="play__option">
              <h3 className="m-text-5">Free-play band</h3>
              <p className="play__price m-text-2">£15 a night</p>
              <p className="m-text">Every machine on free play from ten till close, Thursday to Saturday. One band, no coins.</p>
            </li>
            <li className="play__option">
              <h3 className="m-text-5">League pass</h3>
              <p className="play__price m-text-2">£8 on Thursdays</p>
              <p className="m-text">Three tries on each of the five league machines, your name on the board and a drink.</p>
            </li>
          </ul>
          {" "}
          <a className="m-btn-3" href="#visit">
            <span className="m-btn__label">Book a booth</span>
          </a>
        </div>
      </PlayWall>
    </section>
  );
}
