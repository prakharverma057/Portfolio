import { motion } from "framer-motion";
import { useState } from "react";
import { FiArrowUpRight } from "react-icons/fi";
import { events, sectionNo } from "../../content/portfolio";
import SectionHeader from "../ui/SectionHeader";
import PortfolioDetailModal, {
  type PortfolioDetailItem,
} from "../portfolio/PortfolioDetailModal";

const EventsSection = () => {
  const [selectedEvent, setSelectedEvent] =
    useState<PortfolioDetailItem | null>(null);

  return (
    <section id="events" className="section-y">
      <div className="page-container">
        <SectionHeader
          index={sectionNo(3)}
          eyebrow="Events & operations"
          title="The rooms I helped shape,"
          accent="where coordination became the work."
        />

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {events.map((event, index) => (
            <motion.article
              key={event.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: index * 0.06 }}
            >
              <button
                type="button"
                onClick={() => setSelectedEvent({ ...event, eyebrow: "Event" })}
                className="card card-interactive group flex h-full w-full flex-col overflow-hidden text-left"
              >
                <div className="relative aspect-[16/10] overflow-hidden border-b border-line bg-surface-2">
                  <img
                    src={event.image}
                    alt=""
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="font-Technical text-lg font-semibold tracking-tight text-fg">
                      {event.title}
                    </h3>
                    <FiArrowUpRight className="mt-1 shrink-0 text-subtle transition-colors group-hover:text-fg" />
                  </div>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                    {event.description}
                  </p>

                  <dl className="mt-6 grid grid-cols-3 gap-4 border-t border-line pt-5">
                    {event.metrics.slice(0, 3).map((metric) => (
                      <div key={metric.label} className="min-w-0">
                        <dt className="text-xs text-subtle">{metric.label}</dt>
                        <dd className="mt-1 font-Technical text-sm font-semibold leading-snug text-fg">
                          {metric.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </button>
            </motion.article>
          ))}
        </div>
      </div>

      <PortfolioDetailModal
        item={selectedEvent}
        onClose={() => setSelectedEvent(null)}
      />
    </section>
  );
};

export default EventsSection;
