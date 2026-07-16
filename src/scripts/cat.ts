/* Tanqueray the cat — an occasional pixel-art stroll across the grid.
   Lazy-loaded from motion.ts. Named after the gin, behaves accordingly. */
import { animate } from 'motion';

let busy = false;

function scheduleNext() {
  const delay = 45000 + Math.random() * 60000; // every ~1–2 min
  window.setTimeout(walkCat, delay);
}

export function walkCat() {
  if (busy || document.hidden || html().dataset.motion === 'off') {
    scheduleNext();
    return;
  }
  busy = true;

  const cat = document.createElement('img');
  cat.className = 'cat-cameo';
  cat.alt = '';
  cat.setAttribute('aria-hidden', 'true');
  cat.src = '/img/tanqueray.png';
  cat.onerror = () => {
    cat.remove();
    busy = false; // no sprite yet — quietly skip, try again later
    scheduleNext();
  };

  const leftToRight = Math.random() > 0.5;
  const dist = window.innerWidth + 260;
  cat.style.bottom = `${4 + Math.random() * 10}px`;
  cat.style.transform = `translateX(${leftToRight ? 0 : dist}px) scaleX(${leftToRight ? 1 : -1})`;
  document.body.appendChild(cat);

  animate(
    cat,
    {
      transform: [
        `translateX(${leftToRight ? 0 : dist}px) scaleX(${leftToRight ? 1 : -1})`,
        `translateX(${leftToRight ? dist : 0}px) scaleX(${leftToRight ? 1 : -1})`,
      ],
    },
    { duration: 13 + Math.random() * 4, ease: 'linear' },
  ).finished.then(() => {
    cat.remove();
    busy = false;
    scheduleNext();
  });

  // subtle vertical bob while walking
  animate(cat, { marginBottom: [0, 5, 0] }, { duration: 0.5, repeat: Infinity, ease: 'easeInOut' });
}

function html() {
  return document.documentElement;
}
