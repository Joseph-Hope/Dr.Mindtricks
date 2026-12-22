import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { FadeIn } from "../components/FadeIn";
import { LiveProjectButton } from "../components/LiveProjectButton";
import { projects, type Project } from "../data/projects";

const RADIUS = "rounded-[40px] sm:rounded-[50px] md:rounded-[60px]";

function ProjectCard({
  project,
  index,
  total,
  progress,
}: {
  project: Project;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const targetScale = 1 - (total - 1 - index) * 0.03;
  const scale = useTransform(progress, [index / total, 1], [1, targetScale]);

  return (
    <div className="h-[85vh]">
      <div className="sticky top-24 md:top-32">
        <motion.div
          className={`relative border-2 border-[#D7E2EA] bg-[#0C0C0C] p-4 sm:p-6 md:p-8 ${RADIUS}`}
          style={{ scale, top: index * 28, transformOrigin: "top center" }}
        >
          {/* Top row */}
          <div className="mb-4 flex flex-col gap-4 sm:mb-6 sm:flex-row sm:items-center sm:justify-between md:mb-8">
            <div className="flex items-center gap-4 sm:gap-6">
              <span
                className="font-black leading-none text-[#D7E2EA]"
                style={{ fontSize: "clamp(3rem, 10vw, 140px)" }}
              >
                {project.number}
              </span>
              <div className="flex flex-col gap-1">
                <span className="text-xs font-light uppercase tracking-[0.25em] text-[#D7E2EA]/60 sm:text-sm">
                  {project.category}
                </span>
                <h3
                  className="font-medium uppercase leading-tight text-[#D7E2EA]"
                  style={{ fontSize: "clamp(1rem, 2.2vw, 2.1rem)" }}
                >
                  {project.name}
                </h3>
              </div>
            </div>
            <div className="self-start sm:self-auto">
              <LiveProjectButton href={project.href} />
            </div>
          </div>

          {/* Image grid */}
          <div className="flex items-stretch gap-3 sm:gap-4 md:gap-5">
            <div className="flex w-[40%] flex-col gap-3 sm:gap-4 md:gap-5">
              <img
                src={project.images[0]}
                alt={`${project.name} preview 1`}
                loading="lazy"
                className={`w-full object-cover ${RADIUS}`}
                style={{ height: "clamp(130px, 16vw, 230px)" }}
              />
              <img
                src={project.images[1]}
                alt={`${project.name} preview 2`}
                loading="lazy"
                className={`w-full object-cover ${RADIUS}`}
                style={{ height: "clamp(160px, 22vw, 340px)" }}
              />
            </div>
            <div className="w-[60%]">
              <img
                src={project.images[2]}
                alt={`${project.name} preview 3`}
                loading="lazy"
                className={`h-full w-full object-cover ${RADIUS}`}
              />
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export function ProjectsSection() {
  const listRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start start", "end end"],
  });

  return (
    <section
      id="projects"
      className="relative z-10 -mt-10 rounded-t-[40px] bg-[#0C0C0C] px-5 pb-24 pt-20 sm:-mt-12 sm:rounded-t-[50px] sm:px-8 sm:pt-24 md:-mt-14 md:rounded-t-[60px] md:px-10 md:pt-32"
    >
      <FadeIn
        as="h2"
        y={40}
        className="hero-heading mb-16 text-center font-black uppercase tracking-tight sm:mb-20 md:mb-28"
        style={{ fontSize: "clamp(3rem, 12vw, 160px)", lineHeight: 1 }}
      >
        Project
      </FadeIn>

      <div ref={listRef} className="mx-auto max-w-6xl">
        {projects.map((p, i) => (
          <ProjectCard
            key={p.number}
            project={p}
            index={i}
            total={projects.length}
            progress={scrollYProgress}
          />
        ))}
      </div>
    </section>
  );
}
