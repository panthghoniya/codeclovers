import gsap from "gsap";
import { BufferAttribute, BufferGeometry, CanvasTexture, CapsuleGeometry, CatmullRomCurve3, Color, Group, Mesh, MeshMatcapMaterial, PerspectiveCamera, Points, Scene, ShaderMaterial, Shape, SphereGeometry, SRGBColorSpace, TubeGeometry, Vector3, WebGLRenderer } from "three";
import { angles } from "./clover";
import { type createWaves, headerLogo, pixelRatio, run } from "./waves";

// The opening on computers: </> bursts into bits of code, the bits swirl into a clover, four soft leaves
// unfold, and the clover flies to the header. One unit here is one unit of the logo drawing, with y up.

const LEAF = "#94e88c";
const SCALE = 1.9; // pixels per unit, the same as --size in home.css
const GLYPHS = ["<", ">", "/", "{", "}", ";", "0", "1"];
const COUNT = 1400;

const heart = new Shape().moveTo(0, 0).bezierCurveTo(-9, 15, -41, 26, -41, 54).bezierCurveTo(-41, 71, -28, 80, -16.5, 80).bezierCurveTo(-8, 80, -2.5, 76, 0, 69)
  .bezierCurveTo(2.5, 76, 8, 80, 16.5, 80).bezierCurveTo(28, 80, 41, 71, 41, 54).bezierCurveTo(41, 26, 9, 15, 0, 0);

/** One leaf as a soft cushion: thick in the middle, round at the edge, with a shallow fold down its length. */
function leafGeometry() {
  const edge = heart.getPoints(36).slice(0, -1), n = edge.length, rings = 22, middleY = 47;
  const position: number[] = [], index: number[] = [];
  for (const side of [1, -1]) {
    const base = position.length / 3;
    for (let ring = 0; ring <= rings; ring++) {
      const k = Math.sin((ring / rings) * (Math.PI / 2)); // more rings near the edge, where it curves most
      for (const { x, y } of edge) {
        const fold = 3.2 * Math.exp(-((x * k) ** 2) / 26) * (1 - k ** 6);
        position.push(x * k, middleY + (y - middleY) * k + 6, side * (13 * Math.sqrt(Math.max(0, 1 - k * k)) ** 0.85 - fold));
      }
    }
    for (let ring = 0; ring < rings; ring++) {
      for (let i = 0; i < n; i++) {
        const a = base + ring * n + i, b = base + ring * n + ((i + 1) % n), c = a + n, d = b + n;
        index.push(...(side > 0 ? [a, d, c, a, b, d] : [a, c, d, a, d, b]));
      }
    }
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new BufferAttribute(new Float32Array(position), 3));
  geometry.setIndex(index);
  geometry.computeVertexNormals();
  return geometry;
}

/** Studio lighting painted on a ball. The material looks its colour up here, which is quick on any computer. */
function studio(light: string, body: string, shade: string, rim: string, shine: number) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 256;
  const ctx = canvas.getContext("2d")!;
  const paint = (x: number, y: number, r0: number, r1: number, stops: [number, string][]) => {
    const g = ctx.createRadialGradient(x, y, r0, x, y, r1);
    stops.forEach(([at, colour]) => g.addColorStop(at, colour));
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 256, 256);
  };
  paint(104, 88, 10, 190, [[0, light], [0.45, body], [1, shade]]);
  paint(110, 104, 118, 166, [[0, `${rim}00`], [0.75, `${rim}b0`], [1, `${rim}ff`]]);
  paint(84, 66, 0, 46, [[0, `rgba(255,255,255,${shine})`], [0.35, `rgba(255,255,255,${shine * 0.55})`], [1, "rgba(255,255,255,0)"]]);
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  return new MeshMatcapMaterial({ matcap: texture, transparent: true });
}

const strokes: [number, number, number, number][] = [
  [-26, 23, -49, 0], [-49, 0, -26, -23], [28, 23, 51, 0], [51, 0, 28, -23], [9, 27, -10.5, -51.6],
];

/** A round-ended bar from one point to another. */
function bar([x1, y1, x2, y2]: number[], z: number, material: MeshMatcapMaterial) {
  const mesh = new Mesh(new CapsuleGeometry(7.25, Math.hypot(x2 - x1, y2 - y1), 8, 20), material);
  mesh.position.set((x1 + x2) / 2, (y1 + y2) / 2, z);
  mesh.rotation.z = Math.atan2(y2 - y1, x2 - x1) - Math.PI / 2;
  return mesh;
}

/** One picture holding every character, side by side. */
function glyphs() {
  const size = 64;
  const canvas = document.createElement("canvas");
  canvas.width = size * GLYPHS.length;
  canvas.height = size;
  const ctx = canvas.getContext("2d")!;
  ctx.font = `bold ${size * 0.8}px ui-monospace, Menlo, Consolas, monospace`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = "#fff";
  GLYPHS.forEach((g, i) => ctx.fillText(g, size * (i + 0.5), size * 0.53));
  return new CanvasTexture(canvas);
}

