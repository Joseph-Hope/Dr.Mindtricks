import { useEffect, useState } from "react";
import { Pause, Play } from "lucide-react";

// index.html applies the saved choice before the page is drawn.
export const motionPaused = () => document.documentElement.classList.contains("still");

/** Lets a visitor stop everything that loops. */
export function MotionToggle() {
  const [paused, setPaused] = useState(false);
  useEffect(() => setPaused(motionPaused()), []);

  const toggle = () => {
    const next = !paused;
    document.documentElement.classList.toggle("still", next);
    setPaused(next);
    window.dispatchEvent(new Event("motionchange"));
    try {
      localStorage.setItem("motion", next ? "paused" : "playing");
    } catch {
      // Private browsing can block storage; the choice then lasts for this visit.
    }
  };

  const label = paused ? "Play motion" : "Pause motion";
  return (
    <button type="button" onClick={toggle} aria-label={label} title={label} className="motion-toggle glass glass-nav fixed bottom-4 right-4 z-40 grid h-11 w-11 place-items-center rounded-full">
      {paused ? <Play size={18} /> : <Pause size={18} />}
    </button>
  );
}
