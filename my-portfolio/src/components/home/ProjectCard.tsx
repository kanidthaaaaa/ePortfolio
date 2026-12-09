import { Link } from "react-router-dom";
import type { Project } from "../../types";

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Link
      to={`/projects/${project.slug}`}
      className="group block min-w-0"
    >
      {/* Project preview */}
      
{/* Project image with pastel gradient background */}
<div
  className="relative aspect-[16/10] overflow-hidden rounded-2xl p-[7%]"
  style={{
    background: `
      radial-gradient(
        ellipse at 12% 55%,
        rgba(213, 190, 255, 0.75),
        transparent 48%
      ),
      radial-gradient(
        ellipse at 55% 100%,
        rgba(255, 145, 210, 0.85),
        transparent 45%
      ),
      linear-gradient(
        115deg,
        #c9ddf5 0%,
        #d9e8f8 50%,
        #b9d9f2 100%
      )
    `,
  }}
>
  <div className="h-full w-full overflow-hidden rounded-xl shadow-sm">
    <img
      src={project.image}
      alt={project.title}
      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
    />
  </div>
</div>


      {/* Caption */}
      <div className="mt-3 flex items-start justify-between gap-3">
        <h3 className="min-w-0 text-xs font-normal leading-5 text-[#555b64] transition-colors group-hover:text-[#20252d] sm:text-sm">
          {project.title}
        </h3>

        <span className="shrink-0 text-right text-xs leading-5 text-[#85858a]">
          {project.category} · {project.year}
        </span>
      </div>
    </Link>
  );
}
