import {
  BoxGeometry,
  CanvasTexture,
  CylinderGeometry,
  DirectionalLight,
  EdgesGeometry,
  GridHelper,
  Group,
  HemisphereLight,
  LineBasicMaterial,
  LineSegments,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  OrthographicCamera,
  PCFShadowMap,
  PlaneGeometry,
  Scene,
  ShadowMaterial,
  SRGBColorSpace,
  TorusGeometry,
  Vector2,
  Vector3,
  WebGLRenderer,
} from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";

/*
  A developer's desk built from interlocking bricks, for the About section.

  Drawn like the hero: orthographic, on a faint grid, edges traced in thin
  lines. The first time the scene scrolls into view the desk builds itself
  piece by piece, then the monitor switches on and types a few lines of code.
  Afterwards it only sways a little. Clicking it takes the desk apart and
  builds it again.
*/

// One stud = 1 unit. A plate is 1/3 of a brick, as with the real thing.
const PLATE = 0.4;
const GAP = 0.04;
const STUD_R = 0.3;
const STUD_H = 0.17;

const COLORS = {
  light: "#d6d6db",
  mid: "#6e6e79",
  dark: "#3a3a44",
  darker: "#26262d",
  accent: "#f97316",
  coffee: "#22150e",
};

/*
  x / z = the piece's corner on the stud grid, w / d = size in studs,
  y = bottom in plates, h = height in plates (3 = one brick).
  Pieces with the same step land together.
*/
const LEGS = [[-5, -3], [4, -3], [-5, 2], [4, 2]];
const PIECES = [
  ...[0, 1, 2].flatMap((level) =>
    LEGS.map(([x, z]) => ({ kind: "brick", w: 1, d: 1, h: 3, x, z, y: level * 3, color: "dark", step: level }))
  ),
  { kind: "brick", w: 10, d: 6, h: 1, x: -5, z: -3, y: 9, color: "light", step: 3 },

  // Monitor: foot, neck, then the screen itself
  { kind: "brick", w: 2, d: 2, h: 1, x: -1, z: -3, y: 10, color: "darker", step: 4 },
  { kind: "brick", w: 2, d: 1, h: 6, x: -1, z: -3, y: 11, color: "darker", step: 5, studs: false },
  { kind: "monitor", w: 6, d: 1, h: 12, x: -3, z: -2, y: 13, color: "darker", step: 6 },

  // Keyboard (its studs read as keys) and mouse
  { kind: "brick", w: 5, d: 2, h: 1, x: -3, z: 0, y: 10, color: "dark", step: 7 },
  { kind: "brick", w: 1, d: 1, h: 1, x: 3, z: 0, y: 10, color: "dark", step: 8, studs: false },

  // A couple of books, and the one orange piece: the mug
  { kind: "brick", w: 2, d: 3, h: 1, x: -5, z: -3, y: 10, color: "mid", step: 9, studs: false },
  { kind: "brick", w: 2, d: 3, h: 1, x: -5, z: -3, y: 11, color: "dark", step: 10, studs: false },
  { kind: "mug", w: 2, d: 2, h: 3, x: 3, z: -2, y: 10, color: "accent", step: 11 },
];

// What the monitor types once the desk is built: [text, colour] tokens per line
const CODE = [
  [["const ", "kw"], ["dev", "id"], [" = {", "pn"]],
  [["  name: ", "pn"], ['"Alif"', "st"], [",", "pn"]],
  [["  stack: [", "pn"], ['"Angular"', "st"], [",", "pn"]],
  [["          ", "pn"], ['"Go"', "st"], [", ", "pn"], ['"K8s"', "st"], ["],", "pn"]],
  [["  open: ", "pn"], ["true", "kw"], [",", "pn"]],
  [["};", "pn"]],
];
const CODE_COLORS = { kw: "#f97316", id: "#ececf0", st: "#b8b8c2", pn: "#6e6e79" };
const CODE_LENGTH = CODE.reduce((sum, line) => sum + line.reduce((n, [text]) => n + text.length, 0), 0);
const CHARS_PER_SECOND = 55;

const CENTER = new Vector3(0, 0, 0); // the desk spans x -5..5, z -3..3
const BASE_YAW = 0.42; // turn the screen a little toward the camera
const DROP = 3.5; // how far above its spot a piece starts
const STAGGER = 0.16; // seconds between steps
const DURATION = 0.6; // seconds for one piece to land
const EDGE_OPACITY = 0.28;

