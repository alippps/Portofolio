import {
  Color,
  Mesh,
  PerspectiveCamera,
  Plane,
  PlaneGeometry,
  Raycaster,
  Scene,
  ShaderMaterial,
  Vector2,
  Vector3,
  WebGLRenderer,
} from "three";

/*
  Topographic contour field for the hero background.

  A dense plane is displaced by slow simplex-noise terrain in the vertex
  shader; the fragment shader draws iso-height lines with screen-space
  derivatives, so every line stays about one pixel wide at any distance.
  Lines are plain and monochrome. The only colour is the accent, and only
  around the pointer.
*/

const NOISE = /* glsl */ `
  // 2D simplex noise - Ian McEwan, Ashima Arts (MIT)
  vec3 permute(vec3 x) { return mod(((x * 34.0) + 1.0) * x, 289.0); }

  float snoise(vec2 v) {
    const vec4 C = vec4(0.211324865405187, 0.366025403784439,
                        -0.577350269189626, 0.024390243902439);
    vec2 i  = floor(v + dot(v, C.yy));
    vec2 x0 = v - i + dot(i, C.xx);
    vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
    vec4 x12 = x0.xyxy + C.xxzz;
    x12.xy -= i1;
    i = mod(i, 289.0);
    vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
    vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy), dot(x12.zw, x12.zw)), 0.0);
    m = m * m;
    m = m * m;
    vec3 x = 2.0 * fract(p * C.www) - 1.0;
    vec3 h = abs(x) - 0.5;
    vec3 ox = floor(x + 0.5);
    vec3 a0 = x - ox;
    m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
    vec3 g;
    g.x  = a0.x  * x0.x   + h.x  * x0.y;
    g.yz = a0.yz * x12.xz + h.yz * x12.yw;
    return 130.0 * dot(m, g);
  }
`;

const VERTEX = /* glsl */ `
  uniform float uTime;
  uniform vec2  uMouse;    // pointer position on the ground (world x, z)
  uniform float uMouseOn;  // 0..1, eased

  varying float vHeight;
  varying vec2  vGround;
  varying float vFade;

  ${NOISE}

  float terrain(vec2 p) {
    vec2 q = p * 0.075 + vec2(uTime * 0.018, -uTime * 0.011);
    float h = snoise(q) * 0.62
            + snoise(q * 2.07 + 11.3) * 0.27
            + snoise(q * 4.13 - 5.7) * 0.11;
    return h * 2.6;
  }

  void main() {
    vec3 p = position;
    float d = distance(p.xz, uMouse);
    float lift = exp(-d * d * 0.07) * 1.3 * uMouseOn;
    float h = terrain(p.xz) + lift;
    p.y += h;

    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;

    vHeight = h;
    vGround = p.xz;
    vFade = 1.0 - smoothstep(14.0, 40.0, -mv.z);
  }
`;

const FRAGMENT = /* glsl */ `
  uniform vec3  uLine;
  uniform vec3  uAccent;
  uniform vec2  uMouse;
  uniform float uMouseOn;
  uniform float uSpacing;  // contours per world unit of height

  varying float vHeight;
  varying vec2  vGround;
  varying float vFade;

  // Anti-aliased line on every integer of k, about 'w' pixels wide
  float isoLine(float k, float w) {
    float f = abs(fract(k - 0.5) - 0.5);
    float px = fwidth(k);
    return 1.0 - smoothstep(px * (w - 0.5), px * (w + 0.5), f);
  }

  void main() {
    float k = vHeight * uSpacing;
    // Where contours crowd together on screen (steep slopes, far away), drop
    // the minor lines before they alias into dashes; index lines carry on.
    float crowd = fwidth(k);
    float minor = isoLine(k, 0.6) * (1.0 - smoothstep(0.12, 0.35, crowd));
    // Every fifth contour is an index line, as on a survey map
    float major = isoLine(k / 5.0, 0.9) * (1.0 - smoothstep(0.12, 0.35, crowd / 5.0));

    float alpha = max(minor * 0.16, major * 0.34);

    float d = distance(vGround, uMouse);
    float near = exp(-d * d * 0.05) * uMouseOn;
    vec3 color = mix(uLine, uAccent, near);
    alpha += (minor + major) * near * 0.35;

    alpha *= vFade;
    if (alpha < 0.004) discard;
    gl_FragColor = vec4(color, alpha);
  }
`;

