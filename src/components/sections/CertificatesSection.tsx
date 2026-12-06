import { motion } from "framer-motion";
import { FiArrowUpRight, FiAward } from "react-icons/fi";
import { certificates } from "../../content/portfolio";
import SectionHeader from "../ui/SectionHeader";

/** Hidden entirely until at least one certificate is added in the editor. */
const CertificatesSection = () => {
  if (certificates.length === 0) return null;

  return (
    <section id="certificates" className="section-y">
      <div className="page-container">
        <SectionHeader
          index="03"
          eyebrow="Certificates"
          title="Always learning,"
          accent="formally and otherwise."
        />

        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {certificates.map((cert, index) => {
            const Tag = cert.url ? "a" : "div";
            return (
              <motion.li
                key={`${cert.title}-${index}`}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: index * 0.04 }}
              >
                <Tag
                  {...(cert.url
                    ? { href: cert.url, target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className={`card group flex h-full items-start gap-4 p-5 ${
                    cert.url ? "card-interactive" : ""
                  }`}
                >
                  {cert.image ? (
                    <img
                      src={cert.image}
                      alt=""
                      loading="lazy"
                      className="h-12 w-12 shrink-0 rounded-xl border border-line bg-surface-2 object-contain p-1.5"
                    />
                  ) : (
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent">
                      <FiAward size={20} />
                    </span>
                  )}
                  <span className="min-w-0 flex-1">
                    <span className="block font-Technical text-[15px] font-semibold leading-snug tracking-tight text-fg">
                      {cert.title}
                    </span>
                    <span className="mt-1 block text-sm text-subtle">
                      {cert.issuer}
                      {cert.date && <> · {cert.date}</>}
                    </span>
                  </span>
                  {cert.url && (
                    <FiArrowUpRight className="mt-1 shrink-0 text-subtle transition-colors group-hover:text-fg" />
                  )}
                </Tag>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};

export default CertificatesSection;
