/* RAEST VISUAL — scroll-driven 3D cards.
   Source for js/card.bundle.js. Build:  cd src && npm run build
   Two cards: "a" = default card (blackened silver, embossed sign), "b" = photo card.
   Their path is defined in index.html by the invisible .ca anchors (position, size, data-r rotation). */
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import photoUrl from './photo.webp';

const ACCENT = 0xf02061;
const RATIO = 434 / 626;
const SIGN = [
  'M21.5962 0.127102C20.8759 0.410072 17.7504 3.90862 16.4899 5.83797C16.1169 6.40391 15.448 7.29141 14.985 7.80591C14.5348 8.33326 13.7631 9.40083 13.2743 10.1854C12.4254 11.5617 10.9719 13.4911 9.78861 14.8159C9.47991 15.176 9.2098 15.6262 9.15835 15.8834C9.11977 16.1278 9.14549 17.0539 9.22266 17.9671C9.29984 18.8675 9.40274 20.784 9.44132 22.2374C9.49277 23.6909 9.58281 24.9771 9.64712 25.0929C9.80147 25.4016 10.2259 25.3887 10.779 25.0543C11.0234 24.8999 12.0652 24.1411 13.0814 23.3693C15.7696 21.3113 17.1716 20.5139 19.9498 19.4077C21.5448 18.7646 21.8406 18.4945 21.8406 17.6456C21.8406 17.324 21.9306 16.2564 22.0335 15.2532C22.4065 11.6132 22.5995 7.83163 22.7795 0.860254C22.8053 0.0756531 22.3808 -0.181593 21.5962 0.127102Z',
  'M25.9157 0.178118C25.427 0.654024 25.2983 3.8696 25.5685 8.53863C25.6456 9.95348 25.7614 12.7189 25.8128 14.674C25.9286 18.8285 25.89 18.7127 27.2148 19.3044C28.694 19.9604 32.2569 22.0698 33.8647 23.2274C36.4371 25.0796 37.0159 25.4526 37.3246 25.4526C37.9034 25.4526 38.0192 25.1182 38.3665 22.4942C38.5465 21.118 38.8166 19.2272 38.9453 18.2883C39.0868 17.3493 39.1639 16.4875 39.1125 16.3589C38.8166 15.6 36.2056 11.87 35.1252 10.6995C34.302 9.79913 33.2987 8.44859 32.0125 6.50638C29.9416 3.3937 29.2728 2.55765 27.7808 1.23283C26.5203 0.113808 26.173 -0.0791283 25.9157 0.178118Z',
  'M21.3912 20.8352C19.0117 21.3883 16.6965 22.6488 13.1722 25.2984C10.8956 27.0219 10.1367 27.7294 10.1367 28.1538C10.1367 28.9384 13.0951 32.3341 14.9601 33.6846C18.3557 36.1285 21.88 37.1703 25.4686 36.7845C27.2565 36.5915 28.4655 36.2442 29.8804 35.5239C30.9737 34.958 31.1923 34.7651 34.0606 31.871C35.7327 30.1861 37.1733 28.6683 37.2762 28.4883C37.4177 28.2053 37.4177 28.1024 37.2634 27.8194C36.826 26.9962 31.7454 23.4076 29.3659 22.2372C27.8996 21.504 26.3047 21.0152 24.774 20.8223C23.5135 20.668 22.0987 20.668 21.3912 20.8352ZM26.369 23.0861C27.0507 23.4334 27.5266 24.9125 27.3208 26.0316C27.2565 26.3402 27.0249 26.7261 26.6391 27.1377C26.1117 27.7037 25.996 27.768 25.5072 27.768C25.0313 27.768 24.8898 27.7037 24.5554 27.3178C24.3367 27.0734 24.0666 26.6875 23.9509 26.4689C23.6679 25.9029 23.565 24.7839 23.7708 24.2694C24.0023 23.6777 24.5168 23.0089 24.8512 22.8803C25.1728 22.7388 25.8802 22.8288 26.369 23.0861ZM17.1595 25.5428C17.121 25.6714 17.0309 26.0316 16.9666 26.3531C16.3621 29.0027 17.867 31.6267 20.7996 33.0158C21.6614 33.4274 21.88 33.4788 23.1277 33.5303C25.6873 33.6332 27.5523 33.0029 28.89 31.5752C30.382 29.9803 30.8579 28.3596 30.4077 26.4303C30.292 25.9415 30.2148 25.5171 30.2405 25.5042C30.3306 25.4142 31.8869 26.4303 32.5943 27.0477C33.4175 27.768 33.7262 28.3468 33.6105 28.977C33.4047 30.0703 30.4206 33.1444 28.7099 34.0319C27.1536 34.8422 26.0731 35.1123 23.9509 35.1895C21.79 35.2796 20.6452 35.0866 18.6387 34.302C15.809 33.1959 12.4519 30.3276 12.4519 29.0285C12.4519 28.3725 13.005 27.858 15.4489 26.2373C16.8766 25.2984 17.2882 25.1441 17.1595 25.5428Z',
  'M0.0900362 22.649C-0.0900362 22.9963 0 24.4369 0.360145 26.4434C0.488768 27.228 0.733152 28.8101 0.874638 29.9677C1.29909 33.2476 1.26051 33.1447 2.26377 33.955C2.73967 34.3409 3.33134 34.8039 3.57572 34.9711C3.82011 35.1383 4.90054 35.9358 5.98098 36.7204C7.04855 37.5179 8.50199 38.5469 9.19656 39.0099C10.4828 39.8588 13.4283 42.174 15.7306 44.1548C17.2098 45.4153 17.7757 45.7755 17.9944 45.5568C18.213 45.3382 17.1712 43.0873 16.1036 41.5309C15.0103 39.9231 13.4154 37.2863 12.8495 36.1416C12.1678 34.8168 10.56 32.5402 9.5567 31.4983C8.24475 30.1478 7.8846 29.3632 7.69167 27.511C7.60163 26.7007 7.51159 26.3662 7.33152 26.2248C7.2029 26.1219 6.40544 25.6588 5.55652 25.2086C4.72047 24.7584 3.47283 24.051 2.80399 23.6394C1.78786 23.022 0.488768 22.3661 0.295833 22.3661C0.257246 22.3661 0.16721 22.4947 0.0900362 22.649Z',
  'M44.7237 23.7294C43.7719 24.1925 42.6143 24.8099 42.1384 25.1057C41.1609 25.7102 41.0966 25.826 40.6207 27.7296C40.2348 29.3503 40.029 29.6204 36.6205 33.3376L35.2571 34.8168L33.302 38.7269C32.2344 40.8749 31.0639 43.1129 30.7038 43.7175C29.9192 45.0552 29.7134 45.6854 29.9449 45.9684C30.035 46.0713 30.1764 46.1613 30.2793 46.1613C30.5366 46.1613 31.9772 45.0166 33.9065 43.293C34.8841 42.4312 36.8906 40.682 38.3697 39.4086C39.8618 38.1481 41.6496 36.5789 42.3571 35.9358C43.0645 35.2927 43.9906 34.5081 44.4279 34.1736C45.4569 33.389 45.8813 32.8102 46.0228 31.9742C46.1 31.614 46.3958 30.122 46.6917 28.6686C47.3219 25.543 47.4891 23.3307 47.1033 23.0477C46.7303 22.7776 46.5245 22.8419 44.7237 23.7294Z',
  'M17.2109 37.3378C17.2109 37.9037 20.2593 44.0005 21.4041 45.724C21.6742 46.1227 22.1629 46.753 22.5231 47.1389C23.1276 47.8077 23.1791 47.8334 23.835 47.8334C24.4524 47.8334 24.5939 47.7691 25.3142 47.2418C26.2789 46.5086 26.5876 46.0584 27.1792 44.4892C28.0281 42.2126 28.1825 41.8525 29.1986 39.8331C29.7517 38.7141 30.2019 37.6851 30.2019 37.5436C30.2019 37.1963 29.7517 37.2092 28.5298 37.595C25.4814 38.5597 22.6388 38.534 19.0502 37.4921C18.1885 37.2349 17.4167 37.0291 17.3396 37.0291C17.2752 37.0291 17.2109 37.1706 17.2109 37.3378Z'
].map((d) => new Path2D(d));

