'use client';

import { useEffect, useRef } from 'react';

export default function AwardCarousel({ children, count }) {
  const track = useRef(null);
  const hovered = useRef(false);
  const focused = useRef(false);

  function move(direction, smooth = true) {
    const element = track.current;
    const card = element?.querySelector('.award-card');
    if (!card) return;
    const step = card.getBoundingClientRect().width + parseFloat(getComputedStyle(card.parentElement).gap || '0');
    const maximum = element.scrollWidth - element.clientWidth;
    const atEnd = element.scrollLeft >= maximum - 2;
    const atStart = element.scrollLeft <= 2;
    const left = direction > 0
      ? atEnd ? 0 : Math.min(maximum, element.scrollLeft + step)
      : atStart ? maximum : Math.max(0, element.scrollLeft - step);
    element.scrollTo({ left, behavior: smooth && !matchMedia('(prefers-reduced-motion: reduce)').matches ? 'smooth' : 'instant' });
  }

  useEffect(() => {
    if (count < 2) return;
    const element = track.current;
    const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
    let visible = false;
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; }, { threshold: 0.3 });
    observer.observe(element);
    const interval = setInterval(() => {
      if (visible && !document.hidden && !hovered.current && !focused.current && !reducedMotion.matches) {
        const card = element.querySelector('.award-card');
        const maximum = element.scrollWidth - element.clientWidth;
        if (!card || maximum < 2) return;
        const step = card.getBoundingClientRect().width + parseFloat(getComputedStyle(card.parentElement).gap || '0');
        element.scrollTo({ left: element.scrollLeft >= maximum - 2 ? 0 : Math.min(maximum, element.scrollLeft + step), behavior: 'smooth' });
      }
    }, 6000);
    return () => { clearInterval(interval); observer.disconnect(); };
  }, [count]);

  return <div className={`award-carousel${count === 1 ? ' award-carousel-single' : ''}`} role="region" aria-roledescription="carousel" aria-label="Academy awards and recognition" onMouseEnter={() => { hovered.current = true; }} onMouseLeave={() => { hovered.current = false; }} onFocusCapture={() => { focused.current = true; }} onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget)) focused.current = false; }}>
    <div className="award-carousel-track" ref={track} tabIndex={count > 1 ? 0 : undefined} aria-label="Scroll through awards using the arrow keys or swipe" onKeyDown={event => { if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') { event.preventDefault(); move(event.key === 'ArrowRight' ? 1 : -1); } }}>{children}</div>
    {count > 1 && <div className="award-carousel-controls"><p>Explore our recognition <span aria-hidden="true">—</span> swipe or use the arrows</p><div><button type="button" aria-label="Previous awards" onClick={() => move(-1)}>←</button><button type="button" aria-label="Next awards" onClick={() => move(1)}>→</button></div></div>}
  </div>;
}
