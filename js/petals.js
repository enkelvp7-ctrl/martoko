/* ════════════════════════════════════════════════════════════
   petals.js — Drifting sakura petals
   Spawns DOM elements that fall via CSS animation.
   Called immediately on script load (always visible).
   ════════════════════════════════════════════════════════════ */

(function spawnPetals() {
  const colors = [
    '#f2a7bb', // soft sakura pink
    '#f9ccd7', // pale blush
    '#e891b3', // deeper pink
    '#ffd1dc', // light rose
    '#f5c5d0', // dusty pink
  ];

  for (let i = 0; i < 22; i++) {
    const p       = document.createElement('div');
    p.className   = 'petal';

    const sz      = 5 + Math.random() * 9;
    const isRound = Math.random() > 0.4;
    const color   = colors[Math.floor(Math.random() * colors.length)];
    const blur    = Math.random() > 0.7 ? 1 : 0;

    p.style.cssText = `
      left:             ${Math.random() * 100}vw;
      width:            ${sz}px;
      height:           ${sz * (isRound ? 1 : 0.6)}px;
      background:       ${color};
      border-radius:    ${isRound ? '50% 0 50% 50%' : '50%'};
      animation-duration:  ${12 + Math.random() * 14}s;
      animation-delay:     ${Math.random() * 16}s;
      filter:           blur(${blur}px);
    `;

    document.body.appendChild(p);
  }
})();