const canvas = document.getElementById('card-canvas');
const mobile = () => innerWidth < 768;
const lerp = (a, b, t) => a + (b - a) * t;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const ease = (t) => t * t * t * (t * (t * 6 - 15) + 10);

/* ---------- textures drawn on canvas (no image files needed) ---------- */
const TW = 868, TH = 1252, K = TW / 434; // 2× of the card_deffault.png artwork
function cv() { const c = document.createElement('canvas'); c.width = TW; c.height = TH; return [c, c.getContext('2d')]; }
function sign(ctx, x, y, size, fill) {
  ctx.save(); ctx.translate(x * K, y * K); ctx.scale(size * K / 48, size * K / 48); ctx.fillStyle = fill;
  SIGN.forEach((p) => ctx.fill(p, 'evenodd')); ctx.restore();
}
/* front artwork of the default card: frame broken at two corners + three signs */
function artFront(ctx, col) {
  ctx.strokeStyle = col; ctx.lineWidth = 4 * K; ctx.lineCap = 'butt';
  const L = 30 * K, T = 30 * K, R = 404 * K, B = 596 * K, r = 30 * K;
  ctx.beginPath(); // top edge → right → bottom, stopping before the bottom-right sign
  ctx.moveTo(112 * K, T); ctx.lineTo(R - r, T); ctx.arcTo(R, T, R, T + r, r); ctx.lineTo(R, 512 * K); ctx.stroke();
  ctx.beginPath(); // left edge → bottom, starting below the top-left sign
  ctx.moveTo(L, 112 * K); ctx.lineTo(L, B - r); ctx.arcTo(L, B, L + r, B, r); ctx.lineTo(322 * K, B); ctx.stroke();
  sign(ctx, 27, 27, 84, col); sign(ctx, 323, 514, 84, col); sign(ctx, 175, 271, 84, col);
}
function artBack(ctx, col) {
  ctx.strokeStyle = col; ctx.lineWidth = 4 * K;
  const L = 30 * K, T = 30 * K, W = 374 * K, H = 566 * K, r = 30 * K;
  ctx.beginPath(); ctx.roundRect ? ctx.roundRect(L, T, W, H, r) : ctx.rect(L, T, W, H); ctx.stroke();
  sign(ctx, 127, 223, 180, col);
}
function brushed(ctx, base, n, a) {
  ctx.fillStyle = base; ctx.fillRect(0, 0, TW, TH);
  for (let i = 0; i < n; i++) {
    const y = Math.random() * TH, x = Math.random() * TW, w = 80 + Math.random() * 500, v = Math.random() > 0.5 ? 255 : 0;
    ctx.fillStyle = `rgba(${v},${v},${v},${Math.random() * a})`; ctx.fillRect(x - w / 2, y, w, 1 + Math.random());
  }
}
function tex(c, srgb) {
  const t = new THREE.CanvasTexture(c); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}
