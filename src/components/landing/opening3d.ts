import gsap from "gsap";
import {
  BufferAttribute, BufferGeometry, CanvasTexture, CapsuleGeometry, Color, DirectionalLight, ExtrudeGeometry, Group, HemisphereLight, Mesh,
  MeshStandardMaterial, PerspectiveCamera, PointLight, Points, Scene, ShaderMaterial, Shape, WebGLRenderer,
} from "three";
import { angles, outline } from "./clover";

// The opening on computers: </> bursts into bits of code, the bits swirl into a clover, four 3D leaves
// unfold, and the clover flies at the camera. One unit here is one unit of the logo drawing, with y up.

const LEAF = "#94e88c";
const SCALE = 1.7; // pixels per unit, the same as --size in home.css
const GLYPHS = ["<", ">", "/", "{", "}", ";", "0", "1"];
const COUNT = 1500;

const leafShape = () =>
  new Shape().moveTo(0, 0).bezierCurveTo(-9, 15, -41, 26, -41, 54).bezierCurveTo(-41, 71, -28, 80, -16.5, 80).bezierCurveTo(-8, 80, -2.5, 76, 0, 69)
    .bezierCurveTo(2.5, 76, 8, 80, 16.5, 80).bezierCurveTo(28, 80, 41, 71, 41, 54).bezierCurveTo(41, 26, 9, 15, 0, 0);
const barShape = () => new Shape().moveTo(-64, -13).lineTo(-64, 13).lineTo(64, 13).lineTo(64, -13).closePath();

const strokes: [number, number, number, number][] = [
  [-26, 23, -49, 0], [-49, 0, -26, -23], [28, 23, 51, 0], [51, 0, 28, -23], [9, 27, -10.5, -51.6],
];

