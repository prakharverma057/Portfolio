import { motion } from "framer-motion";
import { FiArrowRight } from "react-icons/fi";
import VennDiagram from "../VennDiagram";

const ease = [0.22, 1, 0.36, 1] as const;

const stats = [
  { value: "5+", label: "Years experience" },
  { value: "20+", label: "Products built" },
  { value: "3", label: "Domains, one builder" },
];

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease },
});

const HeroSection = () => {
  return (
    <section id="home" className="relative">
      <div className="page-container">
        <div className="grid items-center gap-14 pt-28 lg:min-h-[calc(100svh-2rem)] lg:grid-cols-[1.1fr_1fr] lg:gap-12 lg:pt-24">
          {/* Text */}
          <div className="max-w-xl">
            <motion.div
              {...fadeUp(0)}
              className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1 text-[13px] text-muted shadow-[var(--shadow-card)]"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              Hi, I'm Prakhar — open to new opportunities
            </motion.div>

            <motion.h1
              {...fadeUp(0.06)}
              className="mt-6 font-Technical text-[2.75rem] font-semibold leading-[1.02] tracking-[-0.035em] text-fg sm:text-6xl xl:text-[4.25rem]"
            >
              Lead product builder
              <br />
              <span className="text-subtle">at </span>
              <span className="bg-gradient-to-r from-indigo-500 via-teal-500 to-amber-500 bg-clip-text text-transparent">
                innovation.
              </span>
            </motion.h1>

            <motion.p
              {...fadeUp(0.12)}
              className="mt-6 text-lg leading-relaxed text-muted"
            >
              I'm driven by work that makes life meaningfully better —
              solutions that solve real problems and create impact beyond
              attention or trends. My curiosity spans business, technology,
              psychology and systems thinking.
            </motion.p>

            <motion.div {...fadeUp(0.18)} className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="group inline-flex h-11 items-center gap-2 rounded-full bg-fg px-5 text-sm font-medium text-bg transition-opacity hover:opacity-85"
              >
                See my work
                <FiArrowRight className="transition-transform group-hover:translate-x-0.5" />
              </a>
              <a
                href="#contact"
                className="inline-flex h-11 items-center rounded-full border border-line-strong px-5 text-sm font-medium text-fg transition-colors hover:bg-surface-2"
              >
                Get in touch
              </a>
            </motion.div>

            <motion.dl
              {...fadeUp(0.26)}
              className="mt-12 grid grid-cols-3 gap-6 border-t border-line pt-6"
            >
              {stats.map(({ value, label }) => (
                <div key={label}>
                  <dd className="font-Technical text-2xl font-semibold tracking-tight text-fg sm:text-3xl">
                    {value}
                  </dd>
                  <dt className="mt-1 text-[13px] leading-snug text-subtle">{label}</dt>
                </div>
              ))}
            </motion.dl>
          </div>

          {/* Venn */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2, ease }}
          >
            <VennDiagram />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
