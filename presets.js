// Contoh kode. Tambahkan preset Anda sendiri di sini: 'Nama': `kode`
export const PRESETS = {

'Globe rute koneksi': `// Globe 3D dengan pin & rute. Loop mulus: 1 putaran per durasi.
const COLOR = new THREE.Color(params.color), ACCENT = new THREE.Color(params.accent);
let s = params.seed || 1; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
camera.fov = 32; camera.position.set(0, 0.8, 8.6); camera.lookAt(0, 0, 0);
camera.updateProjectionMatrix();

const globe = new THREE.Group(); globe.rotation.z = 0.41; scene.add(globe);
const R = 1.6;
const ll2v = (lat, lon, r = R) => { const p = (90 - lat) * Math.PI / 180, th = (lon + 180) * Math.PI / 180;
  return new THREE.Vector3(-r * Math.sin(p) * Math.cos(th), r * Math.cos(p), r * Math.sin(p) * Math.sin(th)); };

globe.add(new THREE.Mesh(new THREE.SphereGeometry(R * 0.995, 64, 64),
  new THREE.MeshBasicMaterial({ color: 0x02121a, transparent: true, opacity: 0.85 })));

const pos = [];
for (let i = 0; i < 6000; i++) { const y = 1 - i / 5999 * 2, r = Math.sqrt(1 - y * y), th = i * 2.39996;
  pos.push(Math.cos(th) * r * R * 1.002, y * R * 1.002, Math.sin(th) * r * R * 1.002); }
const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
globe.add(new THREE.Points(pg, new THREE.PointsMaterial({ color: COLOR, size: 0.016, transparent: true, opacity: 0.8 })));

const gridMat = new THREE.LineBasicMaterial({ color: COLOR, transparent: true, opacity: 0.22 });
for (let lat = -60; lat <= 60; lat += 30) { const p = []; for (let lon = -180; lon <= 180; lon += 4) p.push(ll2v(lat, lon, R * 1.003));
  globe.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(p), gridMat)); }
for (let lon = -180; lon < 180; lon += 30) { const p = []; for (let lat = -90; lat <= 90; lat += 4) p.push(ll2v(lat, lon, R * 1.003));
  globe.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(p), gridMat)); }

scene.add(new THREE.Mesh(new THREE.SphereGeometry(R * 1.12, 64, 64), new THREE.ShaderMaterial({
  transparent: true, side: THREE.BackSide, depthWrite: false, uniforms: { c: { value: COLOR } },
  vertexShader: 'varying vec3 n; void main(){ n=normalize(normalMatrix*normal); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader: 'uniform vec3 c; varying vec3 n; void main(){ float i=pow(max(0.62+dot(n,vec3(0,0,1.)),0.),4.); gl_FragColor=vec4(c,clamp(i*2.2,0.,0.85)); }'
})));

const cities = [[-6.2,106.8],[1.35,103.8],[35.7,139.7],[51.5,-0.1],[40.7,-74],[-33.9,151.2],[25.2,55.3],
  [48.9,2.35],[37.8,-122.4],[-23.5,-46.6],[19.1,72.9],[55.8,37.6],[-1.3,36.8],[30,31.2],[-8.65,115.2]];
const pins = cities.map(([la, lo]) => {
  const v = ll2v(la, lo, R * 1.005);
  const ring = new THREE.Mesh(new THREE.RingGeometry(0.02, 0.032, 32),
    new THREE.MeshBasicMaterial({ color: ACCENT, transparent: true, side: THREE.DoubleSide }));
  const dot = new THREE.Mesh(new THREE.CircleGeometry(0.014, 16), new THREE.MeshBasicMaterial({ color: ACCENT }));
  for (const m of [ring, dot]) { m.position.copy(v); m.lookAt(v.clone().multiplyScalar(2)); globe.add(m); }
  return { ring, ph: rnd() };
});

const routes = [];
for (let i = 0; i < 14; i++) {
  const a = cities[Math.floor(rnd() * cities.length)], b = cities[Math.floor(rnd() * cities.length)];
  if (a === b) continue;
  const va = ll2v(...a), vb = ll2v(...b);
  const mid = va.clone().add(vb).multiplyScalar(0.5).normalize().multiplyScalar(R + va.distanceTo(vb) * 0.45);
  const curve = new THREE.QuadraticBezierCurve3(va, mid, vb), pts = curve.getPoints(120);
  const line = new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts),
    new THREE.LineBasicMaterial({ color: COLOR, transparent: true }));
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.018, 12, 12), new THREE.MeshBasicMaterial({ color: 0xffffff }));
  globe.add(line, head);
  routes.push({ line, head, curve, ph: rnd(), n: pts.length });
}

return (t) => {
  globe.rotation.y = t * Math.PI * 2;
  for (const p of pins) { const k = (t * 3 + p.ph) % 1; p.ring.scale.setScalar(1 + k * 2.5); p.ring.material.opacity = 1 - k; }
  for (const r of routes) {
    const k = (t * 2 + r.ph) % 1, grow = Math.min(1, k * 2);
    r.line.geometry.setDrawRange(0, Math.max(2, Math.floor(r.n * grow)));
    r.line.material.opacity = 0.9 * (k < 0.5 ? 1 : 1 - (k - 0.5) * 2);
    r.head.position.copy(r.curve.getPoint(grow)); r.head.visible = k < 0.5;
  }
};`,

'Cincin HUD 3D': `// Cincin HUD berlapis yang berputar dalam ruang 3D. Loop mulus.
const COLOR = new THREE.Color(params.color), ACCENT = new THREE.Color(params.accent);
let s = params.seed || 1; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
camera.position.set(0, 2.2, 7); camera.lookAt(0, 0, 0);

const root = new THREE.Group(); scene.add(root);
const rings = [];
for (let i = 0; i < 7; i++) {
  const r = 1 + i * 0.32, segs = [1, 2, 3, 4, 6][Math.floor(rnd() * 5)], gap = 0.1 + rnd() * 0.3;
  const g = new THREE.Group();
  for (let k = 0; k < segs; k++) {
    const len = Math.PI * 2 / segs * (1 - gap);
    const geo = new THREE.RingGeometry(r, r + 0.02 + rnd() * 0.08, 96, 1, k * Math.PI * 2 / segs, len);
    g.add(new THREE.Mesh(geo, new THREE.MeshBasicMaterial({
      color: i === 3 ? ACCENT : COLOR, transparent: true, opacity: 0.5 + rnd() * 0.5, side: THREE.DoubleSide })));
  }
  // garis tick
  if (rnd() < 0.4) {
    const p = [];
    for (let k = 0; k < 120; k++) { const a = k / 120 * Math.PI * 2, L = k % 10 ? 0.05 : 0.12;
      p.push(Math.cos(a) * (r + 0.15), Math.sin(a) * (r + 0.15), 0, Math.cos(a) * (r + 0.15 + L), Math.sin(a) * (r + 0.15 + L), 0); }
    const lg = new THREE.BufferGeometry(); lg.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
    g.add(new THREE.LineSegments(lg, new THREE.LineBasicMaterial({ color: COLOR, transparent: true, opacity: 0.6 })));
  }
  g.rotation.x = -Math.PI / 2;
  g.position.y = (i - 3) * 0.06;
  root.add(g);
  rings.push({ g, speed: [-2, -1, 1, 2][Math.floor(rnd() * 4)] });
}
// inti
const core = new THREE.Mesh(new THREE.IcosahedronGeometry(0.45, 1),
  new THREE.MeshBasicMaterial({ color: COLOR, wireframe: true, transparent: true, opacity: 0.9 }));
root.add(core);

return (t) => {
  const T = t * Math.PI * 2;
  for (const r of rings) r.g.rotation.z = T * r.speed / 2;
  core.rotation.set(T, T * 2, 0);
  core.scale.setScalar(1 + 0.1 * Math.sin(T * 4));
  root.rotation.y = Math.sin(T) * 0.25;
};`,

'Teks 3D + Bloom': `// Teks 3D metalik dengan glow (bloom). Ganti TEKS sesuai kebutuhan.
const TEKS = 'BREAKING NEWS';
const COLOR = new THREE.Color(params.color);
const { EffectComposer, RenderPass, UnrealBloomPass, OutputPass, TextGeometry, RoomEnvironment } = ADDONS;

const font = await loadFont('sans');            // 'sans' atau 'mono'
const geo = new TextGeometry(TEKS, { font, size: 0.6, depth: 0.18, curveSegments: 8,
  bevelEnabled: true, bevelThickness: 0.04, bevelSize: 0.025, bevelSegments: 4 });
geo.center();

// Lingkungan pantulan untuk material metal
const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

const text = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: 0xdfe8f0, metalness: 1, roughness: 0.25 }));
scene.add(text);

// Garis cahaya yang menyapu di belakang teks (inilah yang ber-bloom)
const bar = new THREE.Mesh(new THREE.PlaneGeometry(14, 0.06), new THREE.MeshBasicMaterial({ color: COLOR }));
bar.position.z = -0.4; scene.add(bar);
const bar2 = bar.clone(); bar2.position.y = -0.75; scene.add(bar2);

camera.fov = 30; camera.updateProjectionMatrix();
camera.position.set(0, 0, 12);

const composer = new EffectComposer(renderer);
composer.addPass(new RenderPass(scene, camera));
composer.addPass(new UnrealBloomPass(new THREE.Vector2(W, H), 0.8, 0.4, 0.85)); // kekuatan, radius, threshold
composer.addPass(new OutputPass());

return {
  composer,
  update: (t) => {
    const T = t * Math.PI * 2;
    text.rotation.y = Math.sin(T) * 0.35;
    text.rotation.x = Math.sin(T * 2) * 0.05;
    bar.position.y = 0.75; bar.scale.x = 0.5 + 0.5 * Math.sin(T * 2) ** 2;
    bar2.scale.x = 0.5 + 0.5 * Math.cos(T * 2) ** 2;
  }
};`,

'HUD garis tebal + Bloom': `// Lingkaran HUD dengan garis tebal (Line2) dan glow. Loop mulus.
const { EffectComposer, RenderPass, UnrealBloomPass, OutputPass, Line2, LineMaterial, LineGeometry } = ADDONS;
const COLOR = new THREE.Color(params.color), ACCENT = new THREE.Color(params.accent);
let s = params.seed || 1; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
camera.position.set(0, 0, 10);

const arcs = [];
for (let i = 0; i < 9; i++) {
  const r = 1.2 + i * 0.38, len = Math.PI * (0.3 + rnd() * 1.5), pts = [];
  for (let k = 0; k <= 80; k++) { const a = k / 80 * len; pts.push(Math.cos(a) * r, Math.sin(a) * r, 0); }
  const g = new LineGeometry(); g.setPositions(pts);
  const m = new LineMaterial({ color: i % 4 === 2 ? ACCENT : COLOR, linewidth: 2 + rnd() * 8, worldUnits: false });
  m.resolution.set(W, H);
  const line = new Line2(g, m); scene.add(line);
  arcs.push({ line, speed: [-2, -1, 1, 2][Math.floor(rnd() * 4)], off: rnd() * Math.PI * 2 });
}
const composer = new EffectComposer(renderer);
composer.addPass(new RenderPass(scene, camera));
composer.addPass(new UnrealBloomPass(new THREE.Vector2(W, H), 0.9, 0.4, 0));
composer.addPass(new OutputPass());

return { composer, update: (t) => {
  for (const a of arcs) a.line.rotation.z = a.off + t * Math.PI * 2 * a.speed / 2;
}};`,

'Model GLB (contoh)': `// Memuat model .glb lalu memutarnya 360 derajat.
// Taruh file model di repo, misalnya assets/model.glb, lalu ubah URL di bawah.
// Gunakan hanya model buatan sendiri atau berlisensi komersial (bukan merek/produk asli).
const URL_MODEL = 'assets/model.glb';
const { GLTFLoader, RoomEnvironment } = ADDONS;
const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
scene.add(new THREE.DirectionalLight(0xffffff, 2).translateX(3).translateY(4).translateZ(5));

let model;
try {
  model = (await new GLTFLoader().loadAsync(URL_MODEL)).scene;
} catch (e) {
  // fallback kalau file belum ada: torus knot
  model = new THREE.Mesh(new THREE.TorusKnotGeometry(1, 0.35, 256, 48),
    new THREE.MeshStandardMaterial({ color: params.color, metalness: 0.9, roughness: 0.2 }));
}
// skala otomatis agar pas di layar
const box = new THREE.Box3().setFromObject(model), size = box.getSize(new THREE.Vector3()).length();
model.position.sub(box.getCenter(new THREE.Vector3()));
const pivot = new THREE.Group(); pivot.add(model); pivot.scale.setScalar(4 / size); scene.add(pivot);
camera.position.set(0, 1, 7); camera.lookAt(0, 0, 0);

return (t) => { pivot.rotation.y = t * Math.PI * 2; };`,

'Template kosong': `// Tulis scene Anda di sini. Variabel tersedia:
// THREE, renderer, scene, camera, W, H, params {seed, color, accent}
// WAJIB: return fungsi (t) => {...} dengan t = 0..1 sepanjang video.
// Jangan pakai Date.now / clock / requestAnimationFrame, hanya t.

const box = new THREE.Mesh(new THREE.BoxGeometry(2, 2, 2),
  new THREE.MeshNormalMaterial());
scene.add(box);

return (t) => {
  box.rotation.x = t * Math.PI * 2;
  box.rotation.y = t * Math.PI * 2;
};`
};

