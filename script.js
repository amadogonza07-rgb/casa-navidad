const $ = s => document.querySelector(s);
const NS = 'http://www.w3.org/2000/svg';
const azar = lista => lista[Math.floor(Math.random() * lista.length)];

/* ---------- MÚSICA Y SONIDOS (generados, no necesitas archivos) ---------- */
let audio, musica = false, reloj;
const NOTAS = { C:261.6, D:293.7, E:329.6, F:349.2, G:392, A:440, B:493.9, c:523.3, d:587.3, e:659.3, f:698.5, g:784 };
// Noche de paz y Jingle Bells (melodías tradicionales): nota + duración
const CANCIONES = [
  'G1.5 A.5 G1 E3 G1.5 A.5 G1 E3 d2 d1 B3 c2 c1 G3 A2 A1 c1.5 B.5 A1 G1.5 A.5 G1 E3',
  'E1 E1 E2 E1 E1 E2 E1 G1 C1.5 D.5 E4 F1 F1 F1.5 F.5 F1 E1 E1 E.5 E.5 E1 D1 D1 E1 D2 G2'
];
function tono(f, inicio, dur, vol = .15, tipo = 'sine') {
  const o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime + inicio;
  o.type = tipo; o.frequency.value = f;
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(vol, t + .02);
  g.gain.exponentialRampToValueAtTime(.001, t + dur);
  o.connect(g).connect(audio.destination);
  o.start(t); o.stop(t + dur);
}
let bus = [], cancion = 0;
function tocar() {
  let t = 0;
  for (const n of CANCIONES[cancion++ % 2].split(' ')) {
    const dur = parseFloat(n.slice(1)) * .42, ini = t;
    bus.push(setTimeout(() => { tono(NOTAS[n[0]], 0, dur * 1.3, .12, 'triangle'); tono(NOTAS[n[0]] * 2, 0, dur, .03); }, ini * 1000));
    t += dur;
  }
  reloj = setTimeout(tocar, (t + 1.5) * 1000);
}
function alternarMusica(encender = !musica) {
  musica = encender;
  clearTimeout(reloj); bus.forEach(clearTimeout); bus = [];
  if (musica) { audio.resume(); tocar(); }
  $('#sonido').textContent = musica ? '🔇 Pausar música' : '🔊 Música';
}
const campanitas = () => [1047, 1319, 1568, 2093].forEach((f, i) => tono(f, i * .09, .6, .08));
const jojo = () => [0, .35, .7].forEach(t => { tono(150, t, .28, .2, 'sawtooth'); tono(110, t + .12, .2, .15, 'triangle'); });
const crepitar = () => { for (let i = 0; i < 25; i++) tono(80 + Math.random() * 900, Math.random() * 1.5, .04, .08, 'square'); };

/* ---------- EFECTOS ---------- */
function lluvia(simbolos, n = 35) {
  for (let i = 0; i < n; i++) {
    const p = document.createElement('span');
    p.className = 'particula';
    p.textContent = azar(simbolos);
    p.style.left = innerWidth / 2 + 'px';
    p.style.top = innerHeight / 2 + 'px';
    p.style.fontSize = 14 + Math.random() * 24 + 'px';
    p.style.setProperty('--x', (Math.random() - .5) * innerWidth + 'px');
    p.style.setProperty('--y', (Math.random() - .6) * innerHeight + 'px');
    // si hay una tarjeta abierta, los efectos van dentro para verse encima
    (document.querySelector('dialog[open]') || $('#efectos')).appendChild(p);
    setTimeout(() => p.remove(), 2400);
  }
}
function tarjeta(icono, titulo, texto) {
  $('#t-icono').textContent = icono;
  $('#t-titulo').textContent = titulo;
  $('#t-texto').textContent = texto;
  if (!$('#tarjeta').open) $('#tarjeta').showModal();
}

