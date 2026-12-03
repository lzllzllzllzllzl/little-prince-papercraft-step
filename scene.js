// ─────────────────────────────────────────────────────────────────────────────
// PAPER SPEC — The Little Prince: a paper voyage across a star map
// BRIEF      An interactive three.js papercraft HTML. The prince flies a paper airship
//            from B612 to the Earth desert along one clear route, visiting eight places
//            in story order. Each stop has its own original scene and a readable flag.
// SUBJECT    A exquisite indigo star map, eight tiny pop-up planets, a travelling airship.
// STOCK      Cool cream cardstock over an indigo printed sheet; kraft backs; clean cuts.
// PALETTE    Map #26324f / wash #34415f; route #efc85c; cream #fff2d6; ink #20263e;
//            rose #c95858; fox #d98645; sage #708a52; gold #e8bf5c; shadow #3b2f63.
// LIGHT      Pale-blue moon key from the left, violet frontal fill, navy shadow leak,
//            warm practical lamplight on the lamplighter's planet.
// LENS       26° long lens, 47° down, wide map view, sharp band ~30%, max blur 13 px.
// FORMAT     Responsive browser page, authored 16:9; portrait keeps the route readable.
// GROUND     One continuous printed star chart: constellations, compass rose, coordinate
//            marks and a gold dashed route from the upper-left to the lower-right.
// LAYOUT     Eight stops on a gentle S-curve; each planet is a four-slice paper dome with
//            2-4 signature props; flags stand in front of each planet.
// MOTION     World rises on hinges. Airship follows a Catmull-Rom route, bobs and banks;
//            mouse parallaxes the camera, wheel scrubs, flags click-to-fly, auto-pause at stops.
// LIFE       Slow golden paper flakes / fireflies and a faint drifting star field.
// TYPES      Domes (planets), crosses (trees/cacti), facing cards (roses, wheat, props),
//            figures (prince/fox/king), printed ground, moving paper airship.
// SOUND      One soft paper flap on arrival; no constant music.
// BANNED     Gloss, pure black/white, flat vector-only props, horizon, repeated clones,
//            unreadable labels, route ambiguity, teleporting craft.
// QA         Overview, close stop, arrival and folded-world frames at 1600x900.
// ─────────────────────────────────────────────────────────────────────────────

import * as P2 from 'papercraft/lib/paperkit-2d.js';
import { makeCard } from 'papercraft/lib/paperkit-3d.js';
import { createLife } from 'papercraft/lib/paper-life.js';
import { createHarness, MOODS } from './harness.js';

const D = P2.draw2;
const C = {
  ground: '#26324f', wash: '#34415f', washDark: '#222c48', washLight: '#3d4969',
  ink: '#20263e', cream: '#fff2d6', paper: '#f4ecd9', gold: '#efc85c', goldDark: '#c99a3f',
  route: '#f2d58a', routeLight: '#fff1c2', red: '#c95858', redDark: '#a64346',
  coat: '#668b63', coatDark: '#4f714f', coatLight: '#8aa77a', skin: '#f3d6ad',
  blush: '#dc9b88', hair: '#e7bd55', hairDark: '#c89a36', scarf: '#c95858', boot: '#7b5138',
  fox: '#d98645', foxDark: '#b76835', foxLight: '#eea75e', muzzle: '#fff0d4',
  rose: '#c95858', roseDark: '#a83f46', roseLight: '#e47d78',
  leaf: '#708a52', leafDark: '#526a41', leafLight: '#9aaa69',
  trunk: '#81543a', bark: '#65412e', teal: '#5f8f8b', purple: '#7f719b',
  leak: '#3b2f63',
};

const STOPS = [
  { name: 'B612 星球', en: 'ASTEROID B612', x: -34, z: -11, r: 2.9, h: 2.5, base: '#b8a06c', accent: '#7d9365', quote: '“我的那朵玫瑰，我要为她负责。”' },
  { name: '玫瑰园', en: 'THE ROSE GARDEN', x: -25, z: 1, r: 2.7, h: 2.2, base: '#b97878', accent: '#d99a9a', quote: '“世界上有一千种玫瑰，她是我的独一无二。”' },
  { name: '国王星球', en: 'THE KING', x: -16, z: -5, r: 2.6, h: 2.3, base: '#7f719b', accent: '#c4a85b', quote: '“权威要建立在道理上。”' },
  { name: '爱慕虚荣者星球', en: 'THE CONCEITED MAN', x: -7, z: 6, r: 2.6, h: 2.2, base: '#c39a4f', accent: '#e2c479', quote: '“掌声只属于真正欣赏我的人。”' },
  { name: '商人星球', en: 'THE BUSINESSMAN', x: 2, z: -3, r: 2.7, h: 2.3, base: '#5f8f8b', accent: '#9fc0b2', quote: '“我拥有星星，因为我是第一个想到数它们的人。”' },
  { name: '点灯人星球', en: 'THE LAMPLIGHTER', x: 11, z: 6, r: 2.5, h: 2.1, base: '#8a6a4f', accent: '#e0aa55', quote: '“灯亮着，就像又诞生了一颗星。”' },
  { name: '狐狸的草原', en: 'THE FOX\'S MEADOW', x: 21, z: -5, r: 2.9, h: 2.3, base: '#b29a5e', accent: '#d8bd73', quote: '“驯养，就是建立联系。”' },
  { name: '地球沙漠', en: 'THE EARTH DESERT', x: 32, z: -9, r: 3.1, h: 2.4, base: '#c98f72', accent: '#e3ba8d', quote: '“用心去看，才能看清楚。”' },
];

const H = createHarness({
  ground: C.ground,
  stock: C.paper,
  bounds: { x0: -58, x1: 58, z0: -42, z1: 34 },
  view: { pitch: 47, dist: 96, fov: 26, target: [0, 1.2, -2], closer: 1.0 },
  heroHeight: 3.2,
  subject: [0, -2],
  focus: [0, 1.2, -2],
  autoOpen: true,
  play: false,
  light: {
    keyDir: [-0.8, 0.95, 0.55], key: '#dbe6ff', keyIntensity: 2.35,
    fillDir: [0.45, 0.5, 1.0], fill: '#9a8fc4', fillIntensity: 0.9,
    sky: '#a9b8e8', ground: '#3a3556', skyIntensity: 0.5,
    shadowExtent: 62, distance: 120, mapSize: 4096,
    leak: C.leak, softness: 0.28, maxPenumbra: 1.45,
  },
  lens: {
    haze: '#2a3354', hazeStart: 48, hazeEnd: 130, hazeAmount: 0.3,
    focusBand: 0.28, ramp: 0.32, maxBlur: 13, nearGain: 1.5,
    tint: [1.01, 0.99, 1.02], saturation: 1.02, greenDesat: 0.12,
    exposure: 0.94, contrast: 1.14, vignette: 0.095, vignetteColor: '#11162e',
    grain: 0.009, chroma: 0.42, sharpen: 0.26,
    ao: 1.0, aoRadius: 1.5, aoBias: 0.08, aoTint: '#241d3d',
    edgeLine: 0.28, edgeLineColor: '#8d86a8', edgeLinePx: 1.0,
    shadowTint: '#171b38', shadowLift: 0.035,
  },
  moods: {
    ...MOODS,
    mapnight: {
      key: '#dbe6ff', ki: 2.35, dir: [-0.8, 0.95, 0.55],
      fill: '#9a8fc4', fi: 0.9, sky: '#a9b8e8', skyG: '#3a3556', si: 0.5,
      leak: '#3b2f63', wrap: 0.32, glow: 1.25, lamp: 5,
      post: { exposure: 0.94, saturation: 1.02, haze: '#2a3354', hazeAmount: 0.3, vignette: 0.095, vignetteColor: '#11162e', shadowTint: '#171b38' },
    },
  },
  mood: 'mapnight',
});

