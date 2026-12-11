import type { Project } from "../data/profile";

/** Project cover: a real screenshot or the project's own artwork. */
export const ProjectCover = ({ project, className = "", priority = false }: { project: Project; className?: string; priority?: boolean }) => {
  const contain = project.fit === "contain";
  return (
    <div className={`force-dark relative overflow-hidden ${className}`} style={{ background: contain ? project.bg : "#0b0c12" }}>
      <img
        src={project.image}
        alt={`${project.title} preview`}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        className={
          contain
            ? "absolute inset-0 m-auto max-w-[70%] max-h-[70%] object-contain transition-transform duration-700 group-hover/card:scale-105"
            : "absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover/card:scale-105"
        }
        style={contain ? undefined : { objectPosition: project.position ?? "center" }}
      />
    </div>
  );
};
