import { motion } from "framer-motion";
import { useState } from "react";
import { FiArrowUpRight } from "react-icons/fi";
import { experiences } from "../../const/experiences";
import SectionHeader from "../ui/SectionHeader";
import PortfolioDetailModal, {
  type PortfolioDetailItem,
} from "../portfolio/PortfolioDetailModal";

const ExperienceSection = () => {
  const [selectedExperience, setSelectedExperience] =
    useState<PortfolioDetailItem | null>(null);

  const items = [...experiences].reverse();

  return (
    <section id="experience" className="section-y">
      <div className="page-container">
        <SectionHeader
          index="02"
          eyebrow="Experience"
          title="A track record of"
          accent="momentum and impact."
        />

        {/* A clean ledger: period | role & company | arrow */}
        <ol className="border-t border-line">
          {items.map((exp, index) => (
            <motion.li
              key={exp.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: index * 0.04 }}
              className="border-b border-line"
            >
              <button
                type="button"
                onClick={() =>
                  setSelectedExperience({ ...exp, eyebrow: "Experience" })
                }
                className="group grid w-full grid-cols-[1fr_auto] gap-x-6 gap-y-2 py-7 text-left md:grid-cols-[8rem_1fr_auto] md:gap-x-10 md:py-8"
              >
                <span className="col-span-2 flex items-center gap-2 self-start font-Technical text-[13px] leading-7 tabular-nums text-subtle md:col-span-1">
                  {index === 0 && (
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />
                  )}
                  {exp.period}
                </span>

                <span className="min-w-0">
                  <span className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <span className="font-Technical text-lg font-semibold tracking-tight text-fg transition-colors md:text-xl">
                      {exp.title}
                    </span>
                    <span className="text-sm text-subtle">{exp.company}</span>
                  </span>
                  <span className="mt-2 block max-w-2xl text-sm leading-relaxed text-muted">
                    {exp.description}
                  </span>
                </span>

                <span className="flex h-9 w-9 items-center justify-center self-start rounded-full border border-line text-subtle transition-all group-hover:border-fg group-hover:bg-fg group-hover:text-bg">
                  <FiArrowUpRight />
                </span>
              </button>
            </motion.li>
          ))}
        </ol>
      </div>

      <PortfolioDetailModal
        item={selectedExperience}
        onClose={() => setSelectedExperience(null)}
      />
    </section>
  );
};

export default ExperienceSection;