function metalMaps(art) {
  const [c1, x1] = cv(); brushed(x1, '#2b2b30', 5200, 0.09); art(x1, '#d6d6de');           // colour
  const [c2, x2] = cv(); x2.fillStyle = '#000'; x2.fillRect(0, 0, TW, TH);                  // height (emboss)
  if ('filter' in x2) x2.filter = 'blur(2.2px)'; art(x2, '#fff');
  const [c3, x3] = cv(); brushed(x3, 'rgb(0,118,255)', 5200, 0.16); art(x3, 'rgb(0,30,255)'); // G = roughness, B = metalness
  return { map: tex(c1, true), bumpMap: tex(c2), roughnessMap: tex(c3), metalnessMap: tex(c3) };
}

/* ---------- geometry ---------- */
function rrShape(w, h, r) {
  const s = new THREE.Shape(), x = -w / 2, y = -h / 2;
  s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r); s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y);
  return s;
}
const CW = RATIO, CH = 1, CR = 0.062, DEPTH = 0.016, BEV = 0.006;
const shape = rrShape(CW - BEV * 2, CH - BEV * 2, CR);
const bodyGeo = new THREE.ExtrudeGeometry(shape, { depth: DEPTH, bevelEnabled: true, bevelThickness: BEV, bevelSize: BEV, bevelSegments: 4, curveSegments: 14 });
bodyGeo.translate(0, 0, -DEPTH / 2);
const faceGeo = new THREE.ShapeGeometry(shape, 14);
{ // UVs across the whole card so the artwork maps 1:1
  const p = faceGeo.attributes.position, uv = faceGeo.attributes.uv;
  for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / CW + 0.5, p.getY(i) / CH + 0.5);
}
const FZ = DEPTH / 2 + BEV + 0.0004;

function makeCard(front, back, glow) {
  const g = new THREE.Group();
  const edge = new THREE.MeshStandardMaterial({ color: 0x9a9aa4, metalness: 1, roughness: 0.22, emissive: ACCENT, emissiveIntensity: 0 });
  g.add(new THREE.Mesh(bodyGeo, edge));
  const f = new THREE.Mesh(faceGeo, front); f.position.z = FZ; g.add(f);
  const b = new THREE.Mesh(faceGeo, back); b.position.z = -FZ; b.rotation.y = Math.PI; g.add(b);
  g.userData = { edge, glow, mats: [edge, front, back] };
  return g;
}
function spriteTex(stops) {
  const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d');
  const gr = x.createRadialGradient(128, 128, 0, 128, 128, 128); stops.forEach((s) => gr.addColorStop(s[0], s[1]));
  x.fillStyle = gr; x.fillRect(0, 0, 256, 256); return tex(c, true);
}

