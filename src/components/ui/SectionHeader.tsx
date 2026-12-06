import { motion } from "framer-motion";
import type { ReactNode } from "react";

interface SectionHeaderProps {
  index: string;
  eyebrow: string;
  title: ReactNode;
  accent?: ReactNode;
  description?: ReactNode;
  action?: ReactNode;
}

const ease = [0.22, 1, 0.36, 1] as const;

/**
 *  01  Eyebrow
 *  Title,
 *  accent line.                              [optional action]
 */
const SectionHeader = ({
  index,
  eyebrow,
  title,
  accent,
  description,
  action,
}: SectionHeaderProps) => (
  <motion.div
    initial={{ opacity: 0, y: 16 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-60px" }}
    transition={{ duration: 0.7, ease }}
    className="mb-12 flex flex-col gap-6 md:mb-16 md:flex-row md:items-end md:justify-between"
  >
    <div className="max-w-2xl">
      <p className="flex items-center gap-2.5 text-[13px] font-medium text-subtle">
        <span className="font-Technical tabular-nums text-accent">{index}</span>
        <span className="h-px w-6 bg-line-strong" aria-hidden />
        <span>{eyebrow}</span>
      </p>
      <h2 className="mt-4 font-Technical text-3xl font-semibold leading-[1.1] tracking-[-0.03em] text-fg sm:text-4xl md:text-[2.75rem]">
        {title}
        {accent && (
          <>
            <br />
            <span className="text-subtle">{accent}</span>
          </>
        )}
      </h2>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-muted md:text-lg">
          {description}
        </p>
      )}
    </div>
    {action && <div className="shrink-0">{action}</div>}
  </motion.div>
);

export default SectionHeader;
