/* Konami code → party mode: advance the palette + a neon flash + a toast.
   Lazy-loaded from main.ts on the ↑↑↓↓←→←→BA sequence. */
import { applyPalette } from './main';

const ORDER = ['miami', 'toxic', 'vapor', 'default'] as const;
let idx = 0;

export function partyMode() {
  const p = ORDER[idx++ % ORDER.length];
  applyPalette(p);
  flash();
  toast(`▶ party mode // ${p.toUpperCase()}`);
  import('./cat').then((m) => m.walkCat()).catch(() => {});
}

function flash() {
  document.documentElement.animate?.(
    [{ filter: 'brightness(1.7) saturate(1.4)' }, { filter: 'brightness(1) saturate(1)' }],
    { duration: 450, easing: 'ease-out' },
  );
}

let toastEl: HTMLElement | null = null;
let toastTimer = 0;
function toast(msg: string) {
  if (!toastEl) {
    toastEl = document.createElement('div');
    toastEl.setAttribute('role', 'status');
    Object.assign(toastEl.style, {
      position: 'fixed',
      left: '50%',
      bottom: '28px',
      transform: 'translateX(-50%)',
      zIndex: 'var(--z-terminal)',
      fontFamily: 'var(--font-mono)',
      fontWeight: '700',
      fontSize: '0.8rem',
      letterSpacing: '0.14em',
      textTransform: 'uppercase',
      color: 'var(--void-900)',
      background: 'var(--neon-magenta)',
      boxShadow: 'var(--glow-magenta)',
      padding: '10px 18px',
      borderRadius: 'var(--radius-pill)',
      pointerEvents: 'none',
    });
    document.body.appendChild(toastEl);
  }
  toastEl.textContent = msg;
  toastEl.style.opacity = '1';
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => {
    if (toastEl) toastEl.style.opacity = '0';
  }, 2200);
  toastEl.style.transition = 'opacity .4s';
}