const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const plainPaint = (color) => (P) => {
  P.fill(color);
  P.marks('dot', { color: P2.shade(color, -0.35), alpha: 0.14, size: 0.03, density: 0.35 });
  P.innerShade(P2.shade(color, -0.48), { alpha: 0.24, blurPx: 7 });
};

const routeCurve = new H.THREE.CatmullRomCurve3(
  STOPS.map((s) => new H.THREE.Vector3(s.x, 0, s.z)),
  false, 'catmullrom', 0.22,
);
const routePts = routeCurve.getPoints(220);

// Keep the whole chart readable on a phone: pull the camera back in portrait.
H.setCameraController((time, dt, { camera, target, post, view, frame }) => {
  const ease = 1 - Math.exp(-dt * 6);
  view.yaw += (view.tyaw - view.yaw) * ease;
  view.pitch += (view.tpitch - view.pitch) * ease;
  const dist = view.dist * (frame.aspect < 0.85 ? 1.62 : 1);
  const yaw = H.THREE.MathUtils.degToRad(view.yaw), pitch = H.THREE.MathUtils.degToRad(view.pitch);
  camera.position.set(
    target.x + Math.sin(yaw) * Math.cos(pitch) * dist,
    target.y + Math.sin(pitch) * dist,
    target.z + Math.cos(yaw) * Math.cos(pitch) * dist,
  );
  camera.lookAt(target);
  post.focus.copy(target);
});

// ── Printed star chart ───────────────────────────────────────────────────────
H.printGround(({ g, ppu, X, Z, rnd, washes }) => {
  washes([C.wash, C.washDark, C.washLight, '#2b3654', '#394461']);

  // Fine coordinate grid, printed like an old celestial atlas.
  g.strokeStyle = 'rgba(174,183,215,0.11)'; g.lineWidth = 0.035 * ppu;
  for (let x = -54; x <= 54; x += 6) { g.beginPath(); g.moveTo(X(x), Z(-38)); g.lineTo(X(x), Z(30)); g.stroke(); }
  for (let z = -38; z <= 30; z += 6) { g.beginPath(); g.moveTo(X(-54), Z(z)); g.lineTo(X(54), Z(z)); g.stroke(); }

  // Map border and corner registration marks.
  g.strokeStyle = 'rgba(239,200,92,0.34)'; g.lineWidth = 0.09 * ppu;
  g.strokeRect(X(-55), Z(-39), 110 * ppu, 69 * ppu);
  g.strokeStyle = 'rgba(239,200,92,0.14)'; g.lineWidth = 0.035 * ppu;
  g.strokeRect(X(-53.8), Z(-37.8), 107.6 * ppu, 67.6 * ppu);
  for (const [x, z] of [[-55, -39], [55, -39], [-55, 30], [55, 30]]) {
    g.fillStyle = 'rgba(239,200,92,0.65)'; g.beginPath(); g.arc(X(x), Z(z), 0.16 * ppu, 0, 7); g.fill();
  }

  // Star field: a few bright inks, many quiet pinpricks.
  for (let i = 0; i < 210; i++) {
    const x = -54 + rnd() * 108, z = -38 + rnd() * 68;
    const r = (0.018 + rnd() * 0.05) * ppu;
    g.fillStyle = rnd() < 0.18 ? 'rgba(239,200,92,0.78)' : 'rgba(223,229,248,0.48)';
    g.beginPath(); g.arc(X(x), Z(z), r, 0, 7); g.fill();
    if (rnd() < 0.1) {
      g.strokeStyle = 'rgba(239,200,92,0.55)'; g.lineWidth = 0.018 * ppu;
      g.beginPath(); g.moveTo(X(x) - r * 3, Z(z)); g.lineTo(X(x) + r * 3, Z(z));
      g.moveTo(X(x), Z(z) - r * 3); g.lineTo(X(x), Z(z) + r * 3); g.stroke();
    }
  }

  // Five loose constellations.
  const constellations = [
    [[-44, -24], [-39, -28], [-33, -25], [-36, -18], [-43, -20]],
    [[-20, -30], [-15, -33], [-10, -29], [-13, -23]],
    [[3, -31], [9, -34], [15, -30], [12, -24], [5, -25]],
    [[27, -29], [33, -33], [39, -28], [35, -21]],
    [[-46, 17], [-40, 21], [-34, 18], [-30, 24]],
  ];
  for (const pts of constellations) {
    g.strokeStyle = 'rgba(154,171,214,0.26)'; g.lineWidth = 0.045 * ppu;
    g.beginPath(); pts.forEach(([x, z], i) => i ? g.lineTo(X(x), Z(z)) : g.moveTo(X(x), Z(z))); g.stroke();
    for (const [x, z] of pts) { g.fillStyle = '#efc85c'; g.beginPath(); g.arc(X(x), Z(z), 0.11 * ppu, 0, 7); g.fill(); }
  }

  // The route: dark under-stroke, gold paper ribbon, bright dashed centre.
  const trace = () => { g.beginPath(); routePts.forEach((p, i) => i ? g.lineTo(X(p.x), Z(p.z)) : g.moveTo(X(p.x), Z(p.z))); };
  g.lineCap = 'round'; g.lineJoin = 'round';
  trace(); g.strokeStyle = 'rgba(13,18,38,0.8)'; g.lineWidth = 0.72 * ppu; g.stroke();
  trace(); g.strokeStyle = C.route; g.lineWidth = 0.3 * ppu; g.stroke();
  g.setLineDash([0.42 * ppu, 0.4 * ppu]); trace(); g.strokeStyle = C.routeLight; g.lineWidth = 0.07 * ppu; g.stroke(); g.setLineDash([]);

  // Direction arrows along the route.
  for (let i = 12; i < routePts.length - 8; i += 24) {
    const p = routePts[i], q = routePts[i + 2], a = Math.atan2(q.z - p.z, q.x - p.x), s = 0.34 * ppu;
    g.fillStyle = C.routeLight; g.beginPath();
    g.moveTo(X(p.x) + Math.cos(a) * s, Z(p.z) + Math.sin(a) * s);
    g.lineTo(X(p.x) + Math.cos(a + 2.5) * s, Z(p.z) + Math.sin(a + 2.5) * s);
    g.lineTo(X(p.x) + Math.cos(a - 2.5) * s, Z(p.z) + Math.sin(a - 2.5) * s);
    g.closePath(); g.fill();
  }

  // Stop rings and numbers on the chart.
  STOPS.forEach((s, i) => {
    g.strokeStyle = 'rgba(239,200,92,0.62)'; g.lineWidth = 0.06 * ppu;
    g.beginPath(); g.arc(X(s.x), Z(s.z), (s.r + 0.65) * ppu, 0, 7); g.stroke();
    g.fillStyle = 'rgba(31,40,66,0.92)'; g.beginPath(); g.arc(X(s.x), Z(s.z), 0.42 * ppu, 0, 7); g.fill();
    g.strokeStyle = C.route; g.lineWidth = 0.05 * ppu; g.stroke();
    g.fillStyle = C.routeLight; g.font = `bold ${0.42 * ppu}px Georgia`; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText(String(i + 1).padStart(2, '0'), X(s.x), Z(s.z) + 0.02 * ppu);
  });

  // Compass rose.
  const cx = -46, cz = 21, R = 3.2;
  g.save(); g.translate(X(cx), Z(cz));
  g.strokeStyle = 'rgba(239,200,92,0.5)'; g.lineWidth = 0.05 * ppu;
  g.beginPath(); g.arc(0, 0, R * ppu, 0, 7); g.stroke();
  for (let i = 0; i < 8; i++) {
    const a = i / 8 * Math.PI * 2, len = i % 2 ? R * 0.55 : R;
    g.fillStyle = i % 2 ? 'rgba(154,171,214,0.5)' : 'rgba(239,200,92,0.72)';
    g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.cos(a - 0.18) * len * ppu, Math.sin(a - 0.18) * len * ppu);
    g.lineTo(Math.cos(a) * len * 1.12 * ppu, Math.sin(a) * len * 1.12 * ppu);
    g.lineTo(Math.cos(a + 0.18) * len * ppu, Math.sin(a + 0.18) * len * ppu); g.closePath(); g.fill();
  }
  g.fillStyle = C.routeLight; g.font = `bold ${0.62 * ppu}px Georgia`; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText('N', 0, -R * 1.45 * ppu); g.fillText('S', 0, R * 1.45 * ppu);
  g.fillText('W', -R * 1.45 * ppu, 0); g.fillText('E', R * 1.45 * ppu, 0);
  g.restore();

  // Atlas typography.
  g.fillStyle = 'rgba(239,200,92,0.5)'; g.font = `italic ${0.52 * ppu}px Georgia`; g.textAlign = 'left'; g.textBaseline = 'alphabetic';
  g.fillText('A VOYAGE OF THE HEART', X(-52), Z(27));
  g.fillStyle = 'rgba(223,229,248,0.32)'; g.font = `${0.32 * ppu}px Georgia`;
  g.fillText('CHART OF THE LITTLE PRINCE  ·  VIII STOPS  ·  ONE ROSE', X(-52), Z(28.2));
});

