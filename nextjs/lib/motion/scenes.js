// The scene scripts of the HTML version (one per animated section), unchanged.
// Each measures its section and sets CSS custom properties; the animation itself is CSS (styles/scenes/).
export function startScenes() {
  const motionKit = window.motionKit;

  // scene-script:floor-stack
  motionKit.scene("floor-stack", () => {
    const stack = document.querySelector("#floor .floor__stack"), items = [...stack.querySelectorAll(":scope > .floor__item")];
    motionKit.measure(() => {
      const style = getComputedStyle(stack), gap = parseFloat(style.rowGap) || 0;
      let top = parseFloat(style.paddingTop) || 0;
      items.forEach(item => { top += item.offsetHeight + gap; motionKit.set(item, { "--floor-next": `${top}px` }); });
    });
  });

  // scene-script:league-sort
  motionKit.scene("league-sort", () => {
    const board = document.querySelector("#league .league__board"), rows = board.querySelectorAll(".league__row");
    motionKit.measure(() => motionKit.set(board, { "--league-step": `${rows[1].offsetTop - rows[0].offsetTop}px`, "--league-side": `${Math.min(28, board.clientWidth * .04)}px` }));
    { const items = [["#league .league__rows > li:nth-of-type(1)", "is-top", false, [0.96]]].map(([s, c, initial, at]) => [document.querySelector(s), c, initial, at]); motionKit.track(document.querySelector("#league .league__board"), "0% 88%", "50% 56%", p => items.forEach(([el, c, initial, at]) => el.classList.toggle(c, at.reduce((on, x) => p >= x ? !on : on, initial)))); }
  });

  // scene-script:play-wall
  motionKit.scene("play-wall", () => {
    const wall = document.querySelector("#play .play__wall");
    wall.querySelectorAll(".play__row").forEach((row, index) => motionKit.set(row, { "--play-side": index % 2 ? 1 : -1 }));
    motionKit.measure(() => motionKit.set(wall, { "--play-drift": `${Math.min(180, wall.clientWidth * .14)}px` }));
  });

  // scene-script:menu-track
  motionKit.scene("menu-track", () => {
    const section = document.getElementById("menu"), viewport = section.querySelector(".menu__viewport"), track = section.querySelector(".menu__track");
    motionKit.measure(() => motionKit.set(section, { "--menu-travel": `${Math.max(1, track.scrollWidth - viewport.clientWidth)}px` }));
  });

  // scene-script:footer-mark
  motionKit.scene("footer-mark", () => {
    const footer = document.getElementById("footer"), discs = footer.querySelectorAll(".footer__mark .m-mark__o");
    motionKit.measure(() => discs.forEach((disc, index) => {
      const travel = footer.clientWidth - disc.offsetLeft + disc.offsetWidth * (1 + index * .6);
      motionKit.set(disc, { "--footer-i": index, "--footer-travel": `${travel}px`, "--footer-turn": `${travel / (Math.PI * disc.offsetWidth) * 360}deg` });
    }));
  });
}
