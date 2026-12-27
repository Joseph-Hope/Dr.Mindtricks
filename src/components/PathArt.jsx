import { useEffect, useRef, useState } from "react";

/** MindGuide's own mark: many routes from one point, one of them chosen. */
const routes = [
  "M20 300C180 300 200 60 380 50S600 20 780 30",
  "M20 300C180 300 220 130 400 130S620 90 780 110",
  "M20 300C200 300 240 380 420 390S640 340 780 350",
  "M20 300C180 300 220 480 400 500S620 440 780 450",
  "M20 300C180 300 200 560 380 570S620 560 780 555",
];

export function PathArt({ className = "" }) {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);

  // The routes draw themselves the first time they scroll into view.
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setSeen(true);
      observer.disconnect();
    });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <svg ref={ref} viewBox="0 0 800 600" className={`${seen ? "is-in" : ""} ${className}`} fill="none" aria-hidden="true">
      {routes.map((d, i) => (
        <g key={d}>
          <path d={d} pathLength="1" className="draw-in" stroke="var(--color-white)" strokeOpacity="0.45" strokeWidth="2" />
          <path d={d} pathLength="1" className="live pulse" style={{ animationDelay: `${i * -1.7}s` }} stroke="var(--color-white)" strokeWidth="3" strokeLinecap="round" />
          <circle cx="780" cy={d.split(" ").at(-1)} r="6" stroke="var(--color-white)" strokeWidth="2" />
        </g>
      ))}
      <path d="M20 300C200 300 250 235 420 240S640 215 780 225" pathLength="1" className="draw-in" stroke="var(--color-orange)" strokeWidth="5" />
      <path d="M20 300C200 300 250 235 420 240S640 215 780 225" pathLength="1" className="live pulse" stroke="var(--color-white)" strokeWidth="5" strokeLinecap="round" />
      {[[224, 268], [420, 240], [611, 231]].map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r="8" fill="var(--color-orange)" />
      ))}
      <circle cx="20" cy="300" r="12" fill="var(--color-white)" />
      <circle cx="780" cy="225" r="14" fill="var(--color-orange)" />
    </svg>
  );
}
