import { Link } from "react-router";
import { posters } from "../content/posters";
import { MotionPoster } from "./MotionPoster";
import { PosterImage } from "./PosterImage";

/** A few posters side by side, named by file. Each one opens the full gallery. */
export function PosterRow({ files, className = "" }) {
  return (
    <ul className={`grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 lg:grid-cols-4 ${className}`}>
      {files.map((file) => posters.find((p) => p.file === file)).map((p) => (
        <li key={p.file} className="rise-card">
          <Link to="/services/posters#gallery" className="group block">
            <span className="relative block overflow-hidden rounded-xl transition-transform duration-300 group-hover:-translate-y-1.5">
              <PosterImage poster={p} sizes="(min-width: 64rem) 19rem, 45vw" loading="lazy" className="w-full" />
              {p.motion && <MotionPoster src={`video/posters/${p.file}.mp4`} />}
            </span>
            <span className="mt-4 block font-semibold leading-snug group-hover:underline">{p.title}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