/* ---------- NIEVE, LUCES Y REGALOS ---------- */
function crear(tipo, atributos, padre) {
  const e = document.createElementNS(NS, tipo);
  for (const k in atributos) e.setAttribute(k, atributos[k]);
  padre.appendChild(e);
  return e;
}
for (let i = 0; i < 45; i++) {
  const c = crear('circle', { cx: 450 + Math.random() * 260, cy: 70, r: 1 + Math.random() * 3, class: 'copo' }, $('#nieve'));
  c.style.animationDuration = 3 + Math.random() * 4 + 's';
  c.style.animationDelay = -Math.random() * 6 + 's';
}
const COLORES = ['#ff5a4d', '#ffc94a', '#6fc3ff', '#8dff9a', '#fff0d0'];
[[1012,185],[980,260],[1042,305],[958,355],[1000,330],[1065,385],[935,435],[1005,430],[1050,455],[915,525],[965,500],[1020,535],[1095,505],[885,575],[1010,580],[1085,575]]
  .forEach(([x, y], i) => {
    const l = crear('g', { fill: COLORES[i % 5], class: 'luz' }, $('#luces'));
    crear('circle', { cx: x, cy: y, r: 13, opacity: .22 }, l);
    crear('circle', { cx: x, cy: y, r: 3.5 }, l);
    l.style.animationDelay = -(i % 4) * .4 + 's';
  });

const REGALOS = [
  ['💖', 'Amor', 'Que nunca te falte un abrazo cálido ni alguien que te diga cuánto vales. Eres muy querido.'],
  ['🌟', 'Sueños', 'Ese sueño que guardas en silencio merece una oportunidad. Que el próximo año des el primer paso.'],
  ['🍀', 'Salud', 'Que la salud te acompañe cada día y tengas fuerzas para disfrutar lo que amas.'],
  ['👨‍👩‍👧‍👦', 'Familia', 'Que tu mesa esté llena de risas, historias repetidas y personas que te hacen sentir en casa.'],
  ['🕊️', 'Paz', 'Te regalo calma para tu corazón. Lo que hoy pesa, poco a poco se hará más ligero.'],
  ['😄', 'Alegría', 'Que te sobren motivos para reír hasta que te duela la panza.'],
  ['🤝', 'Gratitud', 'Gracias por existir. Tu presencia hace más bonito el mundo de quienes te rodean.'],
  ['🎆', 'Año Nuevo', 'Que 2027 te traiga puertas abiertas, buenas noticias y muchos momentos para recordar.']
];
const abiertos = new Set();
REGALOS.forEach(([icono, titulo, texto], i) => {
  const x = 800 + (i % 4) * 95, y = 630 + Math.floor(i / 4) * 85;
  const g = crear('g', { class: 'toca' }, $('#regalos'));
  dibujarRegalo(g, x, y, i);
  g.addEventListener('click', e => {
    e.stopPropagation();
    ir('regalos');
    g.classList.add('abierto');
    abiertos.add(i);
    campanitas();
    tarjeta(icono, `Regalo de ${titulo}`, texto);
    lluvia([icono, '✨', '🎉']);
    if (abiertos.size === REGALOS.length)
      $('#texto').textContent = `¡Abriste los 8 regalos! El más grande eres tú. 💝`;
  });
});