const easeOutQuart = (t) => 1 - (1 - t) ** 4;
const easeInCubic = (t) => t * t * t;
const clamp01 = (t) => Math.min(Math.max(t, 0), 1);

function brickGeometry(w, d, h, studs) {
  const bodyH = h * PLATE - GAP / 2;
  const body = new BoxGeometry(w - GAP, bodyH, d - GAP);
  body.translate(w / 2, bodyH / 2, d / 2);

  const parts = [body];
  if (studs) {
    for (let i = 0; i < w; i += 1) {
      for (let j = 0; j < d; j += 1) {
        const stud = new CylinderGeometry(STUD_R, STUD_R, STUD_H, 20);
        stud.translate(i + 0.5, bodyH + STUD_H / 2, j + 0.5);
        parts.push(stud);
      }
    }
  }

  const solid = parts.length > 1 ? mergeGeometries(parts) : body;
  if (solid !== body) parts.forEach((part) => part.dispose());
  return { solid, edges: new EdgesGeometry(solid, 25), bodyH };
}

function mugGeometry(h) {
  const bodyH = h * PLATE - GAP / 2;
  const radius = 0.8;

  const body = new CylinderGeometry(radius, radius, bodyH, 32);
  body.translate(1, bodyH / 2, 1);
  // Half a torus, turned upright on the +x side, makes the handle
  const handle = new TorusGeometry(0.34, 0.1, 10, 24, Math.PI);
  handle.rotateZ(-Math.PI / 2);
  handle.translate(1 + radius, bodyH / 2, 1);

  const solid = mergeGeometries([body, handle]);
  body.dispose();
  handle.dispose();

  const coffee = new CylinderGeometry(radius - 0.12, radius - 0.12, 0.02, 32);
  coffee.translate(1, bodyH + 0.01, 1);

  return { solid, edges: new EdgesGeometry(solid, 25), coffee, bodyH };
}

// The monitor's screen: a canvas the code is typed into
function createScreen() {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 384;
  const ctx = canvas.getContext("2d");
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.anisotropy = 4;

  let lastKey = "";

  const draw = (chars, cursorOn) => {
    const key = `${chars}:${cursorOn}`;
    if (key === lastKey) return;
    lastKey = key;

    ctx.fillStyle = "#0c0c11";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.font = "500 27px ui-monospace, 'Cascadia Code', Consolas, monospace";
    ctx.textBaseline = "top";

    const left = 40;
    const top = 44;
    const lineH = 48;
    let remaining = chars;
    let cursorX = left;
    let cursorY = top;

    for (let row = 0; row < CODE.length && remaining > 0; row += 1) {
      let x = left;
      const y = top + row * lineH;
      for (const [text, kind] of CODE[row]) {
        if (remaining <= 0) break;
        const part = text.slice(0, remaining);
        remaining -= part.length;
        ctx.fillStyle = CODE_COLORS[kind];
        ctx.fillText(part, x, y);
        x += ctx.measureText(part).width;
      }
      cursorX = x;
      cursorY = y;
    }

    if (cursorOn) {
      ctx.fillStyle = CODE_COLORS.kw;
      ctx.fillRect(cursorX + 3, cursorY + 2, 14, 28);
    }
    texture.needsUpdate = true;
  };

  return { texture, draw };
}

