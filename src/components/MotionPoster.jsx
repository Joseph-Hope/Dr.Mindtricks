import { useEffect, useRef, useState } from "react";
import { asset } from "../lib/asset";
import { motionPaused } from "./MotionToggle";

/**
 * Lays a silent loop over the poster it belongs to. It loads and plays only while
 * on screen, and steps aside for the still when motion is paused, reduced or
 * the visitor is saving data.
 */
export function MotionPoster({ src }) {
  const ref = useRef(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = ref.current;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;

    const update = () => {
      if (visible && !motionPaused() && !reduced.matches && !navigator.connection?.saveData) {
        if (!video.src) video.src = asset(src);
        // A browser can refuse to play, for example in battery saver. The still stays.
        video.play().catch(() => {});
      } else video.pause();
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    }, { threshold: 0.5 });
    observer.observe(video);
    window.addEventListener("motionchange", update);
    reduced.addEventListener("change", update);
    return () => {
      observer.disconnect();
      window.removeEventListener("motionchange", update);
      reduced.removeEventListener("change", update);
    };
  }, [src]);

  return (
    <video
      ref={ref}
      muted
      loop
      playsInline
      preload="none"
      tabIndex={-1}
      aria-hidden="true"
      onPlaying={() => setPlaying(true)}
      onPause={() => setPlaying(false)}
      className={`absolute inset-0 h-full w-full object-cover ${playing ? "" : "opacity-0"}`}
    />
  );
}
