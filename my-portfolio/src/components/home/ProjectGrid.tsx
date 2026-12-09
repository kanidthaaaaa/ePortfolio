import ProjectCard from "./ProjectCard";
import { projects } from "../../data/projects";
import { motion } from "framer-motion";

export default function ProjectGrid() {
  return (
    <section id="projects" className="border-t border-[#eae8e5] pt-8 pb-20">

      {/* Section heading */}
      <div className="mb-6 flex items-center justify-between">
        <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#303740]">
          Selected Work
        </p>

        <span className="text-xs text-[#99999d]">
          2026
        </span>
      </div>

      {/* Project grid */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.12 }}
        variants={{
          hidden: {},
          visible: { transition: { staggerChildren: 0.08 } },
        }}
        className="grid grid-cols-1 gap-x-5 gap-y-9 sm:grid-cols-2"
      >
        {projects.map((project) => (
          <motion.div
            key={project.slug}
            variants={{
              hidden: { opacity: 0, y: 24 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: "easeOut" } },
            }}
          >
            <ProjectCard project={project} />
          </motion.div>
        ))}
      </motion.div>

    </section>
  );
}