/* ---------- scene ---------- */
const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' });
renderer.autoClear = false; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
const scene = new THREE.Scene();
const pm = new THREE.PMREMGenerator(renderer);
scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture; pm.dispose();
const FOV = 26, camera = new THREE.PerspectiveCamera(FOV, 1, 10, 10000);
const key = new THREE.DirectionalLight(0xffffff, 2.2); key.position.set(-0.6, 0.9, 1); scene.add(key);
const rim = new THREE.DirectionalLight(ACCENT, 0); rim.position.set(1, -0.25, -0.55); scene.add(rim);
const rim2 = new THREE.DirectionalLight(ACCENT, 0); rim2.position.set(-1, 0.5, -0.4); scene.add(rim2);
const fill = new THREE.DirectionalLight(0xdfe6ff, 0.5); fill.position.set(0.9, 0.2, 1); scene.add(fill);

const shadowTex = spriteTex([[0, 'rgba(0,0,0,.55)'], [0.45, 'rgba(0,0,0,.28)'], [1, 'rgba(0,0,0,0)']]);
const haloTex = spriteTex([[0, 'rgba(240,32,97,.55)'], [0.4, 'rgba(240,32,97,.2)'], [1, 'rgba(240,32,97,0)']]);

const mDef = metalMaps(artFront), mBack = metalMaps(artBack);
const std = (m) => new THREE.MeshStandardMaterial({ ...m, metalness: 1, roughness: 1, bumpScale: 4.5, envMapIntensity: 1.15 });
const photoMat = new THREE.MeshStandardMaterial({ color: 0xffffff, metalness: 0, roughness: 0.42, envMapIntensity: 0.35, emissive: 0xffffff, emissiveIntensity: 0.55 });
let photoTex = null, PA = RATIO;
{ // photo: the whole picture goes to a canvas (works from file://); photoFit() crops it to the card every frame
  const im = new Image();
  im.onload = () => {
    const c = document.createElement('canvas'); c.width = im.width; c.height = im.height; c.getContext('2d').drawImage(im, 0, 0);
    PA = im.width / im.height;
    const t = tex(c, true); t.matrixAutoUpdate = false; photoTex = t; photoFit(0);
    photoMat.map = t; photoMat.emissiveMap = t; photoMat.needsUpdate = true; wake = performance.now();
  };
  im.src = photoUrl;
}
/* The photo stays upright when the card lies on its side: past 25° of roll the picture turns inside the card towards the nearest
   quarter turn (done at 65°), always cropped to cover the card, with the crop held on the face. */
function photoFit(rz) {
  if (!photoTex) return;
  let d = (((rz / (Math.PI / 180)) % 360) + 540) % 360 - 180;
  const a = Math.abs(d), q = (x) => { x = clamp(x, 0, 1); return x * x * (3 - 2 * x); };
  const comp = Math.sign(d) * 90 * (q((a - 25) / 40) + q((a - 115) / 40)) * Math.PI / 180;
  const cs = Math.cos(comp), sn = Math.sin(comp), wb = CW * Math.abs(cs) + CH * Math.abs(sn), hb = CW * Math.abs(sn) + CH * Math.abs(cs);
  const hp = Math.max(hb, wb / PA), wp = hp * PA, oy = 0.62 * (1 - hb / hp) / 2;
  const l11 = cs * CW / wp, l12 = -sn * CH / wp, l21 = sn * CW / hp, l22 = cs * CH / hp;
  photoTex.matrix.set(l11, l12, 0.5 - (l11 + l12) / 2, l21, l22, 0.5 + oy - (l21 + l22) / 2, 0, 0, 1);
}

const cards = {
  a: makeCard(std(mDef), std(mBack), 0.35),
  b: makeCard(photoMat, std(mBack), 1)
};
const rigs = {};
for (const id of ['b', 'a']) {
  const card = cards[id]; scene.add(card);
  const sh = new THREE.Sprite(new THREE.SpriteMaterial({ map: shadowTex, transparent: true, depthWrite: false, depthTest: false })); sh.renderOrder = -2; scene.add(sh);
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: haloTex, transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending })); halo.renderOrder = -1; scene.add(halo);
  rigs[id] = { id, card, sh, halo, keys: [], cur: null, spin: 0, z: id === 'b' ? 70 : 0 };
}

