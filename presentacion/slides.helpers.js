// Helpers para escribir slides. No cambiar salvo que el motor lo necesite.
// data-at="n": aparece en el paso n · data-cls="n:clase" o "a-b:clase" · data-move="n:dx,dy"

const at = (n = 0, d = 0) => `data-at="${n}" style="--d:${d}s"`;
// caja posicionada. o: {c: clases, at, d, x: atributos extra}
const pos = (kind, x, y, w, h, inner, o = {}) => {
  const anim = o.at === null ? 'm' : 'a';
  const data = o.at === null ? '' : `data-at="${o.at || 0}"`;
  return `<div class="${kind} ${anim} ${o.c || ''}" ${data} ${o.x || ''} style="left:${x}px;top:${y}px;width:${w}px;${h ? `height:${h}px;` : ''}--d:${o.d || 0}s;${o.s || ''}">${inner}</div>`;
};
// el <div> evita que el texto con <span> se parta en renglones (.box es flex en columna)
const box = (x, y, w, h, inner, o) => pos('box', x, y, w, h, `<div>${inner}</div>`, o);
const txt = (x, y, w, inner, o) => pos('txt', x, y, w, 0, inner, o);
const tag = (x, y, inner, o = {}) => `<div class="tag a ${o.c || ''}" data-at="${o.at || 0}" ${o.x || ''} style="left:${x}px;top:${y}px;--d:${o.d || 0}s">${inner}</div>`;
const wire = (d, o = {}) => `<path class="wire a ${o.c || ''}" data-at="${o.at || 0}" ${o.flow ? `data-flow="${o.flow}"` : ''} ${o.x || ''} style="--d:${o.d || 0}s" d="${d}"/>`;
const wires = (...p) => `<svg class="wires">${p.join('')}</svg>`;
const discard = (x, y, inner, n = 0, d = 0) => `<div class="discard a" data-at="${n}" style="left:${x}px;top:${y}px;--d:${d}s"><b>DESCARTAMOS</b><span>${inner}</span></div>`;
// terminal. lines: [texto, paso, retardo, atributos]
const term = (x, y, w, h, title, lines, o = {}) => pos('term', x, y, w, h,
  `<header><i></i><i></i><i></i>${title}</header><pre style="${o.size ? `font-size:${o.size}px` : ''}">${lines.map(([t, n = 0, d = 0, extra = '']) => `<span class="l a" data-at="${n}" style="--d:${d}s" ${extra}>${t || ' '}</span>`).join('')}</pre>`, o);
const row = (x, y, w, h, cols, cells, o = {}) => pos('row', x, y, w, h,
  cells.map((c) => `<div>${c}</div>`).join(''), { ...o, s: `grid-template-columns:${cols}` });

// captura de pantalla del teléfono (720x1600). cap: epígrafe debajo
const phone = (x, y, w, src, cap, o = {}) => pos('shot phone', x, y, w, 0,
  `<img src="${src}" alt="">${cap ? `<div class="cap">${cap}</div>` : ''}`, o);

// video de la app en el marco del teléfono (720x1600, sin audio). rate: velocidad de reproducción.
// Arranca cuando aparece su caja y se pausa al cambiar de diapositiva (ver deck.js)
const clip = (x, y, w, src, rate = 1, o = {}) => pos('shot phone', x, y, w, 0,
  `<video src="${src}" data-rate="${rate}" muted playsinline preload="auto"></video>`, o);

const SLIDES = [];
// WHO: quién habla en las diapositivas que siguen (se ve arriba a la derecha)
let WHO = '';
const S = (ch, kicker, title, ...html) => SLIDES.push({ ch, kicker, title, who: WHO, html: html.join('') });