export function createContourField(container, { reducedMotion = false } = {}) {
  const small = window.matchMedia("(max-width: 768px)").matches;
  const WIDTH = 64;
  const DEPTH = 46;
  const SEG_X = small ? 180 : 320;
  const SEG_Z = small ? 130 : 230;

  const renderer = new WebGLRenderer({ antialias: false, alpha: true, powerPreference: "low-power" });
  // Hairlines need real pixels; cap at 2 to keep phones cool
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setClearColor(0x000000, 0);
  container.appendChild(renderer.domElement);

  const scene = new Scene();
  const camera = new PerspectiveCamera(42, 1, 0.1, 120);
  const baseCam = new Vector3(0, 8.5, 11);
  const lookAt = new Vector3(0, 0, -7);
  camera.position.copy(baseCam);
  camera.lookAt(lookAt);

  const geometry = new PlaneGeometry(WIDTH, DEPTH, SEG_X, SEG_Z);
  geometry.rotateX(-Math.PI / 2);
  geometry.translate(0, 0, -DEPTH / 2 + 8);

  const uniforms = {
    uTime: { value: 0 },
    uMouse: { value: new Vector2(999, 999) },
    uMouseOn: { value: 0 },
    uLine: { value: new Color("#e6e6ea") },
    uAccent: { value: new Color("#f97316") },
    uSpacing: { value: 2.4 },
  };

  const material = new ShaderMaterial({
    vertexShader: VERTEX,
    fragmentShader: FRAGMENT,
    uniforms,
    transparent: true,
    depthWrite: false,
  });

  const mesh = new Mesh(geometry, material);
  scene.add(mesh);

  // Pointer -> ground position, plus a slight camera drift
  const raycaster = new Raycaster();
  const ndc = new Vector2();
  // Aim at the height of the bump the pointer raises (LIFT in the shader),
  // not at y = 0, or the highlight lands up and away from the cursor.
  const ground = new Plane(new Vector3(0, 1, 0), -1.3);
  const hit = new Vector3();
  const mouseTarget = new Vector2(999, 999);
  const parallax = new Vector2();
  let pointerInside = false;

  const onPointerMove = (event) => {
    const rect = container.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    pointerInside = x >= 0 && x <= 1 && y >= 0 && y <= 1;
    if (!pointerInside) return;

    ndc.set(x * 2 - 1, -(y * 2 - 1));
    parallax.set(ndc.x, ndc.y);
    raycaster.setFromCamera(ndc, camera);
    if (raycaster.ray.intersectPlane(ground, hit)) mouseTarget.set(hit.x, hit.z);
  };
  const onPointerLeave = () => {
    pointerInside = false;
  };

  if (!reducedMotion) {
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("pointerleave", onPointerLeave);
  }

  const resize = () => {
    const { clientWidth: w, clientHeight: h } = container;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.fov = w / h < 1 ? 62 : 42;
    camera.updateProjectionMatrix();
  };
  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(container);
  resize();

  let frame = 0;
  let running = false;
  let last = performance.now();

  const render = (now) => {
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    uniforms.uTime.value += dt;

    const on = pointerInside ? 1 : 0;
    uniforms.uMouseOn.value += (on - uniforms.uMouseOn.value) * Math.min(dt * 2.5, 1);
    uniforms.uMouse.value.lerp(mouseTarget, Math.min(dt * 5, 1));

    camera.position.x += (baseCam.x + parallax.x * 1.2 - camera.position.x) * Math.min(dt * 1.5, 1);
    camera.position.y += (baseCam.y + parallax.y * 0.6 - camera.position.y) * Math.min(dt * 1.5, 1);
    camera.lookAt(lookAt);

    renderer.render(scene, camera);
    if (running) frame = requestAnimationFrame(render);
  };

  const start = () => {
    if (running || reducedMotion) return;
    running = true;
    last = performance.now();
    frame = requestAnimationFrame(render);
  };
  const stop = () => {
    running = false;
    cancelAnimationFrame(frame);
  };

  if (reducedMotion) {
    uniforms.uTime.value = 40;
    renderer.render(scene, camera);
  }

  // Only animate while the hero is on screen and the tab is visible
  const visibility = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting && !document.hidden) start();
    else stop();
  });
  visibility.observe(container);

  const onVisibilityChange = () => {
    if (document.hidden) stop();
    else if (container.getBoundingClientRect().bottom > 0) start();
  };
  document.addEventListener("visibilitychange", onVisibilityChange);

  return () => {
    stop();
    visibility.disconnect();
    resizeObserver.disconnect();
    document.removeEventListener("visibilitychange", onVisibilityChange);
    window.removeEventListener("pointermove", onPointerMove);
    document.removeEventListener("pointerleave", onPointerLeave);
    geometry.dispose();
    material.dispose();
    renderer.dispose();
    renderer.domElement.remove();
  };
}
