import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { asset } from "../lib/asset";
import { motionPaused } from "./MotionToggle";

/**
 * Lays a silent loop over the poster it belongs to. It loads and plays only while
 * on screen, and steps aside for the still when motion is paused, reduced or
 * the visitor is saving data.
 *
 * Give it soundSrc, the full video with its sound, to add a sound button. That file
 * loads only when the visitor asks for sound, and then plays from the start.
 */
export function MotionPoster({ src, soundSrc }) {
  const ref = useRef(null);
  const updateRef = useRef(() => {});
  const soundRef = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [sound, setSound] = useState(false);

  const changeSound = (on) => {
    const video = ref.current;
    soundRef.current = on;
    video.muted = !on;
    setSound(on);
    if (on) {
      const full = asset(soundSrc);
      if (video.getAttribute("src") !== full) video.src = full;
      else video.currentTime = 0;
    }
    // Phones only allow sound if play() runs inside the tap itself.
    updateRef.current();
  };

  useEffect(() => {
    const video = ref.current;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;

    const update = () => {
      const motionAllowed = !motionPaused() && !reduced.matches && !navigator.connection?.saveData;
      // Asking for sound is asking to play, whatever the motion settings say.
      if (visible && (soundRef.current || motionAllowed)) {
        if (!video.src) video.src = asset(src);
        // A browser can refuse to play, for example in battery saver. The still stays.
        video.play().catch((error) => {
          if (error.name === "NotAllowedError" && soundRef.current) silence();
        });
      } else video.pause();
    };
    const silence = () => {
      soundRef.current = false;
      video.muted = true;
      setSound(false);
    };
    // The Pause motion button stops a video with sound too.
    const onMotionChange = () => {
      if (motionPaused()) silence();
      update();
    };
    updateRef.current = update;

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    }, { threshold: 0.5 });
    observer.observe(video);
    window.addEventListener("motionchange", onMotionChange);
    reduced.addEventListener("change", update);
    return () => {
      observer.disconnect();
      window.removeEventListener("motionchange", onMotionChange);
      reduced.removeEventListener("change", update);
    };
  }, [src]);

  const SoundIcon = sound ? Volume2 : VolumeX;
  return (
    <>
      <video
        ref={ref}
        muted={!sound}
        loop
        playsInline
        preload="none"
        tabIndex={-1}
        aria-hidden="true"
        onPlaying={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEmptied={() => setPlaying(false)}
        className={`absolute inset-0 h-full w-full object-cover ${playing ? "" : "opacity-0"}`}
      />
      {soundSrc && (
        <button type="button" onClick={() => changeSound(!sound)} className="glass glass-nav absolute bottom-3 left-3 inline-flex min-h-11 items-center gap-2 rounded-full px-4 font-semibold text-white">
          <SoundIcon size={18} aria-hidden="true" /> {sound ? "Mute" : "Play with sound"}
        </button>
      )}
    </>
  );
}
