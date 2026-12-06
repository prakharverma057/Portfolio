import { motion } from "framer-motion";
import { useRef, useState } from "react";
import { FiGithub as GitHub, FiArrowUpRight } from "react-icons/fi";
import { caseStudies } from "../../content/portfolio";
import HorizontalCarousel from "../ui/HorizontalCarousel";
import PortfolioDetailModal, {
  type PortfolioDetailItem,
} from "../portfolio/PortfolioDetailModal";

const CaseStudiesSection = () => {
  const ref = useRef(null);
  const [selectedCaseStudy, setSelectedCaseStudy] =
    useState<PortfolioDetailItem | null>(null);

  return (
    <section
      id="cases"
      ref={ref}
      className="py-32 bg-transparent overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-32 space-y-4">
          <motion.h2
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-xs font-Technical font-bold uppercase tracking-[0.4em] text-indigo-500 flex items-center gap-3"
          >
            <span className="w-8 h-[1px] bg-indigo-500/30" />
            <span>STRATEGY & IMPACT</span>
          </motion.h2>
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-6xl font-Technical font-bold leading-[1.1] text-black dark:text-white"
          >
            Case Studies, <br />
            <span className="text-indigo-500/60 italic font-medium">
              the depth of thought.
            </span>
          </motion.h3>
        </div>

        {caseStudies.length ? (
          <div className="relative -mx-4 sm:-mx-6 lg:-mx-8">
            <HorizontalCarousel autoPlaySpeed={0.4}>
              {caseStudies.map((project, index) => (
                <div
                  key={project.title}
                  className="w-[80vw] md:w-[450px] py-10 group cursor-pointer"
                  onClick={() => setSelectedCaseStudy(project)}
                >
                  <motion.div
                    initial={{ opacity: 0, scale: 0.98 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className="relative bg-white dark:bg-white/[0.02] rounded-[2rem] overflow-hidden border border-gray-100 dark:border-white/[0.05] transition-all duration-500 hover:shadow-2xl flex flex-col h-full"
                  >
                    {project.image && (
                      <div className="relative overflow-hidden aspect-[16/10]">
                        <motion.img
                          whileHover={{ scale: 1.05 }}
                          transition={{ duration: 0.8, ease: "circOut" }}
                          src={project.image}
                          alt={project.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}
                    
                    <div className="p-8 space-y-4">
                      <h3 className="text-2xl font-Technical font-bold text-black dark:text-white tracking-tight group-hover:text-indigo-500 transition-colors">
                        {project.title}
                      </h3>
                    </div>
                    
                    <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/5 blur-3xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  </motion.div>
                </div>
              ))}
            </HorizontalCarousel>
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-[2.5rem] border border-dashed border-indigo-500/15 bg-white/60 dark:bg-white/[0.02] px-8 py-14 text-center"
          >
            <p className="text-xs font-Technical font-bold uppercase tracking-[0.35em] text-indigo-500/50 mb-4">
              Coming Soon
            </p>
            <h4 className="text-2xl md:text-3xl font-Technical font-bold text-black dark:text-white mb-4">
              Case studies are reserved for later.
            </h4>
            <p className="max-w-2xl mx-auto text-sm md:text-base text-gray-500 dark:text-gray-400 leading-relaxed font-Technical">
              This section stays in place for deeper future stories. For now,
              the active highlights live in the events and projects sections.
            </p>
          </motion.div>
        )}
      </div>

      <PortfolioDetailModal
        item={selectedCaseStudy}
        onClose={() => setSelectedCaseStudy(null)}
      />
    </section>
  );
};

export default CaseStudiesSection;
