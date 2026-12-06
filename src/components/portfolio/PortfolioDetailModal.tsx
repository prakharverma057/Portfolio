import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FiX, FiExternalLink } from "react-icons/fi";
import type {
  PortfolioDetailSection,
  PortfolioLink,
  PortfolioMetric,
} from "../../content/portfolio";

export interface PortfolioDetailItem {
  title: string;
  summary: string;
  image?: string;
  eyebrow?: string;
  company?: string;
  period?: string;
  challenge?: string;
  impact?: string;
  focus?: string;
  tech?: string[];
  metrics?: PortfolioMetric[];
  detailSections?: PortfolioDetailSection[];
  links?: PortfolioLink[];
}

interface PortfolioDetailModalProps {
  item: PortfolioDetailItem | null;
  onClose: () => void;
}

const PortfolioDetailModal = ({ item, onClose }: PortfolioDetailModalProps) => {
  // Close on Escape and lock background scroll while open
  useEffect(() => {
    if (!item) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [item, onClose]);

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-black/50 backdrop-blur-sm"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={item.title}
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.98 }}
            transition={{ duration: 0.28, ease: "easeOut" }}
            onClick={(event) => event.stopPropagation()}
            className="card relative w-full max-w-5xl max-h-[90vh] overflow-hidden !shadow-[0_40px_120px_-30px_rgba(0,0,0,0.5)]"
          >
            <div className="hidden" />
            <div className="max-h-[90vh] overflow-y-auto">
              <div className="sticky top-0 z-20 flex items-center justify-between border-b border-line bg-surface/90 px-6 py-4 backdrop-blur-xl sm:px-8">
                <div className="space-y-1">
                  <p className="text-[13px] font-medium text-accent">
                    {item.eyebrow ?? "Portfolio detail"}
                  </p>
                  <h4 className="font-Technical text-xl font-semibold tracking-tight text-fg sm:text-2xl">
                    {item.title}
                  </h4>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  className="flex h-9 w-9 items-center justify-center rounded-full text-subtle transition-colors hover:bg-surface-2 hover:text-fg"
                  aria-label="Close portfolio detail"
                >
                  <FiX size={18} />
                </button>
              </div>

              <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-8 p-6 sm:p-8">
                <div className="space-y-8">
                  {item.image && (
                    <div className="relative overflow-hidden rounded-xl border border-line bg-surface-2">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="h-full w-full object-cover aspect-[16/10]"
                      />
                    </div>
                  )}

                  <div className="space-y-4 max-w-3xl">
                    <p className="text-base sm:text-lg text-muted leading-relaxed">
                      {item.summary}
                    </p>

                    {(item.challenge ||
                      item.impact ||
                      item.focus ||
                      item.company ||
                      item.period) && (
                      <div className="grid grid-cols-2 gap-4">
                        {item.challenge && (
                          <div className="rounded-xl border border-line bg-surface-2 p-4">
                            <p className="text-xs font-medium text-subtle mb-2">
                              Challenge
                            </p>
                            <p className="text-sm text-muted leading-relaxed">
                              {item.challenge}
                            </p>
                          </div>
                        )}
                        {item.impact && (
                          <div className="rounded-xl border border-line bg-surface-2 p-4">
                            <p className="text-xs font-medium text-subtle mb-2">
                              Impact
                            </p>
                            <p className="text-sm text-muted leading-relaxed">
                              {item.impact}
                            </p>
                          </div>
                        )}
                        {item.focus && (
                          <div className="rounded-xl border border-line bg-surface-2 p-4">
                            <p className="text-xs font-medium text-subtle mb-2">
                              Focus
                            </p>
                            <p className="text-sm text-muted leading-relaxed">
                              {item.focus}
                            </p>
                          </div>
                        )}
                        {(item.company || item.period) && (
                          <div className="rounded-xl border border-line bg-surface-2 p-4">
                            <p className="text-xs font-medium text-subtle mb-2">
                              Context
                            </p>
                            <p className="text-sm text-muted leading-relaxed">
                              {[item.company, item.period]
                                .filter(Boolean)
                                .join(" · ")}
                            </p>
                          </div>
                        )}
                      </div>
                    )}

                    {item.detailSections?.length ? (
                      <div className="space-y-5">
                        {item.detailSections.map((section) => (
                          <div
                            key={`${item.title}-${section.title}`}
                            className="rounded-xl border border-line p-5 sm:p-6"
                          >
                            <p className="text-xs font-medium text-subtle mb-2">
                              {section.eyebrow}
                            </p>
                            <h5 className="text-lg font-Technical font-semibold text-fg mb-3">
                              {section.title}
                            </h5>
                            <p className="text-sm sm:text-base text-muted leading-relaxed">
                              {section.body}
                            </p>
                            {section.bullets?.length ? (
                              <ul className="mt-4 space-y-2">
                                {section.bullets.map((bullet) => (
                                  <li
                                    key={bullet}
                                    className="text-sm text-muted leading-relaxed flex gap-3"
                                  >
                                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-line-strong shrink-0" />
                                    <span>{bullet}</span>
                                  </li>
                                ))}
                              </ul>
                            ) : null}
                          </div>
                        ))}
                      </div>
                    ) : null}
                  </div>
                </div>

                <div className="space-y-6">
                  {item.metrics?.length ? (
                    <div className="grid grid-cols-1 gap-3">
                      {item.metrics.map((metric) => (
                        <div
                          key={metric.label}
                          className="rounded-xl border border-line bg-surface-2 px-5 py-4"
                        >
                          <p className="text-xs font-medium text-subtle mb-1">
                            {metric.label}
                          </p>
                          <p className="text-base font-Technical font-semibold text-fg">
                            {metric.value}
                          </p>
                        </div>
                      ))}
                    </div>
                  ) : null}

                  {item.tech?.length ? (
                    <div className="rounded-xl border border-line p-5 sm:p-6">
                      <p className="text-xs font-medium text-subtle mb-4">
                        Tech Stack
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {item.tech.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full border border-line px-2.5 py-0.5 text-xs text-muted"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  ) : null}

                  {item.links?.length ? (
                    <div className="rounded-xl border border-line p-5 sm:p-6">
                      <p className="text-xs font-medium text-subtle mb-4">
                        Links
                      </p>
                      <div className="space-y-3">
                        {item.links.map((link) => (
                          <a
                            key={link.label}
                            href={link.href}
                            target="_blank"
                            rel="noreferrer"
                            className="group flex items-center justify-between rounded-xl border border-line px-4 py-3 text-sm font-medium text-fg transition-colors hover:bg-surface-2"
                          >
                            <span>{link.label}</span>
                            <FiExternalLink className="text-subtle transition-colors group-hover:text-fg" />
                          </a>
                        ))}
                      </div>
                    </div>
                  ) : null}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default PortfolioDetailModal;