// ── Hinge registration ───────────────────────────────────────────────────────
const hinges = [];
function register(h) { hinges.push(h); return h; }
const put = (pts, paint, opts = {}) => register(H.popup(pts, paint, opts));
const putNode = (node, opts = {}) => register(H.popup(null, null, { node, ...opts }));

// ── Shape and print helpers ──────────────────────────────────────────────────
const disc = (r, h = r * 2, n = 28) => {
  const pts = [[-r, 0], [r, 0]];
  for (let i = 1; i < n; i++) { const a = i / n * Math.PI; pts.push([Math.cos(a) * r, Math.sin(a) / Math.PI * h]); }
  return pts;
};
const hill = (w, h, seed) => {
  const r = P2.rng(seed), pts = [[-w / 2, 0], [w / 2, 0]];
  for (let i = 1; i <= 26; i++) { const t = i / 26; pts.push([-w / 2 + t * w, Math.pow(Math.sin(t * Math.PI), 0.72) * h * (0.93 + 0.07 * Math.sin(t * 9 + seed))]); }
  return P2.roughen(pts, r, { amp: 0.01, step: 0.14 }).map(([x, y]) => [x, y < 0.02 ? 0 : y]);
};
const star = (r, seed = 1) => {
  const pts = [];
  for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i / 10 * Math.PI * 2, rad = i % 2 ? r * 0.46 : r; pts.push([Math.cos(a) * rad, Math.sin(a) * rad + r]); }
  return P2.roughen(pts, P2.rng(seed), { amp: 0.018, step: 0.08 });
};

function planetPaint(base, accent, seed) {
  const r = P2.rng(seed);
  return (P) => {
    P.gradient(P2.shade(base, 0.12), P2.shade(base, -0.17), 0.52);
    P.layer((g) => {
      for (let i = 0; i < 5; i++) {
        const x = -base.length * 0.2 + r() * base.length * 0.4;
        const y = 0.35 + r() * 1.35;
        g.fillStyle = P2.shade(accent, (r() - 0.5) * 0.18);
        D.ell(g, x, y, 0.28 + r() * 0.42, 0.12 + r() * 0.2);
      }
    }, accent, { shadow: 0.7, lip: 0.7 });
    P.marks('dot', { color: P2.shade(base, -0.42), alpha: 0.22, size: 0.028, density: 0.35 });
    P.felt(0.9);
    P.innerShade(P2.shade(base, -0.52), { alpha: 0.28, blurPx: 8 });
  };
}

// ── Paper characters ─────────────────────────────────────────────────────────
function cardPart(draw, { w, h, seed, name, parent, x = 0, y = 0, z = 0, ry = 0, back = 'mirror', px = 56 }) {
  const [pts, paint] = P2.drawnPiece(draw, { w, h, name });
  const m = makeCard(pts, { paint, paper: H.paper, thickness: 0.055, edgeWidth: 0.06, pxPerUnit: px, seed, back, folds: [] });
  m.name = name; m.position.set(x, y, z); if (ry) m.rotation.y = ry; parent.add(m); return m;
}

