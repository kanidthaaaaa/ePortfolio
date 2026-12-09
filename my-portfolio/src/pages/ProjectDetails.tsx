
import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { motion } from "framer-motion";
import Navbar from "../layout/Navbar";
import { caseStudies } from "../data/caseStudies";

export default function ProjectDetails() {
  const { slug } = useParams();

  const project = caseStudies.find(
    (item) => item.slug === slug
  );

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!project) {
    return (
      <main className="min-h-screen bg-[#fcfbfa] px-6 py-20 text-center">
        <h1 className="text-3xl font-semibold text-[#20252d]">
          Project not found
        </h1>

        <Link
          to="/#projects"
          className="mt-6 inline-block text-sm text-[#777b83] underline"
        >
          Back to projects
        </Link>
      </main>
    );
  }

  const sections = [
    {
      id: "overview",
      label: "Overview",
      text: project.overview,
      heading: project.title,
    },
    {
      id: "problem",
      label: "Problem",
      text: project.problem,
      heading: "Understanding the problem",
    },
    {
      id: "research",
      label: "Research",
      text: project.approach,
      heading: "Research and exploration",
    },
    {
      id: "solution",
      label: "Solution",
      text: project.implementation,
      heading: "Building the solution",
    },
    {
      id: "outcome",
      label: "Outcome",
      text: project.outcome,
      heading: "Project outcome",
    },
  ];

  const metadata = [
    { label: "Role", value: project.role },
    { label: "Timeline", value: project.timeline },
    { label: "Team", value: "Individual project" },
    { label: "Platform", value: project.platform },
  ];

  return (
    <main className="relative isolate min-h-screen overflow-x-clip bg-[#fcfbfa] text-[#20252d]">

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-0 h-[600px]"
        style={{
          background: `
            linear-gradient(
              to bottom,
              rgba(252, 251, 250, 0) 0%,
              rgba(252, 251, 250, 0.08) 35%,
              rgba(252, 251, 250, 0.65) 75%,
              #fcfbfa 100%
            ),
            linear-gradient(
              110deg,
              #fff0f8 0%,
              #f9e9fb 35%,
              #eeeaff 60%,
              #e6f4ff 100%
            )
          `,
        }}
      />

      {/* Original portfolio navbar */}
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        className="relative z-10 px-6 pt-7 sm:px-10 lg:px-[5%]"
      >
        <Navbar />
      </motion.div>

      <div className="relative z-10 mx-auto max-w-6xl px-6 sm:px-8">

        {/* Back to projects */}
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4, delay: 0.12 }}
          className="pt-8"
        >
          <Link
            to="/#projects"
            className="inline-flex items-center gap-2 text-sm text-[#777b83] transition-colors hover:text-[#20252d]"
          >
            <ArrowLeft size={16} />
            Back to Projects
          </Link>
        </motion.div>

        {/* Project introduction */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.18, ease: "easeOut" }}
          className="pb-10 pt-14 sm:pt-16"
        >

          <p className="mb-4 text-xs font-medium uppercase tracking-widest text-[#8b70bd]">
            {project.category} · {project.year}
          </p>

          <h1 className="max-w-4xl break-words text-4xl font-medium leading-[1.12] tracking-tight sm:text-5xl lg:text-6xl">
            {project.title}
          </h1>

          <p className="mt-6 max-w-2xl text-sm leading-7 text-[#777b83] sm:text-base">
            {project.subtitle}
          </p>

        </motion.section>

        {/* Main project image */}
<motion.div
  initial={{ opacity: 0, scale: 0.96, y: 24 }}
  animate={{ opacity: 1, scale: 1, y: 0 }}
  transition={{ duration: 0.65, delay: 0.28, ease: "easeOut" }}
  whileHover={{ y: -4 }}
  className="relative mt-2 aspect-[16/9] overflow-hidden rounded-3xl p-[3%] sm:p-[4%]"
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
  <div className="h-full w-full overflow-hidden rounded-2xl shadow-sm">
    <img
      src={project.coverImage}
      alt={`${project.title} preview`}
      className="h-full w-full object-cover"
    />
  </div>
</motion.div>


        {/* Project information */}
        <section className="grid grid-cols-2 gap-x-6 gap-y-7 border-b border-[#e9e7e3] py-9 sm:grid-cols-4">

          {metadata.map((item) => (
            <div key={item.label}>
              <h3 className="text-sm font-medium text-[#20252d]">
                {item.label}
              </h3>

              <p className="mt-2 text-sm text-[#85858a]">
                {item.value}
              </p>
            </div>
          ))}

        </section>

        {/* Technologies */}
        <section className="flex flex-wrap gap-2 border-b border-[#e9e7e3] py-6">
          {project.tools.map((tool) => (
            <span
              key={tool}
              className="rounded-full border border-[#e8e6e2] px-3 py-1.5 text-xs text-[#777b83]"
            >
              {tool}
            </span>
          ))}
        </section>

        {/* Case study layout */}
        <div className="grid grid-cols-1 gap-12 py-16 lg:grid-cols-[190px_minmax(0,1fr)] lg:gap-16">

          {/* Sticky left sidebar */}
          <aside className="self-start lg:sticky lg:top-28 lg:h-fit">

            <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#99999d]">
              On this page
            </p>

            <nav className="flex flex-wrap gap-x-5 gap-y-3 lg:flex-col lg:gap-4">

              {sections.map((section, index) => (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  className={`text-sm transition-colors hover:text-[#8b70bd] ${
                    index === 0
                      ? "font-medium text-[#8b70bd]"
                      : "text-[#85858a]"
                  }`}
                >
                  {section.label}
                </a>
              ))}

            </nav>
          </aside>

          {/* Right content */}
          <div className="min-w-0">

            {sections.map((section, index) => (
              <motion.section
                key={section.id}
                id={section.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="scroll-mt-28 border-b border-[#e9e7e3] py-12 first:pt-0 last:border-none"
              >

                <p className="mb-4 text-xs font-medium text-[#8b70bd]">
                  {section.label}
                </p>

                <h2 className="max-w-3xl break-words text-2xl font-medium leading-snug tracking-tight sm:text-3xl">
                  {section.heading}
                </h2>

                <p className="mt-5 max-w-3xl text-sm leading-8 text-[#777b83] sm:text-base">
                  {section.text}
                </p>

                {/* Supporting project images */}
                {index === 1 && project.images.length > 0 && (
                  <div className="mt-9 space-y-8">

                    {project.images.map((image, imageIndex) => (
                      <figure key={image}>

                        <div className="overflow-hidden rounded-xl bg-[#eeece8]">
                          <img
                            src={image}
                            alt={`${project.title} detail ${imageIndex + 1}`}
                            className="h-auto w-full object-cover"
                          />
                        </div>

                        <figcaption className="mt-3 text-xs text-[#85858a]">
                          {String(imageIndex + 1).padStart(2, "0")} — Project visual
                        </figcaption>

                      </figure>
                    ))}

                  </div>
                )}

              </motion.section>
            ))}

          </div>
        </div>

        {/* Footer */}
        <footer className="border-t border-[#e9e7e3] py-8 text-center text-xs text-[#99999d]">
          © 2026 Sor Rathkanidtha. All rights reserved.
        </footer>

      </div>
    </main>
  );
}
