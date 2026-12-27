import { asset } from "../lib/asset";

// Positions of the two lenses in the 560 x 720 portrait.
const lenses = [
  { cx: 273, cy: 259, r: 64 },
  { cx: 459, cy: 265, r: 61 },
];

const line = { stroke: "var(--color-white)", strokeWidth: 2.2, fill: "none", pathLength: 1, className: "draw" };
const accent = { ...line, stroke: "var(--color-orange)", strokeWidth: 3 };

// What the glasses reflect, drawn around 0,0.
const scenes = {
  think: (
    <>
      <path {...line} d="M-40-10-12-36 18-14 42-30M-40-10-18 18 18-14 36 22M-18 18 8 42 36 22" />
      <path {...accent} d="M-40-10-18 18 18-14 42-30" />
      {[[-40, -10], [-12, -36], [18, -14], [42, -30], [-18, 18], [36, 22], [8, 42]].map(([x, y]) => (
        <circle key={`${x}${y}`} cx={x} cy={y} r="4.5" fill="var(--color-white)" />
      ))}
    </>
  ),
  create: (
    <>
      <path {...line} d="M-38-28H38V30H-38ZM-38-13H38M-8-13V30" />
      <path {...accent} d="M-1 22C10 22 10-4 31-4" />
      <path d="M-31-20.5h.1M-24-20.5h.1M-17-20.5h.1" stroke="var(--color-white)" strokeWidth="4" strokeLinecap="round" />
      <path {...line} d="M-30-2H-16M-30 8H-16M-30 18H-16" />
    </>
  ),
  grow: (
    <>
      <path {...line} d="M-42 38V20H-26V38M-20 38V8H-4V38M2 38V-6H18V38M24 38V-22H40V38" />
      <path {...accent} d="M-42 6C-10 2 8-14 34-42M20-42H35V-27" />
    </>
  ),
};

/** The portrait. With a scene chosen, the glasses reflect it. */
export function LensPortrait({ scene, className = "", eager = false, sizes = "560px" }) {
  return (
    <div className={`relative aspect-[560/720] ${className}`}>
      <img
        src={asset("images/portrait.webp")}
        srcSet={`${asset("images/portrait-560.webp")} 560w, ${asset("images/portrait.webp")} 1120w`}
        sizes={sizes}
        width="1120"
        height="1440"
        alt="Dr. Mindtricks in round glasses that reflect a city skyline"
        fetchPriority={eager ? "high" : undefined}
        loading={eager ? undefined : "lazy"}
        className="h-full w-full"
      />
      {scenes[scene] && (
        <svg key={scene} viewBox="0 0 560 720" className="lens-fade absolute inset-0 h-full w-full" aria-hidden="true">
          {lenses.map(({ cx, cy, r }) => (
            <g key={cx} transform={`translate(${cx} ${cy})`}>
              <circle r={r} fill="var(--color-night)" fillOpacity="0.92" />
              <g transform="scale(0.94)">{scenes[scene]}</g>
            </g>
          ))}
        </svg>
      )}
    </div>
  );
}