function prince() {
  const g = new H.THREE.Group(); g.name = 'little-prince';
  const profile = -Math.PI / 2;
  for (const side of [-1, 1]) {
    cardPart((q, ink) => {
      q.fillStyle = ink(C.coatDark); D.rect(q, -0.11, 0.14, 0.22, 0.58, 0.05);
      q.fillStyle = ink(C.boot); D.rect(q, -0.13, 0, 0.3, 0.22, 0.07);
    }, { w: 0.34, h: 0.76, seed: 101 + side, name: `prince leg ${side}`, parent: g, x: side * 0.18, z: -0.04 });
    cardPart((q, ink) => {
      q.fillStyle = ink(P2.shade(C.coatDark, -0.08)); D.rect(q, -0.1, 0.12, 0.2, 0.55, 0.05);
      q.fillStyle = ink(P2.shade(C.boot, -0.08)); D.rect(q, -0.12, 0, 0.34, 0.2, 0.07);
    }, { w: 0.48, h: 0.72, seed: 111 + side, name: `prince leg side ${side}`, parent: g, x: side * 0.18, z: -0.18, ry: profile });
  }
  cardPart((q, ink) => {
    q.fillStyle = ink(C.coat); D.poly(q, [[-0.43, 0.56], [0.43, 0.56], [0.34, 1.98], [-0.34, 1.98]]);
    q.fillStyle = ink(C.cream); D.poly(q, [[-0.25, 1.98], [0.25, 1.98], [0.1, 1.72], [-0.1, 1.72]]);
    q.fillStyle = ink(C.boot); D.rect(q, -0.41, 0.78, 0.82, 0.14, 0.03);
    q.fillStyle = ink(C.gold); D.rect(q, -0.08, 0.78, 0.16, 0.14, 0.025);
    q.fillStyle = ink(C.gold, 'print'); for (const y of [1.12, 1.36, 1.6]) D.ell(q, 0.02, y, 0.035, 0.035);
    q.fillStyle = ink(C.coatDark, 'print'); D.rect(q, -0.28, 1.08, 0.18, 0.22, 0.035);
    q.fillStyle = ink(C.coatLight, 'print'); D.rect(q, -0.36, 0.6, 0.14, 0.36, 0.03); D.rect(q, 0.22, 0.6, 0.14, 0.36, 0.03);
  }, { w: 0.94, h: 2.02, seed: 121, name: 'prince coat', parent: g, z: 0.02, back: plainPaint(P2.shade(C.coat, -0.1)) });
  cardPart((q, ink) => {
    q.fillStyle = ink(P2.shade(C.coat, -0.12)); D.poly(q, [[-0.16, 0.58], [0.16, 0.58], [0.14, 1.96], [-0.14, 1.96]]);
    q.fillStyle = ink(C.boot, 'print'); D.rect(q, -0.16, 0.78, 0.32, 0.14, 0.03);
  }, { w: 0.4, h: 2.0, seed: 122, name: 'prince coat side', parent: g, z: -0.18, ry: profile, back: plainPaint(P2.shade(C.coat, -0.14)) });
  for (const side of [-1, 1]) {
    const arm = new H.THREE.Group(); arm.position.set(side * 0.47, 1.62, 0.04); arm.rotation.z = side * -0.12; g.add(arm);
    cardPart((q, ink) => {
      q.fillStyle = ink(C.coat); D.poly(q, [[-0.1, 0.12], [0.1, 0.12], [0.15, 0.76], [-0.15, 0.76]]);
      q.fillStyle = ink(C.cream); D.ell(q, 0, 0.08, 0.095, 0.095);
    }, { w: 0.3, h: 0.9, seed: 131 + side, name: `prince arm ${side}`, parent: arm, y: -0.78 });
    cardPart((q, ink) => {
      q.fillStyle = ink(P2.shade(C.coat, -0.12)); D.poly(q, [[-0.08, 0.12], [0.08, 0.12], [0.12, 0.74], [-0.12, 0.74]]);
      q.fillStyle = ink(C.skin); D.ell(q, 0.02, 0.07, 0.08, 0.08);
    }, { w: 0.28, h: 0.86, seed: 141 + side, name: `prince arm side ${side}`, parent: arm, y: -0.78, z: -0.12, ry: profile });
  }
  cardPart((q, ink) => {
    q.fillStyle = ink(C.scarf); D.rect(q, -0.31, 0.42, 0.62, 0.22, 0.08);
    q.fillStyle = ink(C.scarfDark); D.poly(q, [[0.08, 0.44], [0.34, 0.04], [0.12, 0], [-0.02, 0.4]]);
  }, { w: 0.76, h: 0.66, seed: 151, name: 'prince scarf', parent: g, y: 1.88, z: 0.14 });
  cardPart((q, ink) => {
    q.fillStyle = ink(C.skin); D.ell(q, 0, 0.43, 0.41, 0.43);
    q.fillStyle = ink(C.hair); D.ell(q, 0, 0.71, 0.42, 0.22);
    q.fillStyle = ink(C.hair, 'print');
    for (const [x, y, a] of [[-0.22, 0.72, -0.35], [0, 0.82, 0.15], [0.22, 0.72, 0.45]]) { q.save(); q.translate(x, y); q.rotate(a); D.ell(q, 0, 0, 0.18, 0.1); q.restore(); }
    q.fillStyle = ink(C.ink, 'print'); D.ell(q, -0.14, 0.45, 0.034, 0.048); D.ell(q, 0.14, 0.45, 0.034, 0.048);
    q.fillStyle = ink(C.blush, 'print'); D.ell(q, -0.25, 0.32, 0.075, 0.045); D.ell(q, 0.25, 0.32, 0.075, 0.045);
    q.strokeStyle = ink('#8a4c3a', 'print'); q.lineWidth = 0.025; q.lineCap = 'round'; q.beginPath(); q.arc(0, 0.34, 0.09, 0.25, Math.PI - 0.25); q.stroke();
  }, { w: 0.9, h: 0.92, seed: 161, name: 'prince face', parent: g, y: 2.0, z: 0.19, back: plainPaint(C.hairDark) });
  cardPart((q, ink) => {
    q.fillStyle = ink(P2.shade(C.skin, -0.06)); D.ell(q, 0, 0.43, 0.38, 0.42);
    q.fillStyle = ink(C.hairDark); D.ell(q, -0.06, 0.7, 0.4, 0.23);
    q.fillStyle = ink(C.skin); D.poly(q, [[0.28, 0.47], [0.48, 0.38], [0.3, 0.3]]);
    q.fillStyle = ink(C.ink, 'print'); D.ell(q, 0.26, 0.48, 0.03, 0.04);
    q.fillStyle = ink(C.blush, 'print'); D.ell(q, 0.18, 0.34, 0.06, 0.04);
  }, { w: 1.0, h: 0.92, seed: 162, name: 'prince head side', parent: g, y: 2.0, z: -0.12, ry: profile });
  cardPart((q, ink) => {
    q.fillStyle = ink(C.hair); D.ell(q, 0, 0.22, 0.43, 0.2);
    q.fillStyle = ink(C.hairDark); D.rect(q, -0.4, 0.02, 0.8, 0.08, 0.03);
    q.fillStyle = ink(C.gold, 'print'); D.ell(q, 0, 0.31, 0.07, 0.055);
  }, { w: 0.92, h: 0.44, seed: 163, name: 'prince hair', parent: g, y: 2.52, z: 0.23 });
  return g;
}

function fox() {
  const g = new H.THREE.Group(); g.name = 'little-fox';
  const profile = -Math.PI / 2;
  cardPart((q, ink) => {
    q.fillStyle = ink(C.foxDark); q.beginPath(); q.moveTo(-0.22, 0.18); q.bezierCurveTo(-1.0, 0.28, -1.38, 0.92, -1.05, 1.38);
    q.bezierCurveTo(-0.85, 1.62, -0.42, 1.3, -0.16, 1.02); q.closePath(); q.fill();
    q.fillStyle = ink(C.muzzle); q.beginPath(); q.moveTo(-1.22, 1.16); q.bezierCurveTo(-1.45, 1.5, -0.94, 1.75, -0.72, 1.38);
    q.bezierCurveTo(-0.92, 1.54, -1.08, 1.38, -1.22, 1.16); q.fill();
  }, { w: 3.0, h: 1.9, seed: 201, name: 'fox tail', parent: g, x: -0.18, y: 0.22, z: -0.24 });
  for (const side of [-1, 1]) {
    cardPart((q, ink) => { q.fillStyle = ink(C.foxDark); D.rect(q, -0.09, 0, 0.18, 0.62, 0.08); q.fillStyle = ink(C.boot); D.rect(q, -0.1, 0, 0.24, 0.16, 0.06); },
      { w: 0.28, h: 0.68, seed: 211 + side, name: `fox leg ${side}`, parent: g, x: side * 0.34, z: -0.02 });
    cardPart((q, ink) => { q.fillStyle = ink(P2.shade(C.foxDark, -0.08)); D.rect(q, -0.08, 0, 0.16, 0.56, 0.07); },
      { w: 0.26, h: 0.62, seed: 221 + side, name: `fox leg side ${side}`, parent: g, x: side * 0.34, z: -0.16, ry: profile });
  }
  cardPart((q, ink) => {
    q.fillStyle = ink(C.fox); D.ell(q, 0, 0.56, 0.62, 0.5);
    q.fillStyle = ink(C.muzzle); D.ell(q, 0.08, 0.5, 0.34, 0.33);
    q.fillStyle = ink(C.foxLight, 'print'); D.ell(q, -0.18, 0.8, 0.25, 0.16);
  }, { w: 1.35, h: 1.12, seed: 231, name: 'fox body', parent: g, y: 0.34, z: 0.02 });
  cardPart((q, ink) => {
    q.fillStyle = ink(C.foxDark); D.ell(q, -0.05, 0.55, 0.58, 0.46);
    q.fillStyle = ink(C.muzzle); D.ell(q, 0.06, 0.48, 0.32, 0.3);
  }, { w: 1.25, h: 1.06, seed: 232, name: 'fox body side', parent: g, y: 0.34, z: -0.17, ry: profile });
  cardPart((q, ink) => {
    q.fillStyle = ink(C.foxDark); D.poly(q, [[-0.48, 0.82], [-0.36, 1.42], [-0.06, 1.04]]); D.poly(q, [[0.48, 0.82], [0.36, 1.42], [0.06, 1.04]]);
    q.fillStyle = ink(C.fox); D.ell(q, 0, 0.62, 0.62, 0.55);
    q.fillStyle = ink(C.muzzle); D.ell(q, -0.2, 0.38, 0.31, 0.25); D.ell(q, 0.2, 0.38, 0.31, 0.25);
    q.fillStyle = ink(C.ink, 'print'); D.ell(q, -0.21, 0.69, 0.037, 0.052); D.ell(q, 0.21, 0.69, 0.037, 0.052); D.ell(q, 0, 0.39, 0.09, 0.065);
    q.strokeStyle = ink('#7d4830', 'print'); q.lineWidth = 0.025; q.lineCap = 'round'; q.beginPath(); q.moveTo(0, 0.33); q.lineTo(0, 0.23); q.moveTo(-0.12, 0.21); q.quadraticCurveTo(0, 0.15, 0.12, 0.21); q.stroke();
    q.fillStyle = ink('#f5b79d', 'print'); D.ell(q, -0.38, 0.44, 0.07, 0.04); D.ell(q, 0.38, 0.44, 0.07, 0.04);
  }, { w: 1.5, h: 1.5, seed: 241, name: 'fox face', parent: g, y: 1.16, z: 0.2 });
  cardPart((q, ink) => {
    q.fillStyle = ink(C.foxDark); D.ell(q, 0, 0.62, 0.56, 0.52);
    q.fillStyle = ink(C.muzzle); D.poly(q, [[0.34, 0.58], [0.82, 0.4], [0.42, 0.24]]);
    q.fillStyle = ink(C.fox); D.poly(q, [[-0.22, 0.92], [-0.16, 1.38], [0.12, 1.06]]);
    q.fillStyle = ink(C.ink, 'print'); D.ell(q, 0.24, 0.66, 0.035, 0.045); D.ell(q, 0.78, 0.4, 0.075, 0.055);
  }, { w: 1.55, h: 1.44, seed: 242, name: 'fox head side', parent: g, y: 1.16, z: -0.08, ry: profile });
  return g;
}