/* ---------- optional dust in the air (off unless window.__fx.dust is set) ---------- */
const dustTex = spriteTex([[0, 'rgba(255,255,255,1)'], [0.35, 'rgba(255,255,255,.45)'], [1, 'rgba(255,255,255,0)']]);
const dust = new THREE.Group(); dust.visible = false; scene.add(dust);
[[260, 9, 0.85], [60, 38, 0.28]].forEach(([n, size, op]) => { // sharp specks + a few big out-of-focus ones
  const pos = new Float32Array(n * 3);
  for (let i = 0; i < n * 3; i++) pos[i] = Math.random() - 0.5;
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const pts = new THREE.Points(geo, new THREE.PointsMaterial({ map: dustTex, size, sizeAttenuation: true, transparent: true, depthWrite: false, opacity: op }));
  pts.userData.op = op; dust.add(pts);
});

/* ---------- path: read anchors from the page ---------- */
const secs = [...document.querySelectorAll('.sec')];
let VW = 1, VH = 1, maxS = 1, bands = [], bgDark = 0, tops = [0, 1];
function measure() {
  VW = innerWidth; VH = innerHeight; maxS = Math.max(1, document.documentElement.scrollHeight - VH);
  const sy = scrollY;
  bands = secs.map((sec) => { const r = sec.getBoundingClientRect(); return [r.top + sy, r.bottom + sy, sec.dataset.theme === 'light' ? 0 : 1]; });
  tops = secs.map((sec) => clamp(sec.getBoundingClientRect().top + sy, 0, maxS));
  const raw = {};
  for (const id in rigs) {
    raw[id] = secs.map((sec) => {
      const sr = sec.getBoundingClientRect(), top = sr.top + sy, el = sec.querySelector(`.ca[data-card="${id}"]`);
      const glow = sec.dataset.glow !== undefined ? +sec.dataset.glow : (sec.dataset.theme === 'light' ? 0 : 1);
      const k0 = { k: clamp(top, 0, maxS), glow, vis: false, fade: 0 };
      if (!el) return k0;
      const r = el.getBoundingClientRect(); if (!r.height) return k0;
      const cy = r.top + sy + r.height / 2;
      const k = clamp(clamp(cy - VH / 2, top, Math.max(top, top + sr.height - VH)), 0, maxS);
      const rot = (el.dataset.r || '0,0,0').split(',').map(Number);
      return { k, glow, vis: true, x: r.left + r.width / 2, y: cy - k, h: r.height, rx: rot[0], ry: rot[1], rz: rot[2], spin: +el.dataset.spin || 0, fade: +el.dataset.fade || 0 };
    });
  }
  for (const id in rigs) {
    const keys = raw[id], oth = raw[id === 'a' ? 'b' : 'a'];
    rigs[id].vis = keys.map((key) => key.vis);
    // a block without an anchor for this card: it keeps the rotation of its nearest own anchor and sits where the other card is
    keys.forEach((key, i) => {
      if (key.vis) return;
      let best = null, bd = 1e9;
      keys.forEach((o, j) => { if (o.vis && Math.abs(j - i) < bd) { bd = Math.abs(j - i); best = o; } });
      if (best) Object.assign(key, { x: best.x, y: best.y, h: best.h, rx: best.rx, ry: best.ry, rz: best.rz, spin: 0 });
      else Object.assign(key, { x: VW / 2, y: VH / 2, h: 100, rx: 0, ry: 0, rz: 0, spin: 0 });
      const o = oth[i];
      if (o.vis) Object.assign(key, { x: o.x, y: o.y + o.k - key.k, h: o.h });
    });
    // each visible anchor holds the card for a short scroll range, so the card travels with its block before it flies on
    const g = VH * (mobile() ? 0.3 : 0.12), out = [];
    keys.forEach((key) => {
      if (!key.vis) { out.push(key); return; }
      const cy = key.y + key.k, k1 = clamp(key.k - g, 0, maxS), k2 = clamp(key.k + g, 0, maxS);
      out.push({ ...key, k: k1, y: cy - k1 }, { ...key, k: k2, y: cy - k2 });
    });
    rigs[id].keys = out;
  }
  const sg = tops.join() + VW + 'x' + VH; if (sg !== laySig) { laySig = sg; poke(); } // the layout moved: wake the scene
}
function resize() {
  const dpr = Math.min(devicePixelRatio || 1, mobile() ? 1.5 : 2);
  renderer.setPixelRatio(dpr); renderer.setSize(innerWidth, innerHeight, false);
  camera.aspect = innerWidth / innerHeight;
  camera.position.z = (innerHeight / 2) / Math.tan(THREE.MathUtils.degToRad(FOV / 2)); // 1 world unit = 1 CSS px at z = 0
  camera.far = camera.position.z * 3; camera.near = camera.position.z / 20; camera.updateProjectionMatrix();
  measure();
}
addEventListener('resize', resize);
setInterval(measure, 700); // fonts, accordions and sliders can move anchors

