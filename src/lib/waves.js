// Loaded on its own, after the page, because three.js is large.
// Vanta 0.5.24 is written for this older three.js, so upgrade the two together.
import {
  AmbientLight, BufferGeometry, DoubleSide, DynamicDrawUsage, Mesh, MeshPhongMaterial,
  PerspectiveCamera, PointLight, Scene, Vector3, WebGLRenderer,
} from "three";
import vantaWaves from "vanta/dist/vanta.waves.min";

const THREE = {
  AmbientLight, BufferGeometry, DoubleSide, DynamicDrawUsage, Mesh, MeshPhongMaterial,
  PerspectiveCamera, PointLight, Scene, Vector3, WebGLRenderer,
};

const WAVES = vantaWaves.default ?? vantaWaves;

// Dark enough that white text on the brightest crest still passes 4.5 to 1.
const colour = () => (document.documentElement.classList.contains("dark") ? 0x180d30 : 0x741305);

/** Starts the waves inside el and returns the controls for them. */
export function startWaves(el) {
  const effect = WAVES({
    el, THREE, color: colour(), shininess: 20, waveHeight: 14, waveSpeed: 0.6, zoom: 0.9,
    mouseControls: false, touchControls: false, scale: 1.5, scaleMobile: 2,
  });
  let running = true;

  // Resizing wipes the canvas, so a paused wave has to be drawn again.
  const redraw = () => {
    if (!running) effect.renderer.render(effect.scene, effect.camera);
  };
  window.addEventListener("resize", redraw);

  const theme = new MutationObserver(() => {
    effect.setOptions({ color: colour() });
    effect.plane.material.color.set(colour());
    redraw();
  });
  theme.observe(document.documentElement, { attributeFilter: ["class"] });

  return {
    run(on) {
      if (on === running) return;
      running = on;
      if (on) {
        effect.prevNow = performance.now();
        effect.animationLoop();
      } else cancelAnimationFrame(effect.req);
    },
    destroy() {
      theme.disconnect();
      window.removeEventListener("resize", redraw);
      effect.destroy();
    },
  };
}