// Metadata Adobe Stock per preset. Kategori (angka Adobe Stock):
// 1 Animals, 2 Buildings/Architecture, 3 Business, 4 Drinks, 5 Environment, 6 States of Mind,
// 7 Food, 8 Graphic Resources, 9 Hobbies/Leisure, 10 Industry, 11 Landscapes, 12 Lifestyle,
// 13 People, 14 Plants/Flowers, 15 Culture/Religion, 16 Science, 17 Social Issues, 18 Sports,
// 19 Technology, 20 Transport, 21 Travel
export const META = {
  'Globe rute koneksi': {
    title: 'Rotating digital globe with glowing global network connection routes and pulsing location pins',
    category: 19,
    keywords: 'globe, world, earth, global, network, connection, routes, digital, technology, data, map, planet, communication, internet, worldwide, international, business, logistics, flight, travel, futuristic, hologram, holographic, sci-fi, interface, hud, infographic, cyber, rotating, spinning, 3d, render, animation, motion graphics, glowing, dots, grid, abstract, information, connectivity, transfer, satellite, telecommunication, trade, finance, news, broadcast, element, overlay'
  },
  'Cincin HUD 3D': {
    title: 'Futuristic 3D HUD rings rotating around a glowing wireframe core, sci-fi interface element',
    category: 19,
    keywords: 'hud, interface, futuristic, sci-fi, rings, circle, rotating, technology, digital, hologram, holographic, 3d, wireframe, core, element, overlay, ui, display, screen, cyber, tech, data, scanner, radar, target, control, game, virtual, abstract, motion graphics, animation, glowing, neon, energy, reactor, power, science, engineering, innovation, artificial intelligence, ai, system, cyberspace, dashboard, design, graphic, render, circular, spinning, perspective'
  },
  'Teks 3D + Bloom': {
    title: 'Glowing 3D metallic text title animation with light streaks',
    category: 8,
    keywords: 'text, title, 3d, metallic, chrome, glow, light, streak, intro, opener, headline, news, breaking news, broadcast, typography, lettering, logo, reveal, cinematic, shiny, reflection, motion graphics, animation, render, element, overlay, banner, announcement, television, tv, media, bloom, neon, futuristic, modern, design, graphic, background, presentation, promo'
  },
  'HUD garis tebal + Bloom': {
    title: 'Glowing neon HUD circular arcs rotating, futuristic interface element',
    category: 19,
    keywords: 'hud, interface, circle, arc, neon, glow, futuristic, sci-fi, ui, element, overlay, technology, digital, rotating, rings, hologram, holographic, cyber, radar, scanner, target, display, screen, tech, data, motion graphics, animation, abstract, design, graphic, bloom, light, energy, game, virtual, control, dashboard, circular, spinning'
  },
  'Model GLB (contoh)': {
    title: '3D object rotating 360 degrees',
    category: 8,
    keywords: '3d, object, rotating, 360, turntable, render, animation, product, model, isolated, design, element'
  },
  'Template kosong': {
    title: 'Abstract 3D animated object',
    category: 8,
    keywords: '3d, animation, motion graphics, abstract, render, object, design, element'
  }
};
