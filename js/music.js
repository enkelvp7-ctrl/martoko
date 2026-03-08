/* ════════════════════════════════════════════════════════════
   music.js — Background music player
   Uses the <audio id="bgAudio"> element in index.html.

   HOW TO ADD YOUR SONG
   ─────────────────────
   1. Download "Merry Christmas, Mr. Lawrence" by Ryuichi Sakamoto
      (piano / instrumental version — MP3 format)
   2. Rename the file to:
        merry-christmas-mr-lawrence.mp3
   3. Place it inside the  audio/  folder
   4. Open index.html with Live Server in VS Code — done!

   See audio/README.md for download sources.
   ════════════════════════════════════════════════════════════ */

const audioEl  = document.getElementById('bgAudio');
const musicBtn = document.getElementById('musicBtn');
let started = false;

// ── Called from intro.js when the card is revealed ────────
function startMusic() {
  if (started) return;
  started = true;

  audioEl.volume = 0;

  audioEl.play()
    .then(() => {
      // Gentle 2.5-second fade in to 50% volume
      fadeVol(0, 0.50, 2500);
    })
    .catch(() => {
      // Autoplay blocked — user must click the 🎵 button
      console.warn('Autoplay blocked. Click the music button to start.');
      musicBtn.title = 'Click to start music';
    });
}

// ── Toggle play / pause ───────────────────────────────────
musicBtn.addEventListener('click', () => {
  if (!started) {
    // First manual play when autoplay was blocked
    started = true;
    audioEl.play().then(() => fadeVol(0, 0.50, 1200));
    musicBtn.textContent = '🎵';
    return;
  }

  if (audioEl.paused) {
    audioEl.play();
    fadeVol(0, 0.50, 800);
    musicBtn.textContent = '🎵';
  } else {
    fadeVol(audioEl.volume, 0, 600, () => audioEl.pause());
    musicBtn.textContent = '🔇';
  }
});

// ── Smooth volume fade utility ────────────────────────────
// from     — start volume  (0 to 1)
// to       — target volume (0 to 1)
// duration — milliseconds
// onDone   — optional callback when fade finishes
function fadeVol(from, to, duration, onDone) {
  const STEPS    = 30;
  const interval = duration / STEPS;
  const delta    = (to - from) / STEPS;
  let   step     = 0;
  let   current  = from;

  audioEl.volume = Math.max(0, Math.min(1, from));

  const timer = setInterval(() => {
    step++;
    current += delta;
    audioEl.volume = Math.max(0, Math.min(1, current));

    if (step >= STEPS) {
      clearInterval(timer);
      audioEl.volume = Math.max(0, Math.min(1, to));
      if (typeof onDone === 'function') onDone();
    }
  }, interval);
}