/* ---------- VISITAR CADA RINCÓN ---------- */
const VISTAS = {
  sala:     { caja: [0, 0, 1200, 800], texto: 'Bienvenido a casa. Toca lo que quieras visitar. ✨', acciones: [] },
  santa:    { caja: [390, 350, 420, 370], texto: '🎅 ¡Jo, jo, jo! Qué alegría verte.', acciones: [
    ['Hablar con Santa', () => { jojo(); $('#santa').classList.remove('saluda'); void $('#santa').offsetWidth; $('#santa').classList.add('saluda');
      $('#texto').textContent = '🎅 ' + azar(['Revisé mi lista: estás entre las personas de gran corazón.', '¡Jo, jo, jo! El mejor regalo es el tiempo con quien amas.', 'Vi cuando ayudaste sin que nadie te lo pidiera. ¡Bien hecho!', 'No dejes de creer, sobre todo en ti.']); }],
    ['Galleta de Mamá Noel', () => { campanitas(); lluvia(['🍪', '🥛', '❤️'], 20);
      $('#texto').textContent = '🤶 ' + azar(['Toma, recién horneada y con mucho cariño.', 'Abrígate bien, corazón. Y come algo calientito.', 'Descansa también, que has hecho mucho este año.']); }]
  ] },
  chimenea: { caja: [40, 210, 360, 450], texto: '🔥 El fuego está calientito. Pide un deseo.', acciones: [
    ['Echar leña', () => { crepitar(); const f = $('#fuego'); f.style.cssText = 'transform-origin:220px 620px;transform:scale(1.25);transition:.5s'; setTimeout(() => f.style.transform = 'scale(1)', 2500); }],
    ['Pedir un deseo', () => { campanitas(); crepitar(); lluvia(['✨', '⭐', '🔥']);
      tarjeta('🌠', 'Tu deseo va en camino', 'Cierra los ojos, piénsalo muy fuerte...\nLas chispas ya lo llevan hasta las estrellas.'); }],
    ['Mirar en las medias', () => { campanitas(); tarjeta('🧦', 'Una notita escondida', azar(['Vale por un abrazo muy largo.', 'Vale por una tarde de chocolate caliente juntos.', 'Vale por una película y palomitas, tú eliges.', 'Vale por una llamada para ponernos al día.'])); }]
  ] },
  arbol:    { caja: [840, 60, 340, 600], texto: '🎄 El árbol brilla para ti.', acciones: [
    ['Cambiar luces', () => { campanitas(); document.querySelectorAll('.luz').forEach(l => l.setAttribute('fill', azar(COLORES))); }],
    ['Encender la estrella', () => { campanitas(); lluvia(['⭐', '🌟', '✨'], 60); $('#texto').textContent = '🌟 Que esta estrella ilumine tu camino todo el año.'; }]
  ] },
  regalos:  { caja: [775, 560, 420, 230], texto: '🎁 Toca cada regalo: hay 8 mensajes para ti.', acciones: [] }
};

let actual = [0, 0, 1200, 800], cuadro;
function ir(nombre) {
  const v = VISTAS[nombre], desde = [...actual], t0 = performance.now();
  cancelAnimationFrame(cuadro);
  (function mover(t) {
    const p = Math.min(Math.max((t - t0) / 800, 0), 1), s = p * p * (3 - 2 * p);
    actual = desde.map((n, i) => n + (v.caja[i] - n) * s);
    $('#escena').setAttribute('viewBox', actual.join(' '));
    if (p < 1) cuadro = requestAnimationFrame(mover);
  })(t0);
  $('#texto').textContent = v.texto;
  $('#acciones').replaceChildren(...v.acciones.map(([nombreBoton, accion]) => {
    const b = document.createElement('button');
    b.textContent = nombreBoton; b.onclick = accion;
    return b;
  }));
}
document.querySelectorAll('nav button').forEach(b => b.onclick = () => ir(b.dataset.v));
['santa', 'chimenea', 'arbol'].forEach(id => $('#' + id).addEventListener('click', () => ir(id)));
$('#senora').addEventListener('click', () => ir('santa'));
$('#ventana').addEventListener('click', () => { campanitas(); lluvia(['❄️', '🛷', '🦌']); $('#texto').textContent = '🛷 ¡Mira! El trineo cruza el cielo.'; });

/* ---------- ENTRAR ---------- */
$('#entrar').onclick = () => {
  audio = audio || new (window.AudioContext || window.webkitAudioContext)();
  $('#portada').classList.add('fuera');
  alternarMusica(true);
  ir('sala');
};
$('#sonido').onclick = () => alternarMusica();
