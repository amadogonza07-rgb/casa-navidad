/* Dibuja la sala con texturas, sombras y luz. Todo es generado por código. */
(() => {
const NS = 'http://www.w3.org/2000/svg', svg = document.getElementById('escena');
let semilla = 7;
const rnd = (a = 0, b = 1) => a + (b - a) * ((semilla = (semilla * 16807) % 2147483647) / 2147483647);
function el(t, a = {}, p = svg) {
  const e = document.createElementNS(NS, t);
  for (const k in a) e.setAttribute(k, a[k]);
  p.appendChild(e); return e;
}
const G = (p, a) => el('g', a, p);
const R = (p, x, y, w, h, fill, a = {}) => el('rect', { x, y, width: w, height: h, fill, ...a }, p);
const C = (p, cx, cy, r, fill, a = {}) => el('circle', { cx, cy, r, fill, ...a }, p);
const E = (p, cx, cy, rx, ry, fill, a = {}) => el('ellipse', { cx, cy, rx, ry, fill, ...a }, p);
const P = (p, d, fill = 'none', a = {}) => el('path', { d, fill, ...a }, p);
const S = (p, d, stroke, w, a = {}) => P(p, d, 'none', { stroke, 'stroke-width': w, 'stroke-linecap': 'round', ...a });
const u = id => `url(#${id})`;

const defs = el('defs');
function grad(id, colores, a = {}, tipo = 'linearGradient') {
  const g = el(tipo, { id, ...a }, defs);
  colores.forEach(([o, c, op = 1]) => el('stop', { offset: o, 'stop-color': c, 'stop-opacity': op }, g));
}
const V = { x1: 0, y1: 0, x2: 0, y2: 1 }, H = { x1: 0, y1: 0, x2: 1, y2: 0 };
grad('pared', [[0, '#2c1418'], [.6, '#5d2a2c'], [1, '#3b1a1d']], { ...V, gradientUnits: 'userSpaceOnUse', y1: -100, y2: 640 });
grad('terciopelo', [[0, '#5e0710'], [.35, '#b5121f'], [.6, '#c91a27'], [1, '#56060e']], H);
grad('vino', [[0, '#3f0913'], [.4, '#861628'], [1, '#380711']], H);
grad('piel', [[0, '#f6cdb0'], [.7, '#dea585'], [1, '#b87b60']], { cx: .42, cy: .38, r: .65 }, 'radialGradient');
grad('rubor', [[0, '#c9584e', .65], [1, '#c9584e', 0]], {}, 'radialGradient');
grad('cuero', [[0, '#4a4340'], [.4, '#1b1716'], [1, '#060505']], V);
grad('oro', [[0, '#fff0b0'], [.45, '#d4a638'], [.7, '#8a651a'], [1, '#e8c766']], { x1: 0, y1: 0, x2: 1, y2: 1 });
grad('madera', [[0, '#8b5a33'], [.5, '#5d3619'], [1, '#2f1a0c']], V);
grad('noche', [[0, '#050b1f'], [1, '#27406b']], V);
grad('calor', [[0, '#ff9a3c', .42], [1, '#ff9a3c', 0]], {}, 'radialGradient');
grad('sombra', [[0, '#000', .55], [1, '#000', 0]], {}, 'radialGradient');
grad('vineta', [[.55, '#000', 0], [1, '#000', .55]], { cx: 600, cy: 440, r: 900, gradientUnits: 'userSpaceOnUse' }, 'radialGradient');
grad('brillo', [[0, '#fff', .8], [1, '#fff', 0]], {}, 'radialGradient');
grad('luzvela', [[0, '#ffd98a', .8], [1, '#ffb040', 0]], {}, 'radialGradient');
el('rect', { x: 450, y: 90, width: 260, height: 210 }, el('clipPath', { id: 'cv' }, defs));

/* ---- pared y piso ---- */
R(svg, -1500, -1500, 4200, 2120, u('pared'));
for (let x = -1500; x < 2700; x += 46) R(svg, x, -1500, 18, 2100, '#fff', { opacity: .022 });
R(svg, -1500, 596, 4200, 26, u('madera'));
R(svg, -1500, 622, 4200, 1800, '#3a2212');
const tonos = ['#6d4123', '#7a4a29', '#63391d', '#83522e', '#704526'];
[622, 648, 680, 718, 764, 820].reduce((y, sig) => {
  for (let x = -600 + rnd(-90, 0); x < 1800;) {
    const w = rnd(150, 320);
    R(svg, x, y, w - 2, sig - y - 2, tonos[Math.floor(rnd(0, 5))]);
    for (let i = 0; i < 3; i++) S(svg, `M${x + 8} ${y + rnd(4, sig - y - 6)}q${w / 3} ${rnd(-4, 4)} ${w / 1.4} ${rnd(-2, 2)}`, '#2e1a0c', rnd(.6, 1.6), { opacity: .45 });
    x += w;
  }
  return sig;
});

/* ---- alfombra ---- */
E(svg, 600, 718, 345, 68, '#4d1017');
[[320, 60, '#b08d4f', 4], [296, 53, '#1f4234', 16], [262, 45, '#c7a96a', 2], [225, 37, '#7c1b24', 9]]
  .forEach(([rx, ry, c, w]) => E(svg, 600, 718, rx, ry, 'none', { stroke: c, 'stroke-width': w }));

/* ---- ventana ---- */
const ventana = G(svg, { id: 'ventana', class: 'toca' });
const vista = G(ventana, { 'clip-path': u('cv') });
R(vista, 450, 90, 260, 210, u('noche'));
for (let i = 0; i < 40; i++) C(vista, rnd(450, 710), rnd(90, 220), rnd(.4, 1.2), '#dfe8ff', { opacity: rnd(.3, .9) });
C(vista, 662, 138, 48, u('brillo'), { opacity: .5 }); C(vista, 662, 138, 22, '#f4efd8');
C(vista, 655, 132, 5, '#d8d2b8'); C(vista, 669, 145, 3.5, '#d8d2b8');
const trineo = G(G(vista, { id: 'trineo' }), { fill: '#0a0c14', stroke: '#0a0c14' });
[0, 34].forEach(dx => {
  E(trineo, dx, 0, 12, 5.5);
  S(trineo, `M${dx - 8} 0l-5 -10M${dx - 13} -10l-7 -3M${dx - 13} -10l-4 -9l5 -5M${dx - 17} -19l-6 -3`, '#0a0c14', 2.5);
  S(trineo, `M${dx - 7} 3l-9 9M${dx - 3} 4l-2 11M${dx + 7} 4l9 8M${dx + 9} 2l12 5`, '#0a0c14', 2.2);
});
S(trineo, 'M42 -2L66 2', '#0a0c14', 1);
P(trineo, 'M62 -4q6 14 30 9l8 -16q-6 3 -12 0l-4 8z'); C(trineo, 82, -12, 7); S(trineo, 'M58 12q24 6 46 -4q5 -3 3 -7', '#0a0c14', 2.5);
P(vista, 'M450 300V262Q500 235 560 262T710 248V300Z', '#b9c8e0');
[[470, 268, 46], [492, 272, 30], [682, 262, 52], [655, 272, 34]].forEach(([x, y, h]) =>
  P(vista, `M${x} ${y - h}l${h * .22} ${h * .4}h-${h * .1}l${h * .22} ${h * .35}h-${h * .11}l${h * .2} ${h * .28}H${x - h * .43}l${h * .2} -${h * .28}h-${h * .11}l${h * .22} -${h * .35}h-${h * .1}z`, '#0d2023'));
P(vista, 'M450 300V278Q540 258 610 285T710 278V300Z', '#e6eefb');
G(vista, { id: 'nieve', fill: '#fff' });
S(ventana, 'M450 90H710V300H450ZM580 90V300M450 195H710', u('madera'), 13);
R(ventana, 434, 302, 292, 15, u('madera'), { rx: 3 });
S(ventana, 'M445 92q60 -14 130 0M585 92q60 -14 130 0', '#dbe6f5', 2, { opacity: .25 });
[[398, 1], [762, -1]].forEach(([x, s]) => {
  const c = G(ventana, { transform: `translate(${x} 70) scale(${s} 1)` });
  P(c, 'M0 0H62Q54 110 26 160Q50 200 56 265H0Z', u('vino'));
  [12, 28, 44].forEach(i => S(c, `M${i} 4Q${i + 4} 100 22 160Q${i} 200 ${i} 262`, '#25040b', 3, { opacity: .5 }));
  S(c, 'M4 160Q25 172 34 155', u('oro'), 6);
});
R(svg, 385, 62, 390, 9, u('oro'), { rx: 4 });

/* ---- chimenea ---- */
const chim = G(svg, { id: 'chimenea', class: 'toca' });
function ladrillos(x0, y0, w, h) {
  R(chim, x0, y0, w, h, '#4b302a');
  const colores = ['#8e3f2e', '#9d4a35', '#7d3527', '#a65a40', '#87432f'];
  for (let y = y0, f = 0; y < y0 + h; y += 24, f++)
    for (let x = x0 - (f % 2) * 28; x < x0 + w; x += 56) {
      const a = Math.max(x, x0), an = Math.min(x + 53, x0 + w) - a;
      if (an <= 2) continue;
      R(chim, a, y, an, Math.min(21, y0 + h - y), colores[Math.floor(rnd(0, 5))], { rx: 2 });
      for (let i = 0; i < 4; i++) C(chim, a + rnd(0, an), y + rnd(2, 18), rnd(.5, 2), rnd() < .5 ? '#3d1a12' : '#c98a6c', { opacity: .5 });
    }
}
ladrillos(95, -40, 250, 345); ladrillos(70, 330, 300, 310);
P(chim, 'M128 640V500Q220 412 312 500V640Z', '#0d0705', { stroke: '#2d1a15', 'stroke-width': 10 });
for (let y = 520; y < 620; y += 20) S(chim, `M140 ${y}H300`, '#2b150f', 1.5);
E(chim, 220, 590, 95, 80, u('calor'));
const fuego = G(chim, { id: 'fuego' });
[['#9c1f0c', 'M155 615Q140 555 185 510Q188 548 215 450Q250 510 248 548Q275 535 272 500Q318 570 285 615Z', ''],
 ['#e4531a', 'M165 615Q158 560 198 525Q198 560 224 478Q255 535 246 565Q270 560 275 540Q295 590 270 615Z', 'l2'],
 ['#ffa21f', 'M180 615Q175 572 205 548Q210 575 226 515Q262 568 255 615Z', 'l3'],
 ['#fff0a0', 'M198 615Q200 585 221 558Q244 595 238 615Z', 'l2']]
  .forEach(([c, d, k]) => P(fuego, d, c, { class: 'llama ' + k, opacity: .93 }));
[[150, 630, 285, 606], [155, 606, 290, 630], [165, 634, 275, 632]].forEach(([a, b, c, d]) => {
  S(chim, `M${a} ${b}L${c} ${d}`, '#3b210f', 19);
  S(chim, `M${a} ${b - 4}L${c} ${d - 4}`, '#6e4423', 3);
  E(chim, a, b, 7, 9, '#a97a48');
});
for (let i = 0; i < 40; i++) C(chim, rnd(155, 285), rnd(622, 642), rnd(1, 3), rnd() < .5 ? '#ff7a1a' : '#ffc23d', { class: 'luz' });
S(chim, 'M135 640V556M160 640V556M185 640V556M255 640V556M280 640V556M305 640V556M130 556H190M250 556H310', '#141110', 4, { opacity: .85 });
R(chim, 52, 634, 336, 18, '#8d8781', { rx: 3 });
R(chim, 48, 298, 344, 20, u('madera'), { rx: 3 }); R(chim, 62, 318, 316, 16, '#3c2110');
function guirnalda(p, x0, x1, y, caida) {
  for (let i = 0; i < 520; i++) {
    const t = rnd(), x = x0 + (x1 - x0) * t, cy = y + Math.sin(t * Math.PI * 3) ** 2 * caida + rnd(-4, 4);
    S(p, `M${x} ${cy}l${rnd(-13, 13)} ${rnd(-9, 11)}`, ['#173d26', '#22573a', '#2f6b45', '#4a7a4f'][i % 4], 1.6);
  }
  for (let i = 0; i < 14; i++) { const t = (i + .5) / 14; C(p, x0 + (x1 - x0) * t, y + Math.sin(t * Math.PI * 3) ** 2 * caida, 4.5, i % 3 ? '#a3121f' : u('oro')); }
}
const medias = G(chim, { id: 'medias' });
[[92, '#8f111c'], [200, '#1e5136'], [308, '#8f111c']].forEach(([x, c]) => {
  P(medias, `M${x} 322h34v58q2 26 -30 27h-18q-18 -18 14 -30z`, c, { stroke: '#2a0a0c' });
  for (let y = 348; y < 376; y += 6) S(medias, `M${x + 3} ${y}l5 4l5 -4l5 4l5 -4l5 4l5 -4`, '#e8dcc4', 1.2, { opacity: .7 });
  R(medias, x - 4, 320, 42, 18, '#eee6d6', { rx: 7 });
  for (let i = 0; i < 40; i++) S(medias, `M${x - 3 + rnd(0, 40)} ${322 + rnd(0, 14)}l${rnd(-3, 3)} 3`, '#fff', 1.4);
});
guirnalda(chim, 55, 385, 300, 18);
[105, 335].forEach(x => {
  C(chim, x, 240, 36, u('luzvela'));
  R(chim, x - 9, 250, 18, 46, '#ece0c4', { rx: 3 }); R(chim, x - 13, 292, 26, 8, u('oro'), { rx: 3 });
  P(chim, `M${x} 226q10 14 0 23q-10 -9 0 -23`, '#ffd66b', { class: 'vela' });
});
R(chim, 188, 288, 64, 10, u('madera')); P(chim, 'M192 290v-22q0 -30 28 -30t28 30v22z', u('madera'));
C(chim, 220, 266, 20, '#efe6cf', { stroke: u('oro'), 'stroke-width': 4 }); S(chim, 'M220 266v-13M220 266l9 5', '#231a10', 2.2);

/* ---- árbol ---- */
const arbol = G(svg, { id: 'arbol', class: 'toca' });
E(arbol, 1010, 640, 165, 22, u('sombra'));
R(arbol, 992, 540, 36, 90, u('madera'));
P(arbol, 'M965 600h90l-13 45h-64z', u('vino')); R(arbol, 960, 595, 100, 10, u('oro'), { rx: 3 });
P(arbol, 'M1010 135L1095 360L1150 575Q1010 615 870 575L925 360Z', '#0d2a19', { opacity: .9 });
const agujas = ['', '', '', '', ''];
for (let i = 0; i < 4200; i++) {
  const t = Math.sqrt(rnd()), y = 135 + t * 450, medio = 12 + t * 150 * (.82 + .18 * ((t * 7) % 1));
  const lado = rnd(-1, 1), x = 1010 + lado * medio;
  agujas[Math.floor(rnd(0, 4.99))] += `M${x | 0} ${y | 0}l${(lado * rnd(4, 17) + rnd(-5, 5)) | 0} ${rnd(-2, 13) | 0}`;
}
['#123a22', '#1b4c2d', '#245c37', '#2f6d42', '#4b8556'].forEach((c, i) => S(arbol, agujas[i], c, 1.8));
S(arbol, 'M965 245Q1010 285 1055 235M940 340Q1015 400 1085 325M918 440Q1000 510 1105 415M885 530Q1010 605 1135 515', u('oro'), 3, { 'stroke-dasharray': '1 7' });
const esfera = ['#a80f1f', '#c9992e', '#1d4f86', '#c8ccd4'];
[[995,215],[1035,270],[975,315],[1050,350],[950,400],[1010,385],[1075,430],[985,455],[925,495],[1040,500],[900,560],[975,545],[1055,565],[1115,540]]
  .forEach(([x, y], i) => {
    R(arbol, x - 4, y - 17, 8, 6, u('oro'));
    C(arbol, x, y, 13, esfera[i % 4]); C(arbol, x, y, 13, u('sombra'), { opacity: .45 }); E(arbol, x - 4, y - 5, 5, 4, u('brillo'));
  });
G(arbol, { id: 'luces' });
C(arbol, 1010, 128, 48, u('luzvela'));
P(arbol, 'M1010 96l9 23 25 2-19 16 6 24-21-13-21 13 6-24-19-16 25-2z', u('oro'), { id: 'estrella' });

/* ---- personas ---- */
function pelo(p, n, cx, cy, rx, ry, largo, colores = ['#fff', '#e9e9ec', '#cfd0d6', '#f6f3ee']) {
  const d = colores.map(() => '');
  for (let i = 0; i < n; i++) {
    const a = rnd(0, 6.283), r = Math.sqrt(rnd()), x = cx + Math.cos(a) * r * rx, y = cy + Math.sin(a) * r * ry, l = rnd(largo * .5, largo);
    d[i % d.length] += `M${x.toFixed(1)} ${y.toFixed(1)}q${rnd(-5, 5).toFixed(1)} ${(l / 2).toFixed(1)} ${rnd(-3, 3).toFixed(1)} ${l.toFixed(1)}`;
  }
  d.forEach((t, i) => S(p, t, colores[i], 1.3));
}
function ojos(p, y, sep) {
  [-sep, sep].forEach(x => {
    E(p, x, y, 5.5, 3, '#f7f1ea'); C(p, x, y, 2.6, '#40607a'); C(p, x, y, 1.3, '#101010'); C(p, x - 1, y - 1, .8, '#fff');
    S(p, `M${x - 7} ${y - 1}q7 -5 14 0`, '#8a5340', 1.6);
    S(p, `M${x - 6} ${y + 4}q6 2 12 0`, '#b0735b', .9);
  });
}
/* Santa */
const santa = G(svg, { id: 'santa', class: 'toca' });
const sp = G(santa, { transform: 'translate(505 470)' });
E(sp, 0, 222, 110, 17, u('sombra'));
const sr = G(sp, { class: 'respira' });
[-1, 1].forEach(s => {
  P(sr, `M${s * 8} 130h${s * 46}l${s * -4} 66h${s * -36}z`, u('vino'));
  P(sr, `M${s * 14} 182h${s * 33}v20q${s * 22} 4 ${s * 22} 18q${s * -30} 7 ${s * -57} 0z`, u('cuero'));
  S(sr, `M${s * 18} 190v18`, '#77706c', 2);
});
P(sr, 'M-45 28Q0 14 45 28Q70 55 66 105L80 172Q0 190 -80 172L-66 105Q-70 55 -45 28Z', u('terciopelo'));
S(sr, 'M-34 55q8 40 -4 62M38 50q-10 45 6 66M-48 135l-10 34M46 135l14 32', '#4d050c', 4, { opacity: .5 });
pelo(sr, 260, 0, 108, 9, 70, 6);
pelo(sr, 420, 0, 171, 80, 7, 6);
R(sr, -69, 108, 138, 24, u('cuero'), { rx: 4 });
R(sr, -19, 103, 38, 34, 'none', { stroke: u('oro'), 'stroke-width': 7, rx: 4 }); S(sr, 'M-3 120h20', u('oro'), 4);
function brazo(p, d, mx, my) {
  S(p, d, '#6d0812', 31); S(p, d, '#b5121f', 23);
  pelo(p, 90, mx, my, 16, 9, 5);
  E(p, mx, my + 18, 13, 17, u('cuero'));
}
brazo(sr, 'M-48 46Q-86 80 -86 126', -86, 127);
const mano = G(sr, { class: 'mano' });
S(mano, 'M48 46Q92 66 100 22', '#6d0812', 31); S(mano, 'M48 46Q92 66 100 22', '#b5121f', 23);
pelo(mano, 90, 101, 18, 16, 8, 5);
P(mano, 'M90 14q-8 -30 6 -34q4 -1 5 10q2 -16 8 -14q5 1 3 16q5 -12 9 -9q4 3 -3 16q-2 14 -12 18z', u('cuero'));
E(sr, 0, -14, 30, 37, u('piel'));
[-31, 31].forEach(x => { E(sr, x, -8, 6, 10, u('piel')); pelo(sr, 90, x, -6, 8, 14, 22); });
pelo(sr, 800, 0, 33, 31, 36, 24);
ojos(sr, -19, 12);
pelo(sr, 45, -13, -30, 9, 2, 3); pelo(sr, 45, 13, -30, 9, 2, 3);
[-18, 18].forEach(x => E(sr, x, -5, 11, 9, u('rubor')));
S(sr, 'M-3 -18q-1 12 -5 17', '#bd7d63', 1.4);
E(sr, 0, -1, 8.5, 7.5, u('piel')); E(sr, 0, 1, 8, 6, u('rubor'));
E(sr, 0, 17, 9, 4, '#8c3b38');
[-1, 1].forEach(s => { for (let i = 0; i < 70; i++) S(sr, `M${s * rnd(0, 5)} ${rnd(5, 11)}q${s * rnd(8, 18)} ${rnd(-2, 7)} ${s * rnd(18, 34)} ${rnd(4, 18)}`, i % 3 ? '#f4f4f6' : '#c9cad1', 1.2); });
P(sr, 'M-33 -37Q-28 -86 18 -84Q58 -80 68 -28L56 -20Q46 -54 33 -37Z', u('terciopelo'));
S(sr, 'M-32 -38Q0 -50 32 -38', '#eee9e0', 16); pelo(sr, 420, 0, -43, 36, 8, 6);
C(sr, 63, -22, 11, '#eee9e0'); pelo(sr, 150, 63, -25, 12, 12, 6);
/* Mamá Noel */
const sra = G(svg, { id: 'senora', class: 'toca' });
const mp = G(sra, { transform: 'translate(697 485)' });
E(mp, 0, 208, 100, 15, u('sombra'));
const mr = G(mp, { class: 'respira r2' });
[-16, 16].forEach(x => E(mr, x, 198, 17, 8, u('cuero')));
P(mr, 'M-24 30Q0 20 24 30L34 88Q60 130 70 192Q0 210 -70 192Q-60 130 -34 88Z', u('vino'));
S(mr, 'M-28 110L-46 190M0 118V197M28 110L46 190', '#2a040c', 4, { opacity: .55 });
pelo(mr, 380, 0, 190, 70, 6, 6);
P(mr, 'M-19 58H19L22 90H-22ZM-28 92H28L40 165Q0 174 -40 165Z', '#ece6da');
S(mr, 'M-30 90H30', '#c9c0b0', 7); S(mr, 'M-19 58L-24 34M19 58L24 34M-14 108L-22 160M14 108L22 160', '#cfc6b5', 3);
[-1, 1].forEach(s => { S(mr, `M${s * 27} 42Q${s * 55} 80 ${s * 34} 108`, '#5c0c1b', 21); pelo(mr, 40, s * 34, 107, 11, 7, 4); });
E(mr, 0, 114, 48, 9, '#e9ecef', { stroke: '#9aa0a8' });
[[-22, 108], [0, 105], [22, 108]].forEach(([x, y]) => {
  E(mr, x, y, 13, 8, '#b9803f'); E(mr, x - 1, y - 2, 10, 5, '#d29a54');
  [[-5, -1], [3, -3], [5, 2], [-1, 2]].forEach(([a, b]) => C(mr, x + a, y + b, 1.6, '#3f2110'));
});
[-30, 30].forEach(x => E(mr, x, 114, 7, 9, u('piel'), { transform: `rotate(${x} ${x} 114)` }));
R(mr, -9, 14, 18, 20, '#d39a7c');
P(mr, 'M-25 28Q0 46 25 28L17 43Q0 50 -17 43Z', '#ece6da');
C(mr, 0, -48, 19, '#c4c5cc'); pelo(mr, 260, 0, -54, 19, 17, 8);
E(mr, 0, -7, 28, 33, u('piel'));
P(mr, 'M-30 2Q-38 -44 0 -45Q38 -44 30 2Q27 -26 6 -32Q-18 -24 -30 2Z', '#cfd0d6');
[-21, 0, 21].forEach(x => pelo(mr, 130, x, -34 + Math.abs(x) / 3, 13, 8, 9));
ojos(mr, -8, 11);
S(mr, 'M-18 -16q7 -4 13 -1M5 -17q6 -3 13 1', '#9a938f', 1.8);
S(mr, 'M-21 -8a10 9 0 1 0 20 0a10 9 0 1 0 -20 0M1 -8a10 9 0 1 0 20 0a10 9 0 1 0 -20 0M-1 -10h2', '#b8913f', 1.4);
[-17, 17].forEach(x => E(mr, x, 6, 10, 8, u('rubor')));
S(mr, 'M0 -7q2 10 -4 12q4 3 9 0', '#b87459', 1.3);
P(mr, 'M-10 13q5 -3 10 0q5 -3 10 0q-10 11 -20 0z', '#a8454a');

/* ---- luz ---- */
const luz = G(svg, { 'pointer-events': 'none' });
E(luz, 220, 590, 480, 330, u('calor'), { class: 'parpadeo' });
E(luz, 1010, 380, 260, 300, u('calor'), { opacity: .3 });

/* ---- regalos (contenedor) y viñeta ---- */
G(svg, { id: 'regalos' });
R(svg, -1500, -1500, 4200, 3800, u('vineta'), { 'pointer-events': 'none' });

window.dibujarRegalo = (g, x, y, i) => {
  const [c, d, cinta] = [['#a3121f', '#5a0710', '#e3bd55'], ['#1f5c40', '#0f3323', '#b3202c'], ['#1d3f6e', '#0e2140', '#d6dae2'], ['#d9cdb4', '#9c8f76', '#8f111c']][(i + Math.floor(i / 4)) % 4];
  E(g, x + 42, y + 62, 56, 9, u('sombra'));
  R(g, x, y, 68, 60, c); P(g, `M${x + 68} ${y}l13 -10v58l-13 12z`, d);
  R(g, x, y, 68, 60, u('sombra'), { opacity: .2 });
  for (let k = 0; k < 14; k++) C(g, x + rnd(5, 62), y + rnd(8, 54), 1.6, cinta, { opacity: .55 });
  R(g, x + 29, y, 11, 60, cinta); R(g, x, y + 27, 68, 9, cinta);
  const tapa = G(g, { class: 'tapa' });
  P(tapa, `M${x - 3} ${y - 4}l14 -11h73l-13 11z`, c, { stroke: d });
  R(tapa, x - 3, y - 4, 74, 14, c); R(tapa, x + 29, y - 4, 11, 14, cinta);
  P(tapa, `M${x + 36} ${y - 10}c-32 -26 -34 8 0 0c34 8 32 -26 0 0l-16 12M${x + 36} ${y - 10}l18 13`, 'none', { stroke: cinta, 'stroke-width': 5, 'stroke-linecap': 'round' });
  C(tapa, x + 36, y - 10, 5, cinta);
};
})();
