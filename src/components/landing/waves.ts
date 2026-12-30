import gsap from "gsap";

// The end of the opening: clover-shaped waves grow from the middle of the screen, and the last one is a
// window onto the page. The graphics chip works out every pixel from a formula, so edges stay sharp at
// any size and the browser never has to repaint the page while this runs.

const vertex = "attribute vec2 p; void main() { gl_Position = vec4(p, 0.0, 1.0); }";
const fragment = `
  precision highp float;
  uniform vec2 screen; uniform vec3 waves; uniform vec3 turns;
  // Distance to a heart with its tip at 0 0 (Inigo Quilez, "2D distance functions").
  float heart(vec2 p) {
    p.x = abs(p.x);
    if (p.x + p.y > 1.0) return length(p - vec2(0.25, 0.75)) - 0.35355;
    vec2 a = p - vec2(0.0, 1.0), b = p - 0.5 * max(p.x + p.y, 0.0);
    return sqrt(min(dot(a, a), dot(b, b))) * sign(p.x - p.y);
  }
  // Four hearts make a clover. "size" is in pixels.
  float clover(vec2 p, float size, float turn) {
    if (size < 1.0) return 0.0;
    p = abs(mat2(cos(turn), sin(turn), -sin(turn), cos(turn)) * p) / size;
    p = vec2(p.x - p.y, p.x + p.y) * 0.70711;
    return smoothstep(0.75, -0.75, (heart(p) - 0.03) * size);
  }
  void main() {
    vec2 p = gl_FragCoord.xy - screen * 0.5;
    vec3 c = vec3(0.043);
    c = mix(c, vec3(0.992, 0.643, 0.533), clover(p, waves.x, turns.x));
    c = mix(c, vec3(0.725, 0.992, 0.694), clover(p, waves.y, turns.y));
    float a = 1.0 - clover(p, waves.z, turns.z);
    gl_FragColor = vec4(c * a, a);
  }`;

/** Sharp enough for the screen, without giving a small graphics chip a 4K picture to fill. */
export const pixelRatio = () => Math.min(window.devicePixelRatio, 2, Math.sqrt(2.4e6 / (window.innerWidth * window.innerHeight)));

/** Throws if the browser has no WebGL. */
export function createWaves(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext("webgl", { alpha: true, antialias: false, depth: false });
  if (!gl) throw new Error("No WebGL");
  const program = gl.createProgram();
  for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error("Waves did not compile");
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.bindAttribLocation(program, 0, "p");
  gl.vertexAttribPointer(gl.getAttribLocation(program, "p"), 2, gl.FLOAT, false, 0, 0);
  const at = (name: string) => gl.getUniformLocation(program, name);
  const waves = at("waves"), turns = at("turns");
  let full = 0;
  const resize = (ratio: number) => {
    canvas.width = window.innerWidth * ratio;
    canvas.height = window.innerHeight * ratio;
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(at("screen"), canvas.width, canvas.height);
    // A heart is solid up to 0.7 of its height, so this size covers the corners of the screen.
    full = (Math.hypot(canvas.width, canvas.height) / 2) * 1.6;
  };
  resize(Math.min(pixelRatio(), 1.5));
  const size = [0, 0, 0];
  const draw = () => {
    gl.uniform3f(waves, size[0] * full, size[1] * full, size[2] * full);
    gl.uniform3f(turns, 0.9 - size[0] * 0.9, 0.7 - size[1] * 0.7, 0.5 - size[2] * 0.5);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
  draw();
  return {
    draw,
    resize,
    /** Adds the waves to a timeline. */
    open: (tl: gsap.core.Timeline, start: number) => tl.to(size, { 0: 1, duration: 0.85, ease: "power2.inOut" }, start).to(size, { 1: 1, duration: 0.85, ease: "power2.inOut" }, start + 0.13).to(size, { 2: 1, duration: 0.95, ease: "power2.inOut" }, start + 0.28),
    stop: () => gl.getExtension("WEBGL_lose_context")?.loseContext(),
  };
}

/**
 * Plays a timeline frame by frame. On a slow computer "lighten" is called once, early on. If the computer is busy for a moment the animation waits for it
 * instead of jumping ahead. "draw" returns false once the visitor has skipped the opening.
 */
export function run(tl: gsap.core.Timeline, draw: () => boolean, stop: () => void, lighten?: () => void) {
  let last = performance.now(), time = 0, frames = 0, slow = 0;
  const frame = (now: number) => {
    const gap = Math.max(now - last, 0);
    time += Math.min(gap, 50) / 1000;
    if (gap > 26) slow++;
    if (++frames === 24 && slow > 8) lighten?.();
    last = now;
    tl.time(time);
    if (draw() && time < tl.duration()) return void requestAnimationFrame(frame);
    tl.kill();
    stop();
    delete document.documentElement.dataset.opening;
  };
  requestAnimationFrame(frame);
}

/** Where the clover in the page header is: its middle, and the width of one unit of the logo drawing. */
export function headerLogo() {
  const box = document.querySelector("header svg")?.getBoundingClientRect();
  if (!box?.width) return { x: window.innerWidth / 2, y: window.innerHeight / 2, unit: 0.01 };
  const unit = box.width / 168; // the drawing is 168 wide and its middle is at 84 82
  return { x: box.left + 84 * unit, y: box.top + 82 * unit, unit };
}