// ── Signature props ──────────────────────────────────────────────────────────
const rosePiece = (seed = 1) => P2.drawnPiece((g, ink) => {
  g.fillStyle = ink(C.leafDark); D.poly(g, [[-0.11, 0], [0.11, 0], [0.09, 2.2], [-0.07, 2.2]]);
  g.fillStyle = ink(C.leaf); D.ell(g, -0.28, 0.72, 0.34, 0.15); g.fillStyle = ink(C.leafLight); D.ell(g, 0.25, 1.18, 0.3, 0.13);
  g.fillStyle = ink(C.roseDark); D.ell(g, 0, 2.42, 0.58, 0.48);
  g.fillStyle = ink(C.rose); D.ell(g, -0.28, 2.55, 0.4, 0.4); D.ell(g, 0.28, 2.58, 0.42, 0.42);
  g.fillStyle = ink(C.roseLight); D.ell(g, 0, 2.78, 0.36, 0.34);
  g.fillStyle = ink('#f7c7a4', 'print'); D.ell(g, -0.03, 2.82, 0.13, 0.1);
  g.strokeStyle = ink('#fff0cf', 'print'); g.lineWidth = 0.035; g.beginPath(); g.arc(0.02, 2.82, 0.13, -0.4, 3.7); g.stroke();
  g.fillStyle = ink('#4b3928', 'print'); for (const [x, y] of [[-0.12, 0.96], [0.12, 1.45], [-0.12, 1.82]]) D.poly(g, [[x, y], [x + 0.13, y + 0.03], [x + 0.02, y + 0.17]]);
}, { w: 1.6, h: 3.25, name: 'rose' });

const baobabPiece = (seed = 1) => P2.drawnPiece((g, ink) => {
  g.fillStyle = ink(C.trunk); D.poly(g, [[-0.42, 0], [0.42, 0], [0.28, 2.25], [-0.28, 2.25]]);
  g.fillStyle = ink(C.bark, 'print'); D.rect(g, -0.05, 0.18, 0.1, 1.8, 0.02);
  g.fillStyle = ink(C.leafDark); D.ell(g, -0.45, 2.78, 0.9, 0.66); D.ell(g, 0.45, 2.82, 0.95, 0.7);
  g.fillStyle = ink(C.leaf); D.ell(g, 0, 3.32, 1.25, 0.85); D.ell(g, -0.75, 3.2, 0.7, 0.6); D.ell(g, 0.75, 3.25, 0.75, 0.62);
  g.fillStyle = ink(C.leafLight); D.ell(g, -0.38, 3.65, 0.62, 0.42); D.ell(g, 0.42, 3.62, 0.58, 0.4);
  g.fillStyle = ink(C.gold, 'print'); for (const [x, y] of [[-0.8, 2.9], [0.72, 3.1], [0.15, 3.72], [-0.1, 3.28]]) D.ell(g, x, y, 0.07, 0.07);
}, { w: 3.0, h: 4.15, name: 'baobab' });

const volcanoPiece = () => P2.drawnPiece((g, ink) => {
  g.fillStyle = ink('#8a6750'); D.poly(g, [[-0.62, 0], [0.62, 0], [0.26, 1.2], [-0.26, 1.2]]);
  g.fillStyle = ink('#b34f43'); D.ell(g, 0, 1.2, 0.28, 0.1);
  g.fillStyle = ink('#e6a15b', 'print'); D.ell(g, 0, 1.22, 0.13, 0.05);
  g.fillStyle = ink('#5f493b', 'print'); D.poly(g, [[-0.34, 0.18], [0.1, 0.92], [0.22, 0.86], [-0.16, 0.12]]);
}, { w: 1.35, h: 1.35, name: 'volcano' });

const thronePiece = () => P2.drawnPiece((g, ink) => {
  g.fillStyle = ink('#c4a85b'); D.rect(g, -0.72, 0.45, 1.44, 1.65, 0.16);
  g.fillStyle = ink('#9d4c4b'); D.rect(g, -0.52, 0.62, 1.04, 1.2, 0.12);
  g.fillStyle = ink('#c4a85b'); D.rect(g, -0.82, 0.2, 1.64, 0.42, 0.1);
  g.fillStyle = ink('#efc85c', 'print'); D.poly(g, [[-0.34, 2.1], [-0.28, 2.55], [0, 2.32], [0.28, 2.55], [0.34, 2.1]]);
  g.fillStyle = ink(C.red, 'print'); D.ell(g, 0, 2.28, 0.09, 0.09);
}, { w: 1.8, h: 2.65, name: 'throne' });

const kingPiece = () => P2.drawnPiece((g, ink) => {
  g.fillStyle = ink('#9d4c4b'); D.poly(g, [[-0.48, 0], [0.48, 0], [0.34, 1.55], [-0.34, 1.55]]);
  g.fillStyle = ink(C.cream); D.rect(g, -0.34, 1.42, 0.68, 0.18, 0.06);
  g.fillStyle = ink(C.skin); D.ell(g, 0, 1.92, 0.34, 0.36);
  g.fillStyle = ink('#c4a85b'); D.poly(g, [[-0.36, 2.18], [-0.28, 2.62], [0, 2.4], [0.28, 2.62], [0.36, 2.18]]);
  g.fillStyle = ink(C.ink, 'print'); D.ell(g, -0.12, 1.95, 0.03, 0.04); D.ell(g, 0.12, 1.95, 0.03, 0.04);
  g.fillStyle = ink(C.cream, 'print'); D.poly(g, [[-0.18, 1.68], [0, 1.9], [0.18, 1.68]]);
}, { w: 1.1, h: 2.7, name: 'king' });

const hatPiece = () => P2.drawnPiece((g, ink) => {
  g.fillStyle = ink('#3d3550'); D.rect(g, -0.58, 0.12, 1.16, 0.16, 0.07);
  g.fillStyle = ink('#56496c'); D.rect(g, -0.38, 0.25, 0.76, 1.18, 0.08);
  g.fillStyle = ink(C.red); D.rect(g, -0.39, 0.48, 0.78, 0.2, 0.02);
  g.fillStyle = ink(C.gold, 'print'); D.ell(g, 0.18, 0.58, 0.07, 0.07);
}, { w: 1.3, h: 1.55, name: 'hat' });

