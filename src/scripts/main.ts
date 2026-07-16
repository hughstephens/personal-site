/* ============================================================
   MAIN — always-on orchestrator. Tiny. Lazy-loads the heavy
   motion island + easter eggs so the baseline stays fast.
   ============================================================ */

const html = document.documentElement;

const PALETTES = ['default', 'miami', 'toxic', 'vapor'] as const;
type Palette = (typeof PALETTES)[number];

export const prefersReduced = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export const motionEnabled = () =>
  html.dataset.motion !== 'off' && !prefersReduced();

let motionCtl: { setEnabled(on: boolean): void } | null = null;

export function initMain() {
  html.classList.add('js');

  // Restore persisted prefs
  const savedPalette = localStorage.getItem('palette') as Palette | null;
  if (savedPalette && savedPalette !== 'default') html.dataset.palette = savedPalette;
  if (localStorage.getItem('motion') === 'off') html.dataset.motion = 'off';

  initControls();
  initKonami();

  // Heavy motion island — only when allowed.
  if (motionEnabled()) loadMotion();
}

function loadMotion() {
  import('./motion')
    .then((m) => {
      motionCtl = m.initMotion();
    })
    .catch(() => {});
}

/* ---------------- Footer controls ---------------- */
function initControls() {
  const $ = (id: string) => document.getElementById(id);

  // Palette cycle
  $('palette-toggle')?.addEventListener('click', () => {
    const cur = (html.dataset.palette as Palette) || 'default';
    const next = PALETTES[(PALETTES.indexOf(cur) + 1) % PALETTES.length];
    applyPalette(next);
  });

  // Motion on/off
  const motionBtn = $('motion-toggle');
  const motionState = document.querySelector('[data-motion-state]');
  const syncMotionBtn = () => {
    const off = html.dataset.motion === 'off';
    if (motionState) motionState.textContent = off ? 'off' : 'on';
    motionBtn?.setAttribute('aria-pressed', String(off));
  };
  syncMotionBtn();
  motionBtn?.addEventListener('click', () => {
    const off = html.dataset.motion === 'off';
    if (off) {
      delete html.dataset.motion;
      localStorage.setItem('motion', 'on');
      if (motionCtl) motionCtl.setEnabled(true);
      else if (!prefersReduced()) loadMotion();
    } else {
      html.dataset.motion = 'off';
      localStorage.setItem('motion', 'off');
      motionCtl?.setEnabled(false);
    }
    syncMotionBtn();
  });

  // Audio (lazy)
  $('audio-toggle')?.addEventListener('click', async (e) => {
    const btn = e.currentTarget as HTMLButtonElement;
    const { toggleAudio } = await import('./audio');
    toggleAudio(btn);
  });

  // Terminal (lazy)
  $('terminal-toggle')?.addEventListener('click', async () => {
    const { openTerminal } = await import('./terminal');
    openTerminal();
  });
}

export function applyPalette(p: Palette) {
  if (p === 'default') delete html.dataset.palette;
  else html.dataset.palette = p;
  localStorage.setItem('palette', p);
}

/* ---------------- Konami easter egg ---------------- */
function initKonami() {
  const seq = [
    'ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown',
    'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a',
  ];
  let i = 0;
  window.addEventListener('keydown', (e) => {
    const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
    i = key === seq[i] ? i + 1 : key === seq[0] ? 1 : 0;
    if (i === seq.length) {
      i = 0;
      import('./konami').then((m) => m.partyMode()).catch(() => {});
    }
  });
}
