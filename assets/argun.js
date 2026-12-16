// Argun — the argun.dev mascot (same geometry as argun.dev's Argun.astro).
// ARGUN(mood, size, { float, cls }) -> SVG string. Moods: selam (wave), mutlu (happy), dusunuyor (thinking), saskin (surprised), sakin (calm).
(() => {
const ink = '#121212', cream = '#FBEDE0', orange = '#FF4A1C';
function ARGUN(mood = 'selam', size = 160, o = {}) {
  const armUpR = 'M86 6 C112 -4 122 -30 118 -54', armDownR = 'M86 10 C108 18 112 34 104 46';
  const rightArm = mood === 'selam' || mood === 'saskin' ? armUpR : armDownR;
  const leftArm = mood === 'saskin' ? 'M-86 6 C-112 -4 -122 -30 -118 -54' : 'M-86 10 C-108 18 -112 34 -104 46';
  const pupil = mood === 'dusunuyor' ? { x: -8, y: -32, r: 17 } : mood === 'saskin' ? { x: 0, y: -22, r: 12 } : { x: 3, y: -20, r: 19 };
  const eye = mood === 'mutlu'
    ? `<path d="M-18 -18 Q0 -40 18 -18" fill="none" stroke="${ink}" stroke-width="9" stroke-linecap="round"/>`
    : `<g class="eye"><circle cx="${pupil.x}" cy="${pupil.y}" r="${pupil.r}" fill="${ink}"/><circle cx="${pupil.x + 7}" cy="${pupil.y - 8}" r="6" fill="${cream}"/></g>`;
  const mouth = mood === 'saskin' ? `<ellipse cx="0" cy="34" rx="9" ry="11" fill="${cream}"/>`
    : mood === 'dusunuyor' ? `<path d="M-14 28 L14 24" fill="none" stroke="${cream}" stroke-width="6" stroke-linecap="round"/>`
    : mood === 'sakin' ? `<path d="M-14 26 L14 26" fill="none" stroke="${cream}" stroke-width="6" stroke-linecap="round"/>`
    : `<path d="M-22 16 Q0 32 22 16" fill="none" stroke="${cream}" stroke-width="6" stroke-linecap="round"/>`;
  const think = mood === 'dusunuyor' ? `<g class="dots" fill="${ink}"><circle cx="70" cy="-110" r="6"/><circle cx="90" cy="-126" r="9"/><circle cx="116" cy="-146" r="12"/></g>` : '';
  const cls = ['argun', 'mood-' + mood, o.float ? 'float' : '', o.cls || ''].filter(Boolean).join(' ');
  return `<svg class="${cls}" width="${size}" height="${Math.round(size * 280 / 270)}" viewBox="-135 -160 270 280" role="img" aria-label="Argun">`
    + `<ellipse class="shadow" cx="0" cy="98" rx="92" ry="11" fill="rgba(18,18,18,0.14)"/><g class="body">`
    + `<path d="M-9 -92 C-15 -110 -11 -124 1 -130 C-3 -116 7 -106 7 -92 Z" fill="${ink}"/><circle class="tip" cx="3" cy="-133" r="12" fill="${orange}"/>`
    + `<path d="${leftArm}" fill="none" stroke="${ink}" stroke-width="16" stroke-linecap="round"/>`
    + `<path class="arm-r${mood === 'selam' ? ' wave' : ''}" d="${rightArm}" fill="none" stroke="${ink}" stroke-width="16" stroke-linecap="round"/>`
    + `<path d="M-75 90 C-100 90 -105 60 -93 20 C-81 -30 -55 -90 0 -95 C55 -90 81 -30 93 20 C105 60 100 90 75 90 C55 90 51 72 35 72 C19 72 17 90 0 90 C-17 90 -19 72 -35 72 C-51 72 -55 90 -75 90 Z" fill="${ink}"/>`
    + `<path d="M-97 42 L97 42" stroke="${cream}" stroke-width="5"/><circle cx="-97" cy="42" r="10" fill="${orange}"/><circle cx="97" cy="42" r="10" fill="${orange}"/>`
    + `<circle cx="0" cy="-22" r="40" fill="${cream}"/>${eye}${mouth}`
    + (mood === 'sakin' ? '' : `<ellipse cx="-56" cy="10" rx="11" ry="6" fill="${orange}"/><ellipse cx="56" cy="10" rx="11" ry="6" fill="${orange}"/>`)
    + `</g>${think}</svg>`;
}
if (typeof window != 'undefined') window.ARGUN = ARGUN;
if (typeof module != 'undefined') module.exports = ARGUN;
})();
