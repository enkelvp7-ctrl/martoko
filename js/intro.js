/* ════════════════════════════════════════════════════════════
   intro.js — Intro screen → main card transition
              + kanji footer sequential pulse on reveal
   ════════════════════════════════════════════════════════════ */

const introEl = document.getElementById('intro');
const mainEl  = document.getElementById('main');
let gone = false;

// ── Tap / click anywhere on intro to reveal the card ──────
introEl.addEventListener('click', () => {
  if (gone) return;
  gone = true;

  // Fade out intro
  introEl.classList.add('exit');

  setTimeout(() => {
    // Show main card
    mainEl.classList.add('visible');

    // Show music button
    document.getElementById('musicBtn').classList.add('show');

    // Trigger music (defined in music.js)
    startMusic();

    // Kanji footer sequential glow pulse
    pulseKanji();

  }, 700);

  // Remove intro from DOM after animation completes
  setTimeout(() => {
    introEl.style.display = 'none';
  }, 1400);
});

// ── Kanji footer: sequential light pulse on card reveal ───
function pulseKanji() {
  const chars = document.querySelectorAll('.footer-char');
  chars.forEach((c, i) => {
    setTimeout(() => {
      c.style.color      = 'rgba(242,167,187,0.55)';
      c.style.textShadow = '0 0 10px rgba(242,167,187,0.4)';
      setTimeout(() => {
        c.style.color      = '';
        c.style.textShadow = '';
      }, 500);
    }, 2200 + i * 180);
  });
}