/** A round-ended bar from one point to another. */
function bar([x1, y1, x2, y2]: number[], z: number, material: MeshStandardMaterial) {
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
  const corners = outline.slice(1, -1).split("L").map((p) => p.split(" ").map(Number));
  const inside = (x: number, y: number) => {
    let hit = false;
    for (let i = 0, j = corners.length - 1; i < corners.length; j = i++) {
      const [ax, ay] = corners[i], [bx, by] = corners[j];
      if (ay > y !== by > y && x < ((bx - ax) * (y - ay)) / (by - ay) + ax) hit = !hit;
    }
    return hit;
  };
  const from = new Float32Array(COUNT * 3), far = new Float32Array(COUNT * 3), to = new Float32Array(COUNT * 3);
  const tint = new Float32Array(COUNT * 3), seed = new Float32Array(COUNT * 2);
  const tints = [LEAF, LEAF, "#b9fdb1", "#fda488", "#e9e9e9"].map((c) => new Color(c));
  for (let i = 0; i < COUNT; i++) {
    const [x1, y1, x2, y2] = strokes[i % strokes.length], k = Math.random();
    from.set([x1 + (x2 - x1) * k + (Math.random() - 0.5) * 12, y1 + (y2 - y1) * k + (Math.random() - 0.5) * 12, 0], i * 3);
    const turn = Math.random() * Math.PI * 2, reach = 130 + Math.random() ** 0.7 * 330;
    far.set([Math.cos(turn) * reach, Math.sin(turn) * reach * 0.62, (Math.random() - 0.4) * 460], i * 3);
    let x = 0, y = 0;
    do { x = (Math.random() - 0.5) * 180; y = (Math.random() - 0.5) * 180; } while (!inside(x, y));
    to.set([x, -y, (Math.random() - 0.5) * 26], i * 3);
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

export function play(canvas: HTMLCanvasElement) {
  const { dataset } = document.documentElement;
  // Throws on computers that would have to draw this without a graphics chip; they get the light version.
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, failIfMajorPerformanceCaveat: true });
  const ratio = Math.min(window.devicePixelRatio, 1.75);
  const { innerWidth: w, innerHeight: h } = window;
  renderer.setPixelRatio(ratio);
  renderer.setSize(w, h, false);

  const camera = new PerspectiveCamera(30, w / h, 1, 6000);
  camera.position.z = h / SCALE / 2 / Math.tan(Math.PI / 12);
  const scene = new Scene();
  const sky = new HemisphereLight("#ffffff", "#5fae6a", 2);
  const sun = new DirectionalLight("#ffffff", 2.1);
  sun.position.set(-200, 320, 420);
  const glow = new PointLight("#fda488", 90000, 0, 1.9);
  glow.position.set(230, -120, 130);
  scene.add(sky, sun, glow);

  const green = new MeshStandardMaterial({ color: LEAF, roughness: 0.42, emissive: LEAF, emissiveIntensity: 0 });
  const ink = new MeshStandardMaterial({ color: "#0b0b0b", roughness: 0.3, transparent: true });
  const solid = { bevelEnabled: true, bevelThickness: 7, bevelSize: 4, bevelOffset: -4, bevelSegments: 6, curveSegments: 28 };

  const clover = new Group();
  const leafGeometry = new ExtrudeGeometry(leafShape(), { ...solid, depth: 12 }).translate(0, 6, -6);
  const leaves = angles.map((deg) => {
    const holder = new Group();
    holder.rotation.z = (-deg * Math.PI) / 180;
    const leaf = new Mesh(leafGeometry, green);
    holder.add(leaf);
    clover.add(holder);
    return leaf;
  });
  const middle = new Mesh(new ExtrudeGeometry(barShape(), { ...solid, depth: 8 }).translate(0, 0, -4), green);
  const stem = bar([9, 27, -22, -98], 0, green);
  const code = new Group();
  code.add(...strokes.map((s) => bar(s, 13, ink)));
  clover.add(middle, stem, code);
  const { points, uniforms } = codeBits(ratio);
  uniforms.depth.value = camera.position.z;
  const all = new Group();
  all.position.y = 24 / SCALE;
  all.add(clover, points);
  scene.add(all);

  const parts = [...leaves, middle, stem].map((m) => m.scale);
  const tl = gsap.timeline({ paused: true });
  const stop = () => {
    gsap.ticker.remove(draw);
    tl.kill();
    scene.traverse((o) => {
      if (o instanceof Mesh || o instanceof Points) {
        o.geometry.dispose();
        o.material.dispose();
      }
    });
    uniforms.map.value.dispose();
    renderer.dispose();
  };
  const draw = () => {
    if (dataset.opening !== "3d") return stop(); // skipped by the visitor, or finished
    renderer.render(scene, camera);
  };

  gsap.set(clover, { visible: false });
  tl.to(uniforms.burst, { value: 1, duration: 0.7, ease: "power3.out" }, 0)
    .to(uniforms.gather, { value: 1, duration: 0.95, ease: "power1.inOut" }, 0.45)
    .to(uniforms.fade, { value: 0, duration: 0.35 }, 1.4)
    .set(clover, { visible: true }, 1)
    .fromTo(all.rotation, { y: -2.4, x: 0.5 }, { y: 0, x: 0, duration: 1.7, ease: "power2.out" }, 0.55)
    .fromTo(parts, { x: 0.01, y: 0.01, z: 0.01 }, { x: 1, y: 1, z: 1, duration: 0.6, stagger: 0.06, ease: "back.out(1.7)" }, 1.05)
    .fromTo(leaves.map((l) => l.rotation), { x: 1.5 }, { x: 0, duration: 0.75, stagger: 0.06, ease: "back.out(1.4)" }, 1.05)
    .fromTo(code.position, { z: 130 }, { z: 0, duration: 0.4, ease: "power3.in" }, 1.5)
    .fromTo(ink, { opacity: 0 }, { opacity: 1, duration: 0.2 }, 1.5)
    .fromTo(clover.scale, { x: 1, y: 1, z: 1 }, { x: 1.1, y: 1.1, z: 0.7, duration: 0.09, yoyo: true, repeat: 1, ease: "power1.out" }, 1.9)
    .fromTo(".opening-name span", { yPercent: 110 }, { yPercent: 0, duration: 0.45, stagger: 0.025, ease: "power3.out" }, 1.65)
    // Into the camera. The green loses its shading on the way, to match the flat sheet that follows.
    .to(".opening-name", { opacity: 0, duration: 0.2 }, 2.55)
    .to(ink, { opacity: 0, duration: 0.25 }, 2.6)
    .to(all.scale, { x: 0.86, y: 0.86, z: 0.86, duration: 0.2, ease: "power2.out" }, 2.4)
    .to(all.scale, { x: 34, y: 34, z: 3, duration: 0.55, ease: "power3.in" }, 2.6)
    .to(all.rotation, { z: -Math.PI / 2, duration: 0.55, ease: "power2.in" }, 2.6)
    .to(green, { emissiveIntensity: 1, duration: 0.25 }, 2.75)
    .to([sky, sun, glow], { intensity: 0, duration: 0.25 }, 2.75)
    .call(() => {
      dataset.opening = "open"; // home.css opens the clover-shaped window
      gsap.set([".opening-name", ".opening-name span"], { clearProps: "all" });
      setTimeout(() => delete document.documentElement.dataset.opening, 750);
    }, undefined, 3.15);

  renderer.compile(scene, camera);
  renderer.render(scene, camera);
  // Let </> finish drawing before it bursts.
  const drawn = document.querySelector(".opening-code")!.getAnimations({ subtree: true }).map((a) => a.finished);
  Promise.allSettled(drawn).then(() => {
    if (dataset.opening !== "wait") return stop();
    dataset.opening = "3d";
    gsap.ticker.add(draw);
    tl.play();
  });
}
