import { asset } from "../lib/asset";

export function ProjectMedia({ project, className = "", ...rest }) {
  if (project.video)
    return (
      <video src={asset(project.video)} poster={asset(project.cover)} className={className} aria-label={project.coverAlt} muted loop playsInline controls preload="none" />
    );
  return <img src={asset(project.cover)} alt={project.coverAlt} width="1600" height="1000" loading="lazy" className={`rounded-2xl outline outline-white/15 ${className}`} {...rest} />;
}
