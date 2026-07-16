/* Ambient synth loop — off by default, lazy-created on first toggle.
   Autoplay policy is satisfied because this only runs from a click. */
let audio: HTMLAudioElement | null = null;

export function toggleAudio(btn: HTMLButtonElement) {
  const state = btn.querySelector('[data-audio-state]');
  const set = (t: string) => state && (state.textContent = t);

  if (!audio) {
    audio = new Audio('/img/synth-loop.mp3');
    audio.loop = true;
    audio.volume = 0.32;
    audio.preload = 'auto';
    audio.addEventListener('error', () => {
      set('n/a');
      btn.setAttribute('aria-pressed', 'false');
      btn.disabled = true;
    });
  }

  if (audio.paused) {
    audio
      .play()
      .then(() => {
        set('on');
        btn.setAttribute('aria-pressed', 'true');
      })
      .catch(() => set('n/a'));
  } else {
    audio.pause();
    set('off');
    btn.setAttribute('aria-pressed', 'false');
  }
}
