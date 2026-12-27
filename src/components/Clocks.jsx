import { useEffect, useState } from "react";

const cities = [
  { name: "Nairobi", country: "Kenya", zone: "Africa/Nairobi" },
  { name: "Seoul", country: "South Korea", zone: "Asia/Seoul" },
];

const read = (zone) =>
  new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", hourCycle: "h23", timeZone: zone }).format(new Date());

/** A pair of glasses showing the time in both cities. */
export function Clocks({ className = "" }) {
  const [times, setTimes] = useState(null);
  const [second, setSecond] = useState(0);

  useEffect(() => {
    const tick = () => setTimes(cities.map((c) => read(c.zone)));
    setSecond(new Date().getSeconds());
    tick();
    const id = setInterval(tick, 5000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className={`relative grid w-full grid-cols-2 gap-[9%] ${className}`}>
      <span className="live light light-a -left-[12%] -top-[20%] h-[130%] w-[62%]" />
      <span className="live light light-b -bottom-[30%] -right-[10%] h-[120%] w-[56%]" />
      <svg viewBox="0 0 100 20" className="absolute left-1/2 top-[36%] w-[12%] -translate-x-1/2 overflow-visible" fill="none" stroke="currentColor" strokeWidth="2" strokeOpacity="0.45" aria-hidden="true">
        <path d="M0 18Q50-22 100 18" vectorEffect="non-scaling-stroke" />
      </svg>
      {cities.map((city, i) => {
        const [h, m] = (times?.[i] ?? "00:00").split(":").map(Number);
        const angle = ((h + m / 60) / 24) * 360;
        return (
          <div key={city.name} className="glass @container relative grid aspect-square place-items-center rounded-full text-center">
            {times && (
              <span className="live seconds absolute inset-0 motion-reduce:hidden" style={{ animationDelay: `-${second}s` }} aria-hidden="true">
                <span className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-white" />
              </span>
            )}
            {times && (
              <span className="absolute inset-0" style={{ rotate: `${angle + 180}deg` }} aria-hidden="true">
                <span className="absolute -top-[7px] left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-orange outline-2 outline-white" />
              </span>
            )}
            <div>
              <p className="text-[27cqw] font-medium leading-none tracking-[-0.04em] tabular-nums">{times?.[i] ?? "--:--"}</p>
              <p className="mt-[3cqw] text-[max(0.8rem,7cqw)] leading-tight">{city.name}<span className="block text-blush">{city.country}</span></p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
