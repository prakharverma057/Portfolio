import { motion } from "framer-motion";
import { useState } from "react";
import { FiGithub, FiArrowUpRight } from "react-icons/fi";
import { projects } from "../../const/projects";
import { profile, sectionNo } from "../../content/portfolio";
import SectionHeader from "../ui/SectionHeader";
import PortfolioDetailModal, {
  type PortfolioDetailItem,
} from "../portfolio/PortfolioDetailModal";

const linkBtn =
  "inline-flex h-9 items-center gap-1.5 rounded-full border border-line-strong px-3.5 text-[13px] font-medium text-fg transition-colors hover:bg-surface-2";

const ProjectsSection = () => {
  const [selectedProject, setSelectedProject] =
    useState<PortfolioDetailItem | null>(null);

  return (
    <section id="projects" className="section-y">
      <div className="page-container">
        <SectionHeader
          index={sectionNo(4)}
          eyebrow="Prototypes"
          title="Side projects,"
          accent="where I test ideas hands-on."
          action={
            profile.github && (
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className={linkBtn}
            >
              <FiGithub /> All on GitHub
            </a>
            )
          }
        />

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {projects.map((project, index) => {
            const featured = index === 0;
            const open = () =>
              setSelectedProject({ ...project, eyebrow: "Project" });

            return (
              <motion.article
                key={project.slug}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: index * 0.06 }}
                className={`card card-interactive group overflow-hidden ${
                  featured ? "md:col-span-2 lg:grid lg:grid-cols-[1.35fr_1fr]" : "flex flex-col"
                }`}
              >
                <button
                  type="button"
                  onClick={open}
                  aria-label={`Open details for ${project.title}`}
                  className={`relative block w-full overflow-hidden bg-surface-2 ${
                    featured
                      ? "aspect-[16/10] border-b border-line lg:aspect-auto lg:h-full lg:border-b-0 lg:border-r"
                      : "aspect-[16/10] border-b border-line"
                  }`}
                >
                  <img
                    src={project.image}
                    alt=""
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.02]"
                  />
                </button>

                <div
                  className={`flex flex-1 flex-col p-6 ${
                    featured ? "md:p-8 lg:justify-center lg:p-10" : ""
                  }`}
                >
                  {featured && (
                    <span className="mb-4 w-fit rounded-full bg-accent-soft px-2.5 py-0.5 text-xs font-medium text-accent">
                      Featured
                    </span>
                  )}
                  <h3
                    className={`font-Technical font-semibold tracking-tight text-fg ${
                      featured ? "text-2xl" : "text-lg"
                    }`}
                  >
                    <button type="button" onClick={open} className="text-left">
                      {project.title}
                    </button>
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {project.description}
                  </p>

                  <p className="mt-4 text-[13px] text-subtle">
                    {project.tech.join(" · ")}
                  </p>

                  <div className="mt-6 flex flex-wrap items-center gap-2 pt-1 md:mt-auto md:pt-6">
                    <button
                      type="button"
                      onClick={open}
                      className="inline-flex h-9 items-center gap-1.5 rounded-full bg-fg px-3.5 text-[13px] font-medium text-bg transition-opacity hover:opacity-85"
                    >
                      Case notes <FiArrowUpRight />
                    </button>
                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={linkBtn}
                      >
                        Live site <FiArrowUpRight />
                      </a>
                    )}
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.title} source on GitHub`}
                        className={`${linkBtn} w-9 justify-center px-0`}
                      >
                        <FiGithub />
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      <PortfolioDetailModal
        item={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};

export default ProjectsSection;
