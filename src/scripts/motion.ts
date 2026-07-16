/* ============================================================
   MOTION ISLAND — the advanced, "go wild" layer.
   Vanilla motion.dev API (animate + scroll). Everything here is
   transform/opacity/filter (compositor-friendly) and every path
   has a reduced-motion fallback. Dynamically imported by main.ts.
   ============================================================ */
import { animate, scroll } from 'motion';

const html = document.documentElement;
const reduce = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = () => window.matchMedia('(pointer: fine)').matches;
const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const inViewport = (el: Element) => {
  const r = el.getBoundingClientRect();
  return r.top < window.innerHeight && r.bottom > 0;
};

export function initMotion() {
  const booting = html.classList.contains('booting');

  // index reveals within each section for staggering
  document.querySelectorAll('section, .hero').forEach((sec) => {
    sec.querySelectorAll<HTMLElement>('[data-reveal]').forEach((el, i) => {
      el.dataset.ri = String(i);
    });
  });

  setupReveals(booting);
  setupTypewriter();
  let scrubCancel = setupScrub();
  let glitchTimers = setupGlitch();
  let shootTimer = setupShootingStars();
  let cursorTeardown = finePointer() ? setupCursor() : null;
  runBoot(booting);
  scheduleCat();

  return {
    setEnabled(on: boolean) {
      if (on) {
        scrubCancel ||= setupScrub();
        if (!glitchTimers.length) glitchTimers = setupGlitch();
        if (!shootTimer) shootTimer = setupShootingStars();
        if (finePointer() && !cursorTeardown) cursorTeardown = setupCursor();
      } else {
        scrubCancel?.();
        scrubCancel = null;
        glitchTimers.forEach((t) => clearInterval(t));
        glitchTimers = [];
        clearInterval(shootTimer);
        shootTimer = 0;
        cursorTeardown?.();
        cursorTeardown = null;
      }
    },
  };
}

/* ---------------- CRT boot ---------------- */
function runBoot(booting: boolean) {
  const boot = document.querySelector<HTMLElement>('.boot');
  if (!booting || !boot || reduce()) {
    boot?.remove();
    html.classList.remove('booting');
    return;
  }
  const scan = boot.querySelector<HTMLElement>('[data-boot-scan]')!;
  const log = boot.querySelector<HTMLElement>('[data-boot-log]')!;
  const skip = boot.querySelector<HTMLElement>('[data-boot-skip]');
  const lines = [
    'HUGHSTEPHENS.COM // SYSTEM BOOT',
    'loading neon.sys ................ ok',
    'mounting /dev/sunset ............ ok',
    'calibrating grid floor .......... ok',
    'injecting too many buttons ...... ok',
    'READY.',
  ];

  let done = false;
  const finish = () => {
    if (done) return;
    done = true;
    sessionStorage.setItem('booted', '1');
    animate(boot, { opacity: [1, 0] }, { duration: 0.45, ease: 'easeIn' }).finished.then(() => {
      html.classList.remove('booting');
      boot.remove();
    });
    revealHero();
  };

  skip?.addEventListener('click', finish);
  animate(scan, { top: ['0%', '100%'], opacity: [0, 1, 1, 0] }, { duration: 0.7, ease: 'linear' });

  let li = 0;
  const typeLine = () => {
    if (done) return;
    if (li >= lines.length) {
      window.setTimeout(finish, 380);
      return;
    }
    log.textContent += (li ? '\n' : '') + lines[li];
    li++;
    window.setTimeout(typeLine, 135);
  };
  window.setTimeout(typeLine, 240);
  window.setTimeout(finish, 4200); // safety: never trap the user
}

function revealHero() {
  if (reduce()) return;
  const hero = document.querySelector('.hero');
  if (!hero) return;
  // Content is visible by default; the class only PLAYS an entrance animation.
  hero.querySelectorAll<HTMLElement>('[data-reveal]').forEach((el, i) => {
    el.style.animationDelay = `${i * 0.08}s`;
    el.classList.add('reveal-in');
  });
}

/* ---------------- Scroll reveals ----------------
   Robust rule (see design system): content is ALWAYS visible by default.
   `.reveal-in` merely plays a one-shot entrance keyframe. If the observer
   never fires (headless render, hidden tab, no-JS) nothing is hidden. */
function setupReveals(booting: boolean) {
  if (reduce()) return;
  const hero = document.querySelector('.hero');

  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        const el = e.target as HTMLElement;
        io.unobserve(el);
        const idx = Number(el.dataset.ri || 0);
        el.style.animationDelay = `${Math.min(idx * 0.05, 0.3)}s`;
        el.classList.add('reveal-in');
      }
    },
    { rootMargin: '0px 0px -10% 0px', threshold: 0.08 },
  );

  document.querySelectorAll<HTMLElement>('[data-reveal]').forEach((el) => {
    if (hero?.contains(el)) return; // hero handled by boot / revealHero
    if (inViewport(el)) return; // already on-screen: leave as-is (no flash)
    io.observe(el);
  });
}