const mirrorPiece = () => P2.drawnPiece((g, ink) => {
  g.fillStyle = ink('#c4a85b'); D.rect(g, -0.08, 0, 0.16, 1.2, 0.04);
  g.fillStyle = ink('#c4a85b'); D.ell(g, 0, 1.55, 0.56, 0.68);
  g.fillStyle = ink('#b9d2d5'); D.ell(g, 0, 1.55, 0.43, 0.54);
  g.fillStyle = ink('#e7f1ea', 'print'); D.poly(g, [[-0.22, 1.78], [0.12, 1.96], [-0.05, 1.45]]);
}, { w: 1.25, h: 2.3, name: 'mirror' });

const deskPiece = () => P2.drawnPiece((g, ink) => {
  g.fillStyle = ink('#8a5d3e'); D.rect(g, -0.95, 0.62, 1.9, 0.22, 0.05);
  g.fillStyle = ink('#6f492f'); D.rect(g, -0.78, 0, 0.18, 0.66, 0.03); D.rect(g, 0.6, 0, 0.18, 0.66, 0.03);
  g.fillStyle = ink('#d8c69b'); D.rect(g, -0.42, 0.86, 0.62, 0.08, 0.02); D.rect(g, 0.2, 0.86, 0.5, 0.08, 0.02);
  g.fillStyle = ink('#6f9b98'); D.rect(g, -0.72, 0.8, 0.26, 0.5, 0.06); D.rect(g, -0.32, 0.8, 0.26, 0.5, 0.06);
  g.fillStyle = ink(C.gold, 'print'); D.ell(g, -0.59, 1.05, 0.06, 0.06); D.ell(g, -0.19, 1.05, 0.06, 0.06);
}, { w: 2.1, h: 1.4, name: 'desk' });

const lampPiece = () => P2.drawnPiece((g, ink) => {
  g.fillStyle = ink('#4b3b35'); D.rect(g, -0.09, 0, 0.18, 2.65, 0.05);
  g.fillStyle = ink('#4b3b35'); D.rect(g, -0.34, 0, 0.68, 0.16, 0.05);
  g.fillStyle = ink('#c4a85b'); D.rect(g, -0.34, 2.42, 0.68, 0.62, 0.08);
  g.fillStyle = ink('#ffe3a1'); D.rect(g, -0.23, 2.52, 0.46, 0.4, 0.05);
  g.fillStyle = ink('#4b3b35'); D.poly(g, [[-0.44, 3.04], [0, 3.38], [0.44, 3.04]]);
}, { w: 1.0, h: 3.45, name: 'lamp' });

const wheatPiece = (seed = 1) => P2.drawnPiece((g, ink) => {
  g.fillStyle = ink('#9b7a3f'); D.rect(g, -0.05, 0, 0.1, 1.85, 0.03);
  g.fillStyle = ink('#d8b85f');
  for (let i = 0; i < 5; i++) { D.ell(g, -0.13, 1.25 + i * 0.17, 0.16, 0.09); D.ell(g, 0.13, 1.34 + i * 0.17, 0.16, 0.09); }
  g.fillStyle = ink('#efd27d', 'print'); D.ell(g, 0, 2.04, 0.08, 0.16);
}, { w: 0.55, h: 2.25, name: 'wheat' });

// ── Flags with readable names ────────────────────────────────────────────────
const flagHitMeshes = [];
const flagAnchors = [];
function flagPiece(name, index) {
  const pts = [[-2.25, 0], [2.25, 0], [1.9, 0.75], [2.25, 1.5], [-2.25, 1.5]];
  const paint = (P) => {
    P.gradient('#fff2d6', '#e6d2a7', 0.5);
    P.layer([[-2.25, 1.22], [2.25, 1.22], [1.9, 1.5], [-2.25, 1.5]], index % 2 ? C.red : C.teal, { shadow: 0.35, lip: 0.45 });
    P.layer((g) => {
      const label = (text, x, y, font, color) => {
        g.save(); g.translate(x, y); g.scale(1, -1);
        g.font = font; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = color;
        g.fillText(text, 0, 0); g.restore();
      };
      g.fillStyle = index % 2 ? C.red : C.teal; g.beginPath(); g.arc(-1.72, 0.68, 0.31, 0, 7); g.fill();
      label(String(index + 1).padStart(2, '0'), -1.72, 0.69, `bold ${0.3 / P.px}px Georgia`, C.cream);
      label(name, 0.28, 0.7, `bold ${0.4 / P.px}px "Microsoft YaHei", "PingFang SC", sans-serif`, C.ink);
    }, C.ink, { shadow: 0.18, lip: 0.12, shade: 0.1, depth: 0.45 });
    P.marks('dot', { color: '#8a6b45', alpha: 0.12, size: 0.025, density: 0.3 });
    P.felt(0.8); P.innerShade('#5a432c', { alpha: 0.2, blurPx: 6 });
  };
  return [pts, paint];
}

function flagGroup(stop, index) {
  const g = new H.THREE.Group(); g.name = `flag-${index}`;
  const pole = makeCard([[-0.09, 0], [0.09, 0], [0.09, 3.75], [-0.09, 3.75]], {
    paint: plainPaint(C.trunk), paper: H.paper, thickness: 0.06, edgeWidth: 0.05, pxPerUnit: 56, seed: 500 + index, folds: [],
  });
  pole.position.set(-2.25, 0, 0); g.add(pole);
  const [pts, paint] = flagPiece(stop.name, index);
  const cloth = makeCard(pts, { paint, paper: H.paper, thickness: 0.05, edgeWidth: 0.055, pxPerUnit: 64, seed: 510 + index, folds: ['left'] });
  cloth.name = `flag-cloth-${index}`; cloth.position.set(0, 2.05, 0.04); g.add(cloth); flagAnchors[index] = cloth;
  const finial = makeCard(disc(0.14, 0.28, 14), { paint: plainPaint(C.gold), paper: H.paper, thickness: 0.05, edgeWidth: 0.04, pxPerUnit: 56, seed: 520 + index, folds: [] });
  finial.position.set(-2.25, 3.72, 0); g.add(finial);
  for (const m of [pole, cloth, finial]) { m.userData.stopIndex = index; flagHitMeshes.push(m); }
  return g;
}

// ── Build the eight planets and their signature scenes ───────────────────────
function addPlanet(stop, index) {
  const paints = Array.from({ length: 4 }, (_, i) => planetPaint(stop.base, stop.accent, 700 + index * 11 + i));
  const handles = H.dome(stop.x, stop.z, { r: stop.r, h: stop.h, n: 4, paint: paints, sway: 0, res: 0.85 });
  handles.forEach(register);
  return stop.h * 0.52;
}
function onPlanet(stop, pts, paint, { dx = 0, dz = 0, scale = 1, yaw = 0, cross = false, sway = 0.15 } = {}) {
  const h = put(pts, paint, { x: stop.x + dx, z: stop.z + dz, yaw, scale, cross, sway, res: 0.82 });
  h.group.position.y = stop.h * 0.5;
  return h;
}
function onPlanetNode(stop, node, { dx = 0, dz = 0, scale = 1, yaw = 0, height = 2, sway = 0.1 } = {}) {
  const h = putNode(node, { x: stop.x + dx, z: stop.z + dz, yaw, scale, height, sway, res: 0.82 });
  h.group.position.y = stop.h * 0.5;
  return h;
}

