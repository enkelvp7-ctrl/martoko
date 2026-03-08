/* ════════════════════════════════════════════════════════════
   rain.js — Tokyo rainy night canvas effect
   Two layers:
     1. Fast diagonal rain streaks (outside)
     2. Slow glass-drip blobs (on the window pane)
   ════════════════════════════════════════════════════════════ */

const rc  = document.getElementById('rainCanvas');
const rct = rc.getContext('2d');

function resizeRC() {
  rc.width  = window.innerWidth;
  rc.height = window.innerHeight;
}
resizeRC();
window.addEventListener('resize', resizeRC);

// ── Layer 1: Fast diagonal rain streaks ───────────────────
const drops = [];
for (let i = 0; i < 120; i++) {
  drops.push({
    x:         Math.random() * window.innerWidth,
    y:         Math.random() * window.innerHeight,
    len:       18 + Math.random() * 38,
    speed:     8  + Math.random() * 14,
    opacity:   0.04 + Math.random() * 0.10,
    thickness: 0.5 + Math.random() * 0.8,
  });
}

// ── Layer 2: Slow glass-drip blobs (on the window pane) ───
const drips = [];
for (let i = 0; i < 14; i++) {
  drips.push({
    x:       40 + Math.random() * (window.innerWidth - 80),
    y:       -100 - Math.random() * 400,
    speed:   0.4 + Math.random() * 1.2,
    len:     60  + Math.random() * 120,
    opacity: 0.06 + Math.random() * 0.10,
  });
}

// ── Animation loop ────────────────────────────────────────
function drawRain() {
  rct.clearRect(0, 0, rc.width, rc.height);

  // — Diagonal rain —
  drops.forEach(d => {
    d.y += d.speed;
    if (d.y > rc.height + d.len) {
      d.y = -d.len;
      d.x = Math.random() * rc.width;
    }
    rct.save();
    rct.globalAlpha = d.opacity;
    rct.strokeStyle = '#a8c4e0';
    rct.lineWidth   = d.thickness;
    rct.beginPath();
    rct.moveTo(d.x,              d.y);
    rct.lineTo(d.x - d.len * 0.15, d.y + d.len);
    rct.stroke();
    rct.restore();
  });

  // — Glass drips —
  drips.forEach(d => {
    d.y += d.speed;
    if (d.y > rc.height + d.len) {
      d.y = -d.len - Math.random() * 300;
      d.x = 40 + Math.random() * (rc.width - 80);
    }

    // Gradient: fade in at top, peak at centre, fade out at bottom
    const grad = rct.createLinearGradient(d.x, d.y, d.x, d.y + d.len);
    grad.addColorStop(0,   'rgba(180,210,240,0)');
    grad.addColorStop(0.5, `rgba(180,210,240,${d.opacity})`);
    grad.addColorStop(1,   'rgba(180,210,240,0)');

    rct.save();
    rct.globalAlpha = 1;
    rct.strokeStyle = grad;
    rct.lineWidth   = 1.5;
    rct.beginPath();
    rct.moveTo(d.x, d.y);
    // Slight curve for a natural drip feel
    rct.quadraticCurveTo(d.x + 3, d.y + d.len * 0.5, d.x, d.y + d.len);
    rct.stroke();
    rct.restore();
  });

  requestAnimationFrame(drawRain);
}

drawRain();