/* ---------------- Scroll-scrubbed sun + grid ---------------- */
function setupScrub(): (() => void) | null {
  const hero = document.querySelector<HTMLElement>('.hero');
  const sun = document.querySelector<HTMLElement>('[data-sun]');
  const grid = document.querySelector<HTMLElement>('[data-grid]');
  if (!hero || reduce()) return null;

  return scroll(
    (p: number) => {
      if (sun) {
        sun.style.transform = `translateX(-50%) translateY(${-p * 130}px) scale(${1 - p * 0.08})`;
        sun.style.opacity = String(1 - p * 0.7);
      }
      if (grid) grid.style.transform = `rotateX(74deg) translateY(${p * 70}px)`;
    },
    { target: hero, offset: ['start start', 'end start'] },
  );
}

/* ---------------- Typewriter eyebrows ---------------- */
function setupTypewriter() {
  const els = Array.from(document.querySelectorAll<HTMLElement>('[data-typewriter]'));
  if (!els.length) return;
  const reduceM = reduce();

  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        const el = e.target as HTMLElement;
        io.unobserve(el);
        const full = el.dataset.tw ?? '';
        let i = 0;
        const tick = () => {
          el.textContent = full.slice(0, i++);
          if (i <= full.length) window.setTimeout(tick, 26);
        };
        tick();
      }
    },
    { threshold: 0.6 },
  );

  els.forEach((el) => {
    el.dataset.tw = el.textContent ?? '';
    if (reduceM || inViewport(el)) return; // leave visible if already shown / reduced
    el.textContent = '';
    io.observe(el);
  });
}

/* ---------------- Ambient glitch ---------------- */
function setupGlitch(): number[] {
  if (reduce()) return [];
  const els = Array.from(document.querySelectorAll<HTMLElement>('[data-glitch]'));
  return els.map((el) =>
    window.setInterval(
      () => {
        if (html.dataset.motion === 'off') return;
        el.style.animation = 'glitch 0.34s steps(2) 1';
        window.setTimeout(() => (el.style.animation = ''), 340);
      },
      3800 + Math.random() * 3200,
    ),
  );
}

/* ---------------- Shooting stars ---------------- */
function setupShootingStars(): number {
  if (reduce()) return 0;
  const layer = document.querySelector<HTMLElement>('[data-shoot]');
  if (!layer) return 0;

  const spawn = () => {
    if (html.dataset.motion === 'off' || document.hidden) return;
    const star = document.createElement('span');
    star.className = 'shoot-star';
    star.style.left = `${Math.random() * window.innerWidth * 0.85}px`;
    star.style.top = `${Math.random() * window.innerHeight * 0.45}px`;
    layer.appendChild(star);
    const dist = 280 + Math.random() * 260;
    animate(
      star,
      { transform: ['translate(0,0)', `translate(${dist}px, ${dist * 0.52}px)`], opacity: [0, 1, 0] },
      { duration: 0.9 + Math.random() * 0.5, ease: 'easeIn' },
    ).finished.then(() => star.remove());
  };

  return window.setInterval(() => {
    if (Math.random() > 0.4) spawn();
  }, 4200);
}

/* ---------------- Custom neon cursor ---------------- */
function setupCursor(): () => void {
  const dot = document.createElement('div');
  dot.className = 'cursor-dot';
  const ring = document.createElement('div');
  ring.className = 'cursor-ring';
  document.body.append(dot, ring);
  html.classList.add('custom-cursor');

  let mx = window.innerWidth / 2;
  let my = window.innerHeight / 2;
  let rx = mx;
  let ry = my;
  let raf = 0;

  const onMove = (e: PointerEvent) => {
    mx = e.clientX;
    my = e.clientY;
    dot.style.transform = `translate(${mx}px, ${my}px)`;
  };
  const loop = () => {
    rx += (mx - rx) * 0.18;
    ry += (my - ry) * 0.18;
    ring.style.transform = `translate(${rx}px, ${ry}px)`;
    raf = requestAnimationFrame(loop);
  };
  const hot = () => html.classList.add('cursor-hot');
  const cool = () => html.classList.remove('cursor-hot');
  const interactive = Array.from(
    document.querySelectorAll('a, button, [data-glitch], .stat, .card, .paper, .letter'),
  );

  window.addEventListener('pointermove', onMove, { passive: true });
  interactive.forEach((el) => {
    el.addEventListener('pointerenter', hot);
    el.addEventListener('pointerleave', cool);
  });
  loop();

  return () => {
    cancelAnimationFrame(raf);
    window.removeEventListener('pointermove', onMove);
    interactive.forEach((el) => {
      el.removeEventListener('pointerenter', hot);
      el.removeEventListener('pointerleave', cool);
    });
    dot.remove();
    ring.remove();
    html.classList.remove('custom-cursor', 'cursor-hot');
  };
}

/* ---------------- Tanqueray cat cameo ---------------- */
function scheduleCat() {
  if (reduce()) return;
  const kick = () => import('./cat').then((m) => m.walkCat()).catch(() => {});
  const idle: (cb: () => void) => void =
    (window as any).requestIdleCallback || ((cb: () => void) => window.setTimeout(cb, 1200));
  window.setTimeout(() => idle(kick), 9000);
}