STOPS.forEach((stop, i) => {
  addPlanet(stop, i);

  if (i === 0) {
    onPlanet(stop, ...volcanoPiece(), { dx: -1.25, dz: -0.35, scale: 0.48, cross: true });
    onPlanet(stop, ...volcanoPiece(), { dx: 0.15, dz: -0.9, scale: 0.36, cross: true });
    onPlanet(stop, ...rosePiece(1), { dx: 1.0, dz: 0.45, scale: 0.5, yaw: -0.12 });
    onPlanet(stop, ...baobabPiece(2), { dx: -1.35, dz: 0.7, scale: 0.3, cross: true });
  } else if (i === 1) {
    for (let k = 0; k < 7; k++) {
      const dx = -1.55 + (k % 4) * 1.0, dz = -0.7 + Math.floor(k / 4) * 1.0;
      onPlanet(stop, ...rosePiece(10 + k), { dx, dz, scale: 0.27 + (k % 3) * 0.035, yaw: (k % 2 ? -1 : 1) * 0.12 });
    }
    onPlanet(stop, ...baobabPiece(20), { dx: 1.75, dz: -0.8, scale: 0.24, cross: true });
  } else if (i === 2) {
    onPlanet(stop, ...thronePiece(), { dx: 0, dz: -0.25, scale: 0.72 });
    onPlanet(stop, ...kingPiece(), { dx: 0, dz: 0.55, scale: 0.5, yaw: 0.05 });
  } else if (i === 3) {
    onPlanet(stop, ...hatPiece(), { dx: -0.7, dz: -0.1, scale: 0.7 });
    onPlanet(stop, ...mirrorPiece(), { dx: 0.8, dz: 0.25, scale: 0.65, yaw: -0.12 });
    onPlanet(stop, star(0.32, 33), plainPaint(C.gold), { dx: 1.55, dz: -0.7, scale: 0.7 });
  } else if (i === 4) {
    onPlanet(stop, ...deskPiece(), { dx: 0, dz: 0, scale: 0.85 });
    onPlanet(stop, star(0.3, 41), plainPaint(C.gold), { dx: -1.35, dz: -0.55, scale: 0.7 });
    onPlanet(stop, star(0.24, 42), plainPaint(C.cream), { dx: 1.3, dz: -0.6, scale: 0.7 });
  } else if (i === 5) {
    const lamp = onPlanet(stop, ...lampPiece(), { dx: 0, dz: 0, scale: 0.92 });
    H.glowing(lamp.group); H.lamp(stop.x, stop.h * 0.5 + 2.7, stop.z, 1.2, 10);
  } else if (i === 6) {
    for (let k = 0; k < 6; k++) onPlanet(stop, ...wheatPiece(50 + k), { dx: -1.7 + k * 0.68, dz: -0.9 + (k % 2) * 0.45, scale: 0.48 + (k % 3) * 0.06, yaw: (k % 2 ? -1 : 1) * 0.12 });
    onPlanetNode(stop, fox(), { dx: 0.25, dz: 0.75, scale: 0.52, height: 2.6, yaw: -0.18 });
    onPlanet(stop, disc(0.6, 1.2, 20), (P) => { P.gradient('#f4d77a', '#e9a95c', 0.55); P.felt(0.85); }, { dx: 1.7, dz: -1.0, scale: 0.55 });
  } else {
    for (let k = 0; k < 2; k++) {
      const h = put(hill(5.6 - k, 1.7 - k * 0.35, 60 + k), (P) => {
        P.gradient(P2.shade(C.route, -0.05 + k * 0.08), P2.shade('#c98f72', -0.12 + k * 0.06), 0.5);
        P.marks('dot', { color: '#a56f55', alpha: 0.2, size: 0.03, density: 0.35 }); P.felt(0.9);
      }, { x: stop.x - 0.7 + k * 0.7, z: stop.z - 1.0 + k * 0.55, yaw: -0.08, scale: 0.75, sway: 0 });
      h.group.position.y = stop.h * 0.48;
    }
    onPlanet(stop, ...rosePiece(70), { dx: 1.15, dz: 0.55, scale: 0.46, yaw: -0.1 });
    onPlanet(stop, star(0.28, 71), plainPaint(C.gold), { dx: -1.35, dz: 0.55, scale: 0.65 });
  }

  const flag = putNode(flagGroup(stop, i), {
    x: stop.x + stop.r + 1.15, z: stop.z + 2.35, yaw: 0.03, height: 4.2, scale: 1.16, sway: 0.16,
  });
  flag.group.userData.stopIndex = i;
});

// Crisp paper name tags anchored to the 3D flags. They stay readable at every zoom.
const labelLayer = document.getElementById('flag-labels');
const flagLabels = STOPS.map((stop, i) => {
  const el = document.createElement('button'); el.type = 'button'; el.className = 'flag-label';
  const num = document.createElement('b'); num.textContent = String(i + 1).padStart(2, '0');
  const name = document.createElement('span'); name.textContent = stop.name;
  el.append(num, name);
  el.addEventListener('click', (e) => { e.stopPropagation(); seekStop(i); });
  labelLayer.appendChild(el);
  return { el, anchor: flagAnchors[i] };
});
const labelV = new H.THREE.Vector3();
function updateFlagLabels() {
  H.scene.updateMatrixWorld();
  for (const { el, anchor } of flagLabels) {
    anchor.getWorldPosition(labelV); labelV.y += 1.85; labelV.project(H.camera);
    const x = (labelV.x * 0.5 + 0.5) * innerWidth, y = (-labelV.y * 0.5 + 0.5) * innerHeight;
    const visible = labelV.z < 1 && x > -90 && x < innerWidth + 90 && y > -50 && y < innerHeight + 50;
    el.style.opacity = visible ? '1' : '0'; el.style.pointerEvents = visible ? 'auto' : 'none';
    el.style.left = `${x}px`; el.style.top = `${y}px`;
  }
}
requestAnimationFrame(function labelLoop() { updateFlagLabels(); requestAnimationFrame(labelLoop); });

// ── The paper airship ────────────────────────────────────────────────────────
function makeAirship() {
  const g = new H.THREE.Group(); g.name = 'paper-airship';
  cardPart((q, ink) => {
    q.fillStyle = ink('#e9d7ad'); D.ell(q, 0, 2.7, 1.15, 1.38);
    q.fillStyle = ink(C.red); D.poly(q, [[-0.42, 1.45], [0.42, 1.45], [0.28, 3.95], [-0.28, 3.95]]);
    q.fillStyle = ink(C.gold); D.rect(q, -1.08, 2.5, 2.16, 0.24, 0.05);
    q.fillStyle = ink(C.cream, 'print'); D.ell(q, -0.42, 3.25, 0.22, 0.42);
  }, { w: 2.45, h: 4.25, seed: 801, name: 'balloon front', parent: g, z: 0.12, back: plainPaint('#d8c296') });
  cardPart((q, ink) => {
    q.fillStyle = ink('#c9b384'); D.ell(q, 0, 2.7, 0.92, 1.3);
    q.fillStyle = ink('#a94b47'); D.rect(q, -0.24, 1.55, 0.48, 2.25, 0.08);
  }, { w: 2.1, h: 4.15, seed: 802, name: 'balloon side', parent: g, z: -0.18, ry: -Math.PI / 2 });
  cardPart((q, ink) => {
    q.fillStyle = ink('#9a6a40'); D.rect(q, -0.62, 0.18, 1.24, 0.68, 0.1);
    q.fillStyle = ink('#6f492f', 'print'); for (let k = 0; k < 4; k++) D.rect(q, -0.6, 0.28 + k * 0.14, 1.2, 0.035);
    q.fillStyle = ink('#6f492f', 'print'); D.rect(q, -0.45, 0.18, 0.05, 0.68); D.rect(q, 0.4, 0.18, 0.05, 0.68);
  }, { w: 1.4, h: 0.95, seed: 803, name: 'basket', parent: g, z: 0.2 });
  const p = prince(); p.scale.setScalar(0.36); p.position.set(0, 0.78, 0.26); g.add(p);
  cardPart((q, ink) => {
    q.fillStyle = ink('#6f492f'); D.rect(q, -0.06, 0, 0.12, 0.95, 0.03);
    q.fillStyle = ink(C.gold); D.poly(q, [[-0.34, 0.72], [0.34, 0.72], [0, 1.08]]);
  }, { w: 0.8, h: 1.15, seed: 804, name: 'propeller', parent: g, x: 0, y: 0.2, z: -0.62, ry: Math.PI / 2 });
  g.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  return g;
}
const airship = makeAirship(); H.scene.add(airship);