export function createBrickStack(container, { reducedMotion = false } = {}) {
  const renderer = new WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setClearColor(0x000000, 0);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFShadowMap;
  container.appendChild(renderer.domElement);

  const scene = new Scene();
  const VIEW = 15.5; // world units visible vertically
  const camera = new OrthographicCamera(-1, 1, 1, -1, 0.1, 100);
  camera.position.set(12, 11, 12);
  const lookAt = new Vector3(0, 5, 0);
  camera.lookAt(lookAt);

  scene.add(new HemisphereLight(0xffffff, 0x1c1c24, 1.5));
  const sun = new DirectionalLight(0xffffff, 2.1);
  sun.position.set(5, 14, 8);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  sun.shadow.radius = 4;
  Object.assign(sun.shadow.camera, { left: -9, right: 9, top: 9, bottom: -9, near: 1, far: 45 });
  scene.add(sun);

  const model = new Group();
  model.position.copy(CENTER);
  scene.add(model);

  const grid = new GridHelper(18, 18, 0xe6e6ea, 0xe6e6ea);
  grid.material.transparent = true;
  grid.material.opacity = 0.08;
  grid.material.depthWrite = false;
  model.add(grid);

  const floorGeometry = new PlaneGeometry(36, 36);
  const floorMaterial = new ShadowMaterial({ opacity: 0.4 });
  const floor = new Mesh(floorGeometry, floorMaterial);
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = 0.001;
  floor.receiveShadow = true;
  model.add(floor);

  const geometries = new Map();
  const disposables = [floorGeometry, floorMaterial];

  const solidMaterial = (color) => {
    const material = new MeshStandardMaterial({
      color: COLORS[color] ?? color,
      roughness: 0.55,
      metalness: 0,
      transparent: true,
      opacity: 0,
    });
    disposables.push(material);
    return material;
  };
  const edgeMaterial = () => {
    const material = new LineBasicMaterial({ color: 0x07070b, transparent: true, opacity: 0 });
    disposables.push(material);
    return material;
  };

  const screen = createScreen();
  const screenMaterial = new MeshBasicMaterial({ map: screen.texture, transparent: true, opacity: 0, toneMapped: false });
  disposables.push(screen.texture, screenMaterial);

  const pieces = PIECES.map((spec) => {
    const group = new Group();
    const materials = [];
    const lines = [];
    const meshes = [];

    const addSolid = (geometry, edges, color) => {
      const material = solidMaterial(color);
      const mesh = new Mesh(geometry, material);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      group.add(mesh);
      materials.push(material);
      meshes.push(mesh);
      if (edges) {
        const line = edgeMaterial();
        group.add(new LineSegments(edges, line));
        lines.push(line);
      }
    };

    if (spec.kind === "mug") {
      if (!geometries.has("mug")) geometries.set("mug", mugGeometry(spec.h));
      const { solid, edges, coffee } = geometries.get("mug");
      addSolid(solid, edges, spec.color);
      addSolid(coffee, null, "coffee");
    } else {
      const studs = spec.studs !== false;
      const key = `${spec.w}x${spec.d}x${spec.h}x${studs}`;
      if (!geometries.has(key)) geometries.set(key, brickGeometry(spec.w, spec.d, spec.h, studs));
      const { solid, edges, bodyH } = geometries.get(key);
      addSolid(solid, edges, spec.color);

      if (spec.kind === "monitor") {
        const screenGeometry = new PlaneGeometry(spec.w - 0.6, bodyH - 0.6);
        disposables.push(screenGeometry);
        const screenMesh = new Mesh(screenGeometry, screenMaterial);
        screenMesh.position.set(spec.w / 2, bodyH / 2, spec.d - GAP / 2 + 0.005);
        group.add(screenMesh);
      }
    }

    const restY = spec.y * PLATE;
    group.position.set(spec.x, restY + DROP, spec.z);
    group.visible = false;
    model.add(group);

    return { group, materials, lines, meshes, restY, step: spec.step };
  });

  // Place one piece: 'drop' 0 = resting, 1 = fully lifted; 'alpha' 0..1
  const place = (piece, drop, alpha) => {
    piece.group.position.y = piece.restY + drop * DROP;
    piece.materials.forEach((m) => {
      m.opacity = alpha;
    });
    piece.lines.forEach((m) => {
      m.opacity = alpha * EDGE_OPACITY;
    });
    piece.group.visible = alpha > 0.001;
    // A piece that is still fading in should not cast a solid shadow
    piece.meshes.forEach((mesh) => {
      mesh.castShadow = alpha > 0.6;
    });
  };

  const lastStep = Math.max(...PIECES.map((p) => p.step));
  const buildTime = lastStep * STAGGER + DURATION;
  const clearTime = lastStep * STAGGER * 0.4 + DURATION * 0.6;

  // empty -> building -> typing -> built -> clearing -> building ...
  let phase = "empty";
  let phaseStart = 0;

  const update = (now) => {
    const elapsed = (now - phaseStart) / 1000;

    if (phase === "building") {
      pieces.forEach((piece) => {
        const t = clamp01((elapsed - piece.step * STAGGER) / DURATION);
        place(piece, 1 - easeOutQuart(t), Math.min(t / 0.35, 1));
      });
      if (elapsed >= buildTime) {
        phase = "typing";
        phaseStart = now;
      }
    } else if (phase === "typing") {
      screenMaterial.opacity = clamp01(elapsed / 0.35);
      const chars = Math.floor(Math.max(elapsed - 0.45, 0) * CHARS_PER_SECOND);
      screen.draw(Math.min(chars, CODE_LENGTH), true);
      if (chars >= CODE_LENGTH) phase = "built";
    } else if (phase === "built") {
      screen.draw(CODE_LENGTH, Math.floor(now / 530) % 2 === 0);
    } else if (phase === "clearing") {
      screenMaterial.opacity = 1 - clamp01(elapsed / 0.2);
      // Top pieces leave first
      pieces.forEach((piece) => {
        const t = clamp01((elapsed - (lastStep - piece.step) * STAGGER * 0.4) / (DURATION * 0.6));
        place(piece, easeInCubic(t), 1 - t);
      });
      if (elapsed >= clearTime) {
        screen.draw(0, false);
        phase = "building";
        phaseStart = now + 150;
      }
    }
  };

  const showBuilt = () => {
    pieces.forEach((piece) => place(piece, 0, 1));
    screenMaterial.opacity = 1;
    screen.draw(CODE_LENGTH, true);
    phase = "built";
  };

  // Gentle sway, nudged toward the pointer while it is over the scene
  const ORIGIN = new Vector2();
  const pointer = new Vector2();
  const tilt = new Vector2();
  let pointerInside = false;

  const onPointerMove = (event) => {
    const rect = container.getBoundingClientRect();
    pointer.set(
      ((event.clientX - rect.left) / rect.width) * 2 - 1,
      ((event.clientY - rect.top) / rect.height) * 2 - 1
    );
    pointerInside = true;
  };
  const onPointerLeave = () => {
    pointerInside = false;
  };
  const onClick = () => {
    if (reducedMotion || (phase !== "built" && phase !== "typing")) return;
    phase = "clearing";
    phaseStart = performance.now();
    start();
  };

  container.addEventListener("click", onClick);
  if (!reducedMotion) {
    container.addEventListener("pointermove", onPointerMove);
    container.addEventListener("pointerleave", onPointerLeave);
  }

  let frame = 0;
  let running = false;
  let visible = false;
  let last = performance.now();
  let clock = 0;

  const resize = () => {
    const { clientWidth: w, clientHeight: h } = container;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    const aspect = w / h;
    // Keep the whole desk in frame on narrow boxes too
    const view = aspect < 1.1 ? (VIEW * 1.1) / aspect : VIEW;
    camera.left = (-view * aspect) / 2;
    camera.right = (view * aspect) / 2;
    camera.top = view / 2;
    camera.bottom = -view / 2;
    camera.updateProjectionMatrix();
    if (!running) renderer.render(scene, camera);
  };

  model.rotation.y = BASE_YAW;

  const render = (now) => {
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    clock += dt;

    update(now);

    tilt.lerp(pointerInside ? pointer : ORIGIN, Math.min(dt * 3, 1));
    model.rotation.y = BASE_YAW + Math.sin(clock * 0.3) * 0.16 + tilt.x * 0.25;
    model.rotation.x = tilt.y * 0.05;

    renderer.render(scene, camera);
    if (running) frame = requestAnimationFrame(render);
  };

  function start() {
    if (running || reducedMotion || !visible || document.hidden) return;
    running = true;
    last = performance.now();
    frame = requestAnimationFrame(render);
  }
  const stop = () => {
    running = false;
    cancelAnimationFrame(frame);
  };

  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(container);

  if (reducedMotion) {
    showBuilt();
    resize();
    renderer.render(scene, camera);
  }

  // Build the first time a good part of the scene is on screen
  const visibility = new IntersectionObserver(
    ([entry]) => {
      visible = entry.isIntersecting;
      if (!visible) {
        stop();
        return;
      }
      if (phase === "empty" && entry.intersectionRatio >= 0.35) {
        phase = "building";
        phaseStart = performance.now() + 200;
      }
      start();
    },
    { threshold: [0, 0.35] }
  );
  visibility.observe(container);

  const onVisibilityChange = () => {
    if (document.hidden) stop();
    else start();
  };
  document.addEventListener("visibilitychange", onVisibilityChange);

  return () => {
    stop();
    visibility.disconnect();
    resizeObserver.disconnect();
    document.removeEventListener("visibilitychange", onVisibilityChange);
    container.removeEventListener("click", onClick);
    container.removeEventListener("pointermove", onPointerMove);
    container.removeEventListener("pointerleave", onPointerLeave);
    geometries.forEach(({ solid, edges, coffee }) => {
      solid.dispose();
      edges.dispose();
      coffee?.dispose();
    });
    disposables.forEach((item) => item.dispose());
    grid.geometry.dispose();
    grid.material.dispose();
    renderer.dispose();
    renderer.domElement.remove();
  };
}