const P = ['x', 'y', 'h', 'rx', 'ry', 'rz', 'spin', 'fade'];
function target(rig, s) {
  const ks = rig.keys; let i = 0;
  while (i < ks.length - 2 && s >= ks[i + 1].k) i++;
  const a = ks[i], b = ks[i + 1] || a, span = b.k - a.k;
  const t = span > 1 ? clamp((s - a.k) / span, 0, 1) : (s >= b.k ? 1 : 0), e = ease(t), o = {};
  P.forEach((p) => { o[p] = lerp(a[p], b[p], e); });
  o.lift = Math.sin(Math.PI * e);                       // rises towards the camera while flying
  o.dark = lerp(a.glow, b.glow, e); // strength of the accent rim light and halo
  return o;
}

/* ---------- loop ---------- */
let mx = 0, my = 0, pmx = 0, pmy = 0, last = performance.now(), vel = 0, lastS = scrollY, time = 0;
if (matchMedia('(hover:hover)').matches) addEventListener('pointermove', (e) => { mx = e.clientX / innerWidth - 0.5; my = e.clientY / innerHeight - 0.5; }, { passive: true });
const D = Math.PI / 180, HIDE = 0.4, sm = (t) => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); };
let single = null, flip = null;
/* Sleep: 1.5 s after the last scroll, pointer move or layout change the idle sway fades out and the scene stops drawing.
   Anything that moves the card (scroll, pointer, resize, a spinning anchor, a flip) wakes it at once. */
let wake = performance.now(), idleK = 1, asleep = false, laySig = '';
const poke = () => { wake = performance.now(); };
/* Project cover on card "a": every frame the four corners of its face go to api.onCover(quad, alpha) as screen points (TL, TR, BR, BL
   of a landscape picture), and the page keeps a flat picture or video glued to the face. flipCover() turns the card over once (the page swaps the cover half-way). */