// ── Paper life ───────────────────────────────────────────────────────────────
const life = createLife({ scene: H.scene, camera: H.camera, heroHeight: H.heroHeight, seed: 73, wind: [0.3, 0.12], box: { w: 48, d: 30, h: 8 } });
life.motes({ count: 70, colors: [C.gold, '#ffe9a8', C.cream], cut: 'flake', size: [0.025, 0.06], speed: [0.08, 0.22], height: [0.4, 4.5], glow: 0.8 });
life.reset(H.target);
H.onRestart(() => life.reset(H.target));

// ── Journey state and interaction ────────────────────────────────────────────
const pointer = { x: 0.5, y: 0.5 };
let progress = 0;
let mode = 'auto';
let targetProgress = 0;
let pauseUntil = 0;
let lastStop = -1;
let currentStop = 0;
let hoverStop = -1;

const dots = document.getElementById('dots');
STOPS.forEach((s, i) => {
  const b = document.createElement('button'); b.title = s.name; b.setAttribute('aria-label', s.name);
  b.addEventListener('click', () => seekStop(i)); dots.appendChild(b);
});
const dotEls = [...dots.children];
const titleEl = document.getElementById('stop-title');
const textEl = document.getElementById('stop-text');
const kickerEl = document.getElementById('stop-kicker');
const playEl = document.getElementById('play');

function setStopUI(index) {
  currentStop = index;
  const s = STOPS[index];
  titleEl.textContent = s.name;
  textEl.textContent = s.quote;
  kickerEl.textContent = `STOP ${String(index + 1).padStart(2, '0')} / 08 · ${index === 0 ? 'DEPARTURE' : index === 7 ? 'ARRIVAL' : 'WAYPOINT'}`;
  dotEls.forEach((d, i) => d.classList.toggle('on', i === index));
  flagLabels.forEach(({ el }, i) => el.classList.toggle('on', i === index));
}
function nearestStop(p = progress) {
  let best = 0, bd = Infinity;
  STOPS.forEach((_, i) => { const d = Math.abs(p - i / (STOPS.length - 1)); if (d < bd) { bd = d; best = i; } });
  return best;
}
function seekStop(index) {
  index = clamp(index, 0, STOPS.length - 1);
  targetProgress = index / (STOPS.length - 1);
  mode = 'seek';
  playEl.textContent = 'Ⅱ';
  setStopUI(index);
}
function togglePlay() {
  if (mode === 'auto') { mode = 'paused'; playEl.textContent = '▶'; }
  else {
    if (progress >= 0.999) { progress = 0; lastStop = -1; }
    mode = 'auto'; playEl.textContent = 'Ⅱ';
  }
}
document.getElementById('prev').addEventListener('click', () => seekStop(currentStop - 1));
document.getElementById('next').addEventListener('click', () => seekStop(currentStop + 1));
playEl.addEventListener('click', togglePlay);
addEventListener('keydown', (e) => {
  if (e.key === 'ArrowRight') seekStop(currentStop + 1);
  if (e.key === 'ArrowLeft') seekStop(currentStop - 1);
  if (e.code === 'Space') { e.preventDefault(); togglePlay(); }
});
addEventListener('pointermove', (e) => {
  pointer.x = clamp(e.clientX / innerWidth); pointer.y = clamp(e.clientY / innerHeight);
  H.view.tyaw = (pointer.x - 0.5) * 7;
  H.view.tpitch = 47 + (pointer.y - 0.5) * 4;
}, { passive: true });
addEventListener('wheel', (e) => {
  progress = clamp(progress + e.deltaY * 0.00012);
  targetProgress = progress; mode = 'paused'; playEl.textContent = '▶';
  setStopUI(nearestStop());
}, { passive: true });

const raycaster = new H.THREE.Raycaster();
const ndc = new H.THREE.Vector2();
let downAt = null;
H.renderer.domElement.addEventListener('pointerdown', (e) => { downAt = [e.clientX, e.clientY]; });
H.renderer.domElement.addEventListener('pointerup', (e) => {
  if (!downAt || Math.hypot(e.clientX - downAt[0], e.clientY - downAt[1]) > 7) return;
  ndc.set(e.clientX / innerWidth * 2 - 1, -(e.clientY / innerHeight) * 2 + 1);
  raycaster.setFromCamera(ndc, H.camera);
  const hit = raycaster.intersectObjects(flagHitMeshes, false)[0];
  if (hit) seekStop(hit.object.userData.stopIndex);
});
H.renderer.domElement.addEventListener('pointermove', (e) => {
  ndc.set(e.clientX / innerWidth * 2 - 1, -(e.clientY / innerHeight) * 2 + 1);
  raycaster.setFromCamera(ndc, H.camera);
  const hit = raycaster.intersectObjects(flagHitMeshes, false)[0];
  hoverStop = hit ? hit.object.userData.stopIndex : -1;
  H.renderer.domElement.style.cursor = hoverStop >= 0 ? 'pointer' : 'grab';
});

function updateJourney(time, dt) {
  if (mode === 'auto' && time > 1.4 && time >= pauseUntil) {
    progress = clamp(progress + dt * 0.0105);
    const idx = nearestStop();
    const at = idx / (STOPS.length - 1);
    if (idx !== lastStop && Math.abs(progress - at) < 0.012) {
      progress = at; lastStop = idx; pauseUntil = time + 2.6; setStopUI(idx);
      H.recordFlap({ size: 0.32, up: true, pan: (STOPS[idx].x / 58), distance: 4, seed: 900 + idx, key: `stop-${idx}` });
    }
    if (progress >= 1) { mode = 'paused'; playEl.textContent = '▶'; }
  } else if (mode === 'seek') {
    const d = targetProgress - progress;
    progress += Math.sign(d) * Math.min(Math.abs(d), dt * 0.22);
    if (Math.abs(targetProgress - progress) < 0.0005) { progress = targetProgress; mode = 'paused'; playEl.textContent = '▶'; }
  }

  const p = routeCurve.getPoint(clamp(progress));
  const tangent = routeCurve.getTangent(clamp(progress));
  airship.position.set(p.x, 4.4 + Math.sin(time * 1.65) * 0.16 + Math.sin(progress * Math.PI * 7) * 0.28, p.z);
  airship.rotation.y = Math.atan2(tangent.x, tangent.z);
  airship.rotation.z = -(pointer.x - 0.5) * 0.12 + Math.sin(time * 1.1) * 0.025;
  airship.rotation.x = Math.sin(time * 1.4) * 0.018;
}

H.onStep((time, dt) => {
  updateJourney(time, dt);
  life.update(dt, H.target);
});

window.__papercraftVoyage = {
  seek: seekStop,
  play: togglePlay,
  setProgress(p) { progress = clamp(p); targetProgress = progress; mode = 'paused'; setStopUI(nearestStop()); },
  get progress() { return progress; },
  get stop() { return currentStop; },
  get mode() { return mode; },
  stops: STOPS.map((s) => ({ name: s.name, x: s.x, z: s.z })),
};

setStopUI(0);
H.start();
requestAnimationFrame(() => requestAnimationFrame(() => document.getElementById('loading').classList.add('hide')));