function codeBits(ratio: number) {
  const edge = heart.getPoints(24);
  const from = new Float32Array(COUNT * 3), far = new Float32Array(COUNT * 3), to = new Float32Array(COUNT * 3);
  const tint = new Float32Array(COUNT * 3), seed = new Float32Array(COUNT * 2);
  const tints = [LEAF, LEAF, "#b9fdb1", "#fda488", "#e9e9e9"].map((c) => new Color(c));
  for (let i = 0; i < COUNT; i++) {
    const [x1, y1, x2, y2] = strokes[i % strokes.length], k = Math.random();
    from.set([x1 + (x2 - x1) * k + (Math.random() - 0.5) * 12, y1 + (y2 - y1) * k + (Math.random() - 0.5) * 12, 0], i * 3);
    const turn = Math.random() * Math.PI * 2, reach = 110 + Math.random() ** 0.7 * 300;
    far.set([Math.cos(turn) * reach, Math.sin(turn) * reach * 0.62, (Math.random() - 0.5) * 380], i * 3);
    // Somewhere on one of the four leaves.
    const rim = edge[Math.floor(Math.random() * edge.length)], spread = Math.sqrt(Math.random()), lean = (-angles[i % 4] * Math.PI) / 180;
    const lx = rim.x * spread, ly = 53 + (rim.y - 47) * spread;
    const x = lx * Math.cos(lean) - ly * Math.sin(lean), y = lx * Math.sin(lean) + ly * Math.cos(lean);
    to.set([x, y, (Math.random() - 0.5) * 26], i * 3);
    tints[i % tints.length].toArray(tint, i * 3);
    seed.set([Math.random(), i % GLYPHS.length], i * 2);
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new BufferAttribute(from, 3));
  geometry.setAttribute("far", new BufferAttribute(far, 3));
  geometry.setAttribute("to", new BufferAttribute(to, 3));
  geometry.setAttribute("tint", new BufferAttribute(tint, 3));
  geometry.setAttribute("seed", new BufferAttribute(seed, 2));
  const material = new ShaderMaterial({
    transparent: true, depthWrite: false,
    uniforms: { map: { value: glyphs() }, burst: { value: 0 }, gather: { value: 0 }, fade: { value: 1 }, size: { value: 13 * SCALE * ratio }, depth: { value: 1 } },
    vertexShader: `
      attribute vec3 far, to, tint; attribute vec2 seed;
      uniform float burst, gather, size, depth;
      varying vec3 vTint; varying float vGlyph;
      void main() {
        float g = smoothstep(0.0, 1.0, clamp(gather * 1.5 - seed.x * 0.5, 0.0, 1.0));
        vec3 p = mix(mix(position, far, burst), to, g);
        float a = burst * 0.5 + g * (1.0 - g) * 5.0 + gather * 0.8 * (1.0 - g);
        p.xy = mat2(cos(a * (1.0 - g)), sin(a * (1.0 - g)), -sin(a * (1.0 - g)), cos(a * (1.0 - g))) * p.xy;
        vec4 view = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * view;
        gl_PointSize = size * (0.55 + seed.x * 0.8) * mix(1.0, 0.65, g) * depth / -view.z;
        vTint = tint; vGlyph = seed.y;
      }`,
    fragmentShader: `
      uniform sampler2D map; uniform float fade; varying vec3 vTint; varying float vGlyph;
      void main() {
        float a = texture2D(map, vec2((vGlyph + gl_PointCoord.x) / ${GLYPHS.length}.0, 1.0 - gl_PointCoord.y)).a;
        gl_FragColor = vec4(vTint, a * fade);
        #include <colorspace_fragment>
      }`,
  });
  const points = new Points(geometry, material);
  points.frustumCulled = false;
  return { points, uniforms: material.uniforms };
}

