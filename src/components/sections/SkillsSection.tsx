import { motion } from "framer-motion";
import SectionHeader from "../ui/SectionHeader";
import ProcessFlow from "../ProcessFlow";
import SkillIndex from "../SkillIndex";

const SkillsSection = () => (
  <section id="skills" className="section-y">
    <div className="page-container">
      <SectionHeader
        index="01"
        eyebrow="How I work"
        title="From a fuzzy problem"
        accent="to a team shipping the answer."
        description="I lead with people and strategy, and back it with enough technical depth to move fast and make the right trade-offs."
      />

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <ProcessFlow />
      </motion.div>

      <div className="mt-24 md:mt-32">
        <SkillIndex />
      </div>

      <motion.figure
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="mx-auto mt-24 max-w-3xl text-center md:mt-32"
      >
        <blockquote className="font-Technical text-2xl font-medium leading-snug tracking-tight text-fg md:text-[2rem]">
          “True craft seeks not applause, but quiet change in people's days —
          <span className="text-subtle">
            {" "}
            the work that makes life a little better, one thoughtful choice at
            a time.”
          </span>
        </blockquote>
      </motion.figure>
    </div>
  </section>
);

export default SkillsSection;
