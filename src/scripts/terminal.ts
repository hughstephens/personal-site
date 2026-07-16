/* Mini terminal — a tiny interactive CRT console. Lazy-loaded from main.ts.
   Pure DOM (never alert/prompt). Esc or `exit` closes it. */
import { LINKS } from '../data/content';
import { applyPalette } from './main';

let root: HTMLElement | null = null;
let injected = false;

const BANNER = [
  '  __  __             __',
  ' / / / /_ _____ ____/ /  ',
  '/ /_/ / // / _ `/ _  /   HUGH STEPHENS',
  '\\____/\\_,_/\\_, /\\_,_/    pushes buttons, makes internet',
  '         /___/',
];

const COMMANDS: Record<string, (args: string[]) => string[]> = {
  help: () => [
    'available commands:',
    '  whoami   about    work     words',
    '  contact  email    social   ls',
    '  party    banner   clear    exit',
  ],
  whoami: () => ['hugh — recovering med student, bootstrapper, VC. pushes buttons.'],
  about: () => [
    'General Partner @ Galileo Ventures.',
    'Founder of Sked Social (bootstrapped, 10,000+ brands, no VC).',
    'Melbourne, AU. Reports to a cat named Tanqueray.',
  ],
  work: () => [`galileo ventures  → ${LINKS.galileo}`, `sked social       → ${LINKS.sked}`],
  words: () => [`galileo letters #1 → ${LINKS.letter}`],
  contact: () => [`email    → ${LINKS.email}`, `linkedin → ${LINKS.linkedin}`, `x        → ${LINKS.x}`],
  email: () => {
    window.location.href = `mailto:${LINKS.email}`;
    return [`opening mail client → ${LINKS.email}`];
  },
  social: () => [`linkedin → ${LINKS.linkedin}`, `x        → ${LINKS.x}`],
  ls: () => ['about.txt  career.log  work.exe  words.md  contact.sh  tanqueray.gif'],
  party: () => {
    applyPalette('vapor');
    return ['▶ party mode engaged. try the konami code for more.'];
  },
  banner: () => BANNER,
  sudo: () => ['nice try. you do not have root. (nobody does — it is bootstrapped.)'],
  cat: () => ['tanqueray.gif: a fluffy tabby walks past, unimpressed. 10/10 would push.'],
  clear: () => {
    const out = root?.querySelector('.term__out');
    if (out) out.innerHTML = '';
    return [];
  },
  exit: () => {
    close();
    return [];
  },
};

export function openTerminal() {
  ensure();
  if (!root) return;
  root.style.display = 'flex';
  document.documentElement.dataset.termOpen = '1';
  const input = root.querySelector<HTMLInputElement>('.term__input');
  input?.focus();
}

function close() {
  if (!root) return;
  root.style.display = 'none';
  delete document.documentElement.dataset.termOpen;
}

function print(lines: string[]) {
  const out = root?.querySelector('.term__out');
  if (!out) return;
  for (const l of lines) {
    const div = document.createElement('div');
    div.textContent = l;
    out.appendChild(div);
  }
  out.scrollTop = out.scrollHeight;
}

function run(raw: string) {
  const cmd = raw.trim();
  const out = root?.querySelector('.term__out');
  if (out) {
    const echo = document.createElement('div');
    echo.className = 'term__echo';
    echo.textContent = `hugh@site:~$ ${cmd}`;
    out.appendChild(echo);
  }
  if (!cmd) return;
  const [name, ...args] = cmd.split(/\s+/);
  const fn = COMMANDS[name.toLowerCase()];
  print(fn ? fn(args) : [`command not found: ${name} — type 'help'`]);
}

function ensure() {
  if (root) return;
  injectStyles();

  root = document.createElement('div');
  root.className = 'term';
  root.innerHTML = `
    <div class="term__win" role="dialog" aria-label="Terminal" aria-modal="false">
      <div class="term__bar">
        <span class="term__dot"></span><span class="term__dot"></span><span class="term__dot"></span>
        <span class="term__title">hugh@hughstephens.com — ~/</span>
        <button class="term__x" aria-label="Close terminal">×</button>
      </div>
      <div class="term__out" aria-live="polite"></div>
      <form class="term__line">
        <span class="term__prompt">hugh@site:~$</span>
        <input class="term__input" autocomplete="off" autocapitalize="off"
          spellcheck="false" aria-label="Terminal input" />
      </form>
    </div>`;
  document.body.appendChild(root);

  const form = root.querySelector<HTMLFormElement>('.term__line')!;
  const input = root.querySelector<HTMLInputElement>('.term__input')!;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    run(input.value);
    input.value = '';
  });
  root.querySelector('.term__x')?.addEventListener('click', close);
  root.addEventListener('mousedown', (e) => {
    if (e.target === root) close();
  });
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && document.documentElement.dataset.termOpen) close();
  });

  print([...BANNER, '', "type 'help' for commands.", '']);
}

function injectStyles() {
  if (injected) return;
  injected = true;
  const s = document.createElement('style');
  s.textContent = `
  .term{position:fixed;inset:0;z-index:var(--z-terminal);display:none;align-items:center;
    justify-content:center;padding:20px;background:rgba(4,2,10,.62);backdrop-filter:blur(3px)}
  .term__win{width:min(680px,100%);max-height:min(70vh,560px);display:flex;flex-direction:column;
    background:rgba(7,4,15,.96);border:1.5px solid var(--neon-cyan);border-radius:var(--radius-md);
    box-shadow:var(--glow-cyan-sm),var(--shadow-card);overflow:hidden}
  .term__bar{display:flex;align-items:center;gap:8px;padding:10px 14px;border-bottom:1px solid var(--void-500);
    background:var(--void-800)}
  .term__dot{width:10px;height:10px;border-radius:50%;background:var(--void-500)}
  .term__dot:nth-child(1){background:var(--sun-coral)}
  .term__dot:nth-child(2){background:var(--sun-gold)}
  .term__dot:nth-child(3){background:var(--neon-cyan)}
  .term__title{flex:1;font-family:var(--font-mono);font-size:.72rem;letter-spacing:.08em;
    color:var(--text-muted);text-transform:lowercase}
  .term__x{background:none;border:none;color:var(--text-muted);font-size:1.1rem;cursor:pointer;line-height:1}
  .term__x:hover{color:var(--neon-magenta)}
  .term__out{flex:1;overflow-y:auto;padding:16px;font-family:var(--font-mono);font-size:.82rem;
    line-height:1.7;color:var(--neon-cyan);white-space:pre-wrap;text-shadow:0 0 6px rgb(var(--cyan-rgb)/.4)}
  .term__echo{color:var(--chrome-200)}
  .term__line{display:flex;align-items:center;gap:8px;padding:12px 16px;border-top:1px solid var(--void-500)}
  .term__prompt{font-family:var(--font-mono);font-size:.82rem;color:var(--neon-magenta);white-space:nowrap}
  .term__input{flex:1;background:none;border:none;outline:none;color:var(--chrome-50);
    font-family:var(--font-mono);font-size:.82rem;caret-color:var(--neon-magenta)}
  `;
  document.head.appendChild(s);
}