const COV = [[RATIO / 2, 0.5], [RATIO / 2, -0.5], [-RATIO / 2, -0.5], [-RATIO / 2, 0.5]], cvV = new THREE.Vector3(), cvN = new THREE.Vector3();
let kick = null, covOn = false;
const api = { rigs, measure: () => measure(), renderer, onCover: null, flipCover: (dir) => { kick = { t: 0, dir: dir < 0 ? -1 : 1 }; poke(); } };
['scroll', 'pointermove', 'touchstart', 'resize'].forEach((ev) => addEventListener(ev, poke, { passive: true }));
function frame(now) {
  requestAnimationFrame(frame);
  if (document.hidden) return;
  const dt = Math.min(0.05, (now - last) / 1000); last = now; time += dt;
  const s = scrollY, f = 1 - Math.exp(-dt * 7.5);
  const spinning = (rigs.a.cur && rigs.a.cur.spin > 0.01) || (rigs.b.cur && rigs.b.cur.spin > 0.01);
  if (kick) { kick.t += dt / 0.95; rigs.a.kick = kick.dir * Math.PI * 2 * ease(Math.min(1, kick.t)); if (kick.t >= 1) { kick = null; rigs.a.kick = 0; } }
  const busy = now - wake < 1500 || !!flip || !!kick || spinning || s !== lastS;
  idleK = lerp(idleK, busy ? 1 : 0, 1 - Math.exp(-dt * (busy ? 6 : 2.2)));
  if (!busy && idleK < 0.004) { if (asleep) return; asleep = true; } else asleep = false;
  vel = lerp(vel, (s - lastS) / Math.max(dt, 0.001), 0.15); lastS = s;
  pmx = lerp(pmx, mx, f * 0.6); pmy = lerp(pmy, my, f * 0.6);
  let dark = 0;
  // 1) each card's own pose on its path
  for (const id in rigs) {
    const rig = rigs[id]; if (!rig.keys.length) { rig.pose = null; continue; }
    const t = target(rig, s);
    if (!rig.cur) rig.cur = { ...t };
    const c = rig.cur; for (const p in t) c[p] = lerp(c[p], t[p], f);
    // spin while a "spin" anchor is active, then settle on a whole turn
    rig.spin += dt * 0.9 * c.spin;
    if (c.spin < 0.999) rig.spin = lerp(rig.spin, Math.round(rig.spin / (Math.PI * 2)) * Math.PI * 2, (1 - c.spin) * 0.08);
    const ph = id === 'a' ? 0 : 1.7;
    rig.pose = {
      x: c.x - VW / 2, y: VH / 2 - c.y + Math.sin(time * 0.9 + ph) * c.h * 0.012 * idleK, z: rig.z + c.lift * 160, h: c.h,
      rx: (c.rx + pmy * 9 + clamp(vel * 0.004, -14, 14)) * D + Math.sin(time * 0.7 + ph) * 0.035 * idleK,
      ry: (c.ry + pmx * 12) * D + rig.spin + Math.sin(time * 0.55 + ph) * 0.05 * idleK + (rig.kick || 0),
      rz: c.rz * D, dark: c.dark, fade: c.fade
    };
  }
  // 2) who is on screen. Two cards show only in blocks that have anchors for both (first screen, form).
  //    a) A card with no place in the next block leaves early: it swings out to the side, goes BEHIND the other card and slides in there.
  //    b) When one block shows only card X and the next only card Y, there is a single card all the way: it flips over and comes back as Y.
  //    The two cards are drawn as separate layers (see the two render passes), so one can never cut through the other.
  const A = rigs.a, B = rigs.b;
  let i = 0; while (i < tops.length - 2 && s >= tops[i + 1]) i++;
  const span = tops[i + 1] - tops[i], u = span > 1 ? clamp((s - tops[i]) / span, 0, 1) : 1;
  const a0 = A.vis[i], a1 = A.vis[i + 1], b0 = B.vis[i], b1 = B.vis[i + 1];
  const exch = !!(A.pose && B.pose) && a0 !== a1 && b0 !== b1 && a0 !== b0, X = a0 ? 'a' : 'b', Y = a1 ? 'a' : 'b';
  const vt = (v0, v1) => (v0 && v1 ? 1 : !v0 && !v1 ? 0 : v0 ? 1 - sm(u / HIDE) : sm((u - (1 - HIDE)) / HIDE));
  if (exch) {
    const want = u < 0.5 ? X : Y;
    if (!single) single = (A.V || 0) >= (B.V || 0) ? 'a' : 'b';
    if (want !== (flip ? flip.to : single)) flip = flip ? { from: flip.to, to: flip.from, f: 1 - flip.f } : { from: single, to: want, f: 0 };
    A.V = want === 'a' ? 1 : 0; B.V = want === 'b' ? 1 : 0;
  } else {
    const ta = vt(a0, a1), tb = vt(b0, b1);
    A.V = A.V === undefined ? ta : lerp(A.V, ta, f); B.V = B.V === undefined ? tb : lerp(B.V, tb, f);
    if (!flip) single = null;
  }
  if (flip) { flip.f += dt / 0.85; single = flip.f >= 0.5 ? flip.to : flip.from; if (flip.f >= 1) flip = null; }
  const over = (exch || !!flip) && !!single, mix = ease(u);
  let wa = 0, wb = 0, covShown = false;
  for (const id in rigs) {
    const rig = rigs[id], p = rig.pose, o = rigs[id === 'a' ? 'b' : 'a'].pose, g = rig.card;
    if (!p) continue;
    let m, w = 0, v = 1, turn = 0, side = 0;
    if (over && o) {
      g.visible = id === single;
      if (exch) { const pX = rigs[X].pose, pY = rigs[Y].pose; m = (k) => lerp(pX[k], pY[k], mix); }
      else { const pt = rigs[flip.to].pose; m = (k) => pt[k]; }
      if (flip) { const e = sm(flip.f); turn = (id === flip.from ? e : e - 1) * Math.PI; }
    } else {
      v = o ? clamp(rig.V, 0, 1) : 1; w = 1 - ease(v); m = (k) => lerp(p[k], o ? o[k] : p[k], w);
      const dx = o ? p.x - o.x : 0; side = Math.abs(dx) > 2 ? Math.sign(dx) : (id === 'a' ? 1 : -1);
      g.visible = v > 0.015;
    }
    if (id === 'a') wa = w; else wb = w;
    // data-fade anchors: how far the project cover has come up on the card (the page lays the cover over the card's face, see onCover)
    const fd = sm((p.fade - 0.5) / 0.45); rig.fd = fd;
    rig.sh.visible = rig.halo.visible = g.visible;
    // the accent light follows its target slowly (about a second), so it fades in instead of snapping on at a coloured block
    const dkT = m('dark'); rig.dk = rig.dk === undefined ? dkT : lerp(rig.dk, dkT, 1 - Math.exp(-dt * 1.7));
    if (!g.visible) continue;
    const h = m('h') * lerp(0.965, 1, v), px = m('x') + side * Math.sin(Math.PI * w) * m('h') * 0.5, py = m('y'), pz = m('z') - w * 26;
    g.position.set(px, py, pz); g.scale.setScalar(h);
    g.rotation.set(m('rx'), m('ry') + turn, m('rz'));
    if (id === 'b') photoFit(m('rz'));
    if (id === 'a' && fd > 0.004 && api.onCover) {
      g.updateMatrixWorld(); const q = [];
      for (const c of COV) { cvV.set(c[0], c[1], FZ).applyMatrix4(g.matrixWorld).project(camera); q.push((cvV.x + 1) / 2 * VW, (1 - cvV.y) / 2 * VH); }
      cvN.set(0, 0, 1).transformDirection(g.matrixWorld); cvV.copy(camera.position).sub(g.position);
      api.onCover(q, cvN.dot(cvV) > 0 ? fd : 0); covShown = true; covOn = true;
    }
    const dk = rig.dk, light = 1 - dk;
    rig.sh.position.set(px + h * 0.1, py - h * 0.09, pz - 40); rig.sh.scale.set(h * 1.55, h * 1.75, 1); rig.sh.material.opacity = 0.2 * light * v;
    rig.halo.position.set(px, py, pz - 20); rig.halo.scale.set(h * 1.6, h * 1.8, 1); rig.halo.material.opacity = dk * g.userData.glow * v;
    g.userData.edge.emissiveIntensity = Math.pow(dk, 1.6) * g.userData.glow * 1.6;
    dark = Math.max(dark, dk * v);
  }
  if (covOn && !covShown) { covOn = false; if (api.onCover) api.onCover(null, 0); }
  dust.visible = !!(window.__fx && window.__fx.dust);
  if (dust.visible) {
    const mid = s + VH / 2, band = bands.find((b) => mid >= b[0] && mid < b[1]); bgDark = lerp(bgDark, band ? band[2] : 0, f * 0.5);
    dust.scale.set(VW * 1.5, VH * 2.2, 900);
    dust.position.y = ((s * 0.22) % (VH * 1.1)) - VH * 0.55 + Math.sin(time * 0.2) * 20;
    dust.rotation.y = Math.sin(time * 0.07) * 0.25 + pmx * 0.12; dust.rotation.x = pmy * 0.08;
    dust.children.forEach((p) => { p.material.color.setRGB(lerp(0.2, 1, bgDark), lerp(0.2, 0.9, bgDark), lerp(0.22, 0.94, bgDark)); p.material.opacity = p.userData.op * lerp(0.8, 1.5, bgDark); });
  }
  const dg = Math.pow(dark, 1.8); // light intensity is not perceived linearly: this keeps the rise even from start to end
  rim.intensity = 0.35 + dg * 5.8; rim2.intensity = dg * 2.2; key.intensity = 2.2 - dark * 1.1; fill.intensity = 0.5 - dark * 0.3;
  if ('environmentIntensity' in scene) scene.environmentIntensity = 1 - dark * 0.45;
  photoMat.emissiveIntensity = 0.35 + dark * 0.45;
  // back layer first, then the front card on a clean depth buffer
  const back = wb > 0.5 && wb >= wa ? 'b' : 'a', front = back === 'a' ? 'b' : 'a', vis = {};
  for (const id in rigs) vis[id] = [rigs[id].card.visible, rigs[id].sh.visible, rigs[id].halo.visible];
  const show = (id, on) => { const r = rigs[id]; r.card.visible = on && vis[id][0]; r.sh.visible = on && vis[id][1]; r.halo.visible = on && vis[id][2]; };
  const dv = dust.visible;
  renderer.clear(); show(front, false); show(back, true); renderer.render(scene, camera);
  renderer.clearDepth(); show(back, false); show(front, true); dust.visible = false; renderer.render(scene, camera);
  show(back, true); dust.visible = dv;
}
resize();
requestAnimationFrame((t) => { last = t; frame(t); document.documentElement.classList.add('has3d'); });
addEventListener('load', measure);
if (document.fonts && document.fonts.ready) document.fonts.ready.then(measure);
window.__card = api;