export function play(canvas: HTMLCanvasElement, waves: ReturnType<typeof createWaves>) {
  const { dataset } = document.documentElement;
  // Throws on computers that would have to draw this without a graphics chip; they get the light version.
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, failIfMajorPerformanceCaveat: true });
  const ratio = pixelRatio();
  const { innerWidth: w, innerHeight: h } = window;
  renderer.setPixelRatio(ratio);
  renderer.setSize(w, h, false);
  const camera = new PerspectiveCamera(26, w / h, 10, 6000);
  camera.position.z = h / SCALE / 2 / Math.tan((13 * Math.PI) / 180);
  const scene = new Scene();

  const green = studio("#c4ffb9", "#8fe887", "#4db35c", "#fdc0a0", 0.95);
  const dark = studio("#8fdc86", "#5fbf66", "#2f8a45", "#4db35c", 0.2);
  const ink = studio("#3d423d", "#141614", "#050505", "#6fae6a", 0.75);

  const clover = new Group();
  const shape = leafGeometry();
  const leaves = angles.map((deg) => {
    const holder = new Group();
    holder.rotation.z = (-deg * Math.PI) / 180;
    const leaf = new Mesh(shape, green);
    holder.add(leaf);
    clover.add(holder);
    return leaf;
  });
  // A darker heart behind the leaves, and a stem that bends a little.
  const heartwood = new Mesh(new SphereGeometry(1, 40, 24), dark);
  heartwood.scale.set(60, 16, 7);
  heartwood.position.z = -3;
  const stem = new Mesh(new TubeGeometry(new CatmullRomCurve3([new Vector3(0, -8, -3), new Vector3(-9, -42, -4), new Vector3(-15, -72, -2), new Vector3(-23, -100, 3)]), 40, 6.4, 18), green);
  const tip = new Mesh(new SphereGeometry(6.4, 18, 12), green);
  tip.position.set(-23, -100, 3);
  const foot = new Group();
  foot.add(stem, tip);
  const code = new Group();
  code.add(...strokes.map((s) => bar(s, 17, ink)));
  const core = new Group();
  core.add(heartwood);
  clover.add(core, foot, code);

  const { points, uniforms } = codeBits(ratio);
  uniforms.depth.value = camera.position.z;
  const all = new Group();
  all.position.y = 28 / SCALE;
  all.add(clover, points);
  scene.add(all);

  // From the middle of the screen to the clover in the header.
  const logo = headerLogo();
  const home = { x: (logo.x - w / 2) / SCALE, y: (h / 2 - logo.y) / SCALE, z: 0 };
  const small = logo.unit / SCALE;

  const parts = [...leaves, core, foot].map((m) => m.scale);
  const tl = gsap.timeline({ paused: true });
  tl.to(uniforms.burst, { value: 1, duration: 0.8, ease: "expo.out" }, 0)
    .to(uniforms.gather, { value: 1, duration: 1, ease: "power1.inOut" }, 0.4)
    .to(uniforms.fade, { value: 0, duration: 0.35 }, 1.4)
    .fromTo(all.rotation, { y: -2.6, x: 0.45 }, { y: 0, x: 0, duration: 1.75, ease: "power3.out" }, 0.6)
    .fromTo(parts, { x: 0.001, y: 0.001, z: 0.001 }, { x: 1, y: 1, z: 1, duration: 0.7, stagger: 0.07, ease: "back.out(1.5)" }, 1)
    .fromTo(leaves.map((l) => l.rotation), { x: 1.35 }, { x: 0, duration: 0.85, stagger: 0.07, ease: "back.out(1.3)" }, 1)
    .fromTo(code.position, { z: 90 }, { z: 0, duration: 0.45, ease: "power3.in" }, 1.5)
    .fromTo(ink, { opacity: 0 }, { opacity: 1, duration: 0.25 }, 1.5)
    .to(clover.scale, { x: 1.07, y: 1.07, z: 0.8, duration: 0.1, yoyo: true, repeat: 1, ease: "sine.out" }, 1.93)
    .fromTo(".opening-name span", { yPercent: 110 }, { yPercent: 0, duration: 0.5, stagger: 0.022, ease: "power3.out" }, 1.6)
    .to(".opening-name", { opacity: 0, duration: 0.2 }, 2.4)
    .to(all.rotation, { y: Math.PI * 2, duration: 1.1, ease: "power2.inOut" }, 2.4)
    .to(all.position, { ...home, duration: 0.85, ease: "power3.inOut" }, 2.65)
    .to(all.scale, { x: small, y: small, z: small, duration: 0.85, ease: "power3.inOut" }, 2.65)
    .to(".opening", { opacity: 0, duration: 0.15 }, 3.52);
  waves.open(tl, 2.35);

  // Draw everything once out of sight, so that nothing has to be prepared while it moves.
  renderer.render(scene, camera);
  tl.time(0.01);

  const stop = () => {
    scene.traverse((o) => {
      if (o instanceof Mesh || o instanceof Points) o.geometry.dispose();
    });
    [green, dark, ink].forEach((m) => (m.matcap!.dispose(), m.dispose()));
    uniforms.map.value.dispose();
    renderer.dispose();
    renderer.forceContextLoss();
    waves.stop();
    gsap.set([".opening", ".opening-name", ".opening-name span"], { clearProps: "all" });
  };
  const draw = () => {
    code.visible = ink.opacity > 0;
    points.visible = uniforms.fade.value > 0;
    waves.draw();
    renderer.render(scene, camera);
    return dataset.opening === "3d";
  };
  // Let </> finish drawing before it bursts.
  const drawn = document.querySelector(".opening-code")!.getAnimations({ subtree: true }).map((a) => a.finished);
  Promise.allSettled(drawn).then(() => {
    if (dataset.opening !== "wait") return stop();
    draw();
    dataset.opening = "3d";
    run(tl, draw, stop, () => {
      renderer.setPixelRatio(Math.min(ratio, 1));
      uniforms.size.value *= Math.min(ratio, 1) / ratio;
      waves.resize(Math.min(ratio, 1));
    });
  });
}
