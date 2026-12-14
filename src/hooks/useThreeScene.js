import { useEffect, useRef } from "react";

function supportsWebGL() {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(canvas.getContext("webgl2") || canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

/**
 * Mounts a three.js scene into the returned ref.
 * `load` dynamically imports the scene module and resolves to its create
 * function, so three.js never sits in the main bundle or delays the first
 * paint. Without WebGL nothing is mounted and the element stays empty.
 * Once the scene is in, the element gets data-ready="true" for CSS to fade in.
 */
export function useThreeScene(load) {
  const ref = useRef(null);
  const loadRef = useRef(load);

  useEffect(() => {
    const container = ref.current;
    if (!container || !supportsWebGL()) return undefined;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let cleanup = null;
    let cancelled = false;

    const boot = () =>
      loadRef.current().then((create) => {
        if (cancelled) return;
        cleanup = create(container, { reducedMotion });
        container.dataset.ready = "true";
      });

    // Wait for the browser to be idle so the text paints first
    const idle = window.requestIdleCallback
      ? window.requestIdleCallback(boot, { timeout: 1200 })
      : window.setTimeout(boot, 300);

    return () => {
      cancelled = true;
      if (window.cancelIdleCallback) window.cancelIdleCallback(idle);
      else window.clearTimeout(idle);
      cleanup?.();
    };
  }, []);

  return ref;
}
