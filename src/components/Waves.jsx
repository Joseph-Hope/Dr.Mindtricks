import { useEffect, useRef } from "react";
import { motionPaused } from "./MotionToggle";

/** Moving waves behind the hero. Without them the hero keeps its plain background, which is
    what people see who prefer reduced motion, save data, or have no WebGL. */
export function Waves({ className = "" }) {
  const box = useRef(null);

  useEffect(() => {
    const el = box.current;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let waves = null;
    let loading = false;
    let gone = false;

    const stop = () => {
      waves?.destroy();
      waves = null;
      el.classList.remove("is-on");
    };

    const update = async () => {
      if (reduced.matches) return stop();
      if (waves) return waves.run(!motionPaused());
      if (loading || motionPaused() || navigator.connection?.saveData) return;
      loading = true;
      try {
        const { startWaves } = await import("../lib/waves");
        if (gone || reduced.matches) return;
        waves = startWaves(el);
        waves.run(!motionPaused());
        el.classList.add("is-on");
      } catch {
        el.replaceChildren();
      } finally {
        loading = false;
      }
    };

    // Wait for a quiet moment, so the headline and portrait come first.
    const idle = window.requestIdleCallback ? requestIdleCallback(update, { timeout: 2500 }) : setTimeout(update, 1200);
    window.addEventListener("motionchange", update);
    reduced.addEventListener("change", update);
    return () => {
      gone = true;
      (window.cancelIdleCallback ?? clearTimeout)(idle);
      window.removeEventListener("motionchange", update);
      reduced.removeEventListener("change", update);
      stop();
    };
  }, []);

  return <div ref={box} className={`waves ${className}`} aria-hidden="true" />;
}
