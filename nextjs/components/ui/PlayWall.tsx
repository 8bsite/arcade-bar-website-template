'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';

const Copy = () => <span className="play__word m-text-4" aria-hidden="true" data-copy="">Insert coin</span>;

/** The pink wall: the word repeats as often as it fits across the width, in four rows around the card. */
export default function PlayWall({ children }: { children: ReactNode }) {
  const wall = useRef<HTMLDivElement>(null);
  const source = useRef<HTMLSpanElement>(null);
  const sourceRow = useRef<HTMLDivElement>(null);
  const [fits, setFits] = useState(1);

  useEffect(() => {
    const fill = () => {
      const wallEl = wall.current, word = source.current, row = sourceRow.current;
      if (!wallEl || !word || !row) return;
      const gap = parseFloat(getComputedStyle(row).columnGap) || 0;
      setFits(Math.max(1, Math.floor((wallEl.clientWidth - 24 + gap) / (word.offsetWidth + gap))));
    };
    fill();
    document.fonts?.ready.then(fill);
    let width = window.innerWidth;
    const onResize = () => { if (window.innerWidth !== width) { width = window.innerWidth; fill(); } };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // The first row grows on both sides of the original word: odd copies after it, even copies before it.
  const before: number[] = [], after: number[] = [];
  for (let index = 1; index < fits; index++) (index % 2 ? after : before).push(index);
  const others = Array.from({ length: fits }, (_, index) => index);

  return (
    <div className="play__wall" ref={wall}>
      <div className="play__row" ref={sourceRow}>
        {before.map(index => <Copy key={`b${index}`} />)}
        <span className="play__word m-text-4" ref={source}>Insert coin</span>
        {after.map(index => <Copy key={`a${index}`} />)}
      </div>
      <div className="play__row" aria-hidden="true">{others.map(index => <Copy key={index} />)}</div>
      {children}
      <div className="play__row" aria-hidden="true">{others.map(index => <Copy key={index} />)}</div>
      <div className="play__row" aria-hidden="true">{others.map(index => <Copy key={index} />)}</div>
    </div>
  );
}
