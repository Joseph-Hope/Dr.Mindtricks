import { asset } from "../lib/asset";

/** One finished poster, served at the size the screen needs. */
export function PosterImage({ poster, sizes, className = "", ...rest }) {
  const path = `images/posters/${poster.file}`;
  return (
    <img
      src={asset(`${path}.webp`)}
      srcSet={`${asset(`${path}-560.webp`)} 560w, ${asset(`${path}.webp`)} 1080w`}
      sizes={sizes}
      alt={poster.alt}
      width={poster.width}
      height={poster.height}
      className={`h-auto ${className}`}
      {...rest}
    />
  );
}
