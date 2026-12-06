import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Moon, Sun, ArrowUpRight } from "lucide-react";
import { useTheme } from "../context/ThemeContext";
import { certificates, profile } from "../content/portfolio";

const RESUME_URL = profile.resumeUrl;
const initials = profile.name
  .split(/\s+/)
  .map((w) => w[0])
  .join("")
  .slice(0, 2)
  .toUpperCase();

const sectionLinks = [
  { name: "Approach", id: "skills" },
  { name: "Experience", id: "experience" },
  ...(certificates.length ? [{ name: "Certificates", id: "certificates" }] : []),
  { name: "Events", id: "events" },
  { name: "Projects", id: "projects" },
];

const iconBtn =
  "flex h-9 w-9 items-center justify-center rounded-full text-muted transition-colors hover:bg-surface-2 hover:text-fg";

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [active, setActive] = useState<string>("");
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = [...sectionLinks.map((l) => l.id), "contact"];
    const els = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => !!el);
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const ThemeIcon = theme === "dark" ? Sun : Moon;

  return (
    <>
      <motion.header
        initial={{ y: -16, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-x-0 top-0 z-50 px-4 pt-3"
      >
        <nav
          aria-label="Primary"
          className={`mx-auto flex h-14 max-w-[72rem] items-center justify-between gap-4 rounded-full border pl-2 pr-2 transition-[background-color,border-color,box-shadow,backdrop-filter] duration-500 sm:pr-2.5 ${
            isScrolled
              ? "border-line bg-[color-mix(in_srgb,var(--bg)_75%,transparent)] shadow-[var(--shadow-card)] backdrop-blur-xl"
              : "border-transparent"
          }`}
        >
          <a href="#home" aria-label="Back to top" className="flex items-center gap-2.5 rounded-full pr-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-fg font-Technical text-[13px] font-semibold text-bg">
              {initials}
            </span>
            <span className="hidden font-Technical text-[15px] font-semibold tracking-tight text-fg sm:block">
              {profile.name}
            </span>
          </a>

          <ul className="hidden items-center lg:flex">
            {sectionLinks.map((item) => {
              const isActive = active === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    aria-current={isActive ? "true" : undefined}
                    className={`relative block rounded-full px-3.5 py-1.5 text-sm transition-colors ${
                      isActive ? "text-fg" : "text-muted hover:text-fg"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active"
                        className="absolute inset-0 -z-10 rounded-full bg-surface-2"
                        transition={{ type: "spring", bounce: 0.15, duration: 0.5 }}
                      />
                    )}
                    {item.name}
                  </a>
                </li>
              );
            })}
            {RESUME_URL && (
            <li>
              <a
                href={RESUME_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 text-sm text-muted transition-colors hover:text-fg"
              >
                Resume <ArrowUpRight size={13} />
              </a>
            </li>
            )}
          </ul>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
              className={iconBtn}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={theme}
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="flex"
                >
                  <ThemeIcon size={17} />
                </motion.span>
              </AnimatePresence>
            </button>

            <a
              href="#contact"
              className="ml-1 hidden h-9 items-center rounded-full bg-fg px-4 text-sm font-medium text-bg transition-opacity hover:opacity-85 sm:flex"
            >
              Let's talk
            </a>

            <button
              type="button"
              onClick={() => setIsOpen((v) => !v)}
              aria-label={isOpen ? "Close menu" : "Open menu"}
              aria-expanded={isOpen}
              className={`${iconBtn} lg:hidden`}
            >
              {isOpen ? <X size={19} /> : <Menu size={19} />}
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 flex flex-col bg-bg/95 px-6 pb-8 pt-24 backdrop-blur-xl lg:hidden"
          >
            <ul className="flex flex-col">
              {[...sectionLinks, { name: "Contact", id: "contact" }].map(
                (item, index) => (
                  <motion.li
                    key={item.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.04 + index * 0.04 }}
                  >
                    <a
                      href={`#${item.id}`}
                      onClick={() => setIsOpen(false)}
                      className="flex items-baseline gap-4 border-b border-line py-4 font-Technical text-[28px] font-semibold tracking-tight text-fg"
                    >
                      <span className="w-6 text-xs font-medium tabular-nums text-subtle">
                        0{index + 1}
                      </span>
                      {item.name}
                    </a>
                  </motion.li>
                ),
              )}
            </ul>

            <div className="mt-auto grid grid-cols-2 gap-3">
              <a
                href={RESUME_URL || "#contact"}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-12 items-center justify-center gap-1.5 rounded-full border border-line-strong text-sm font-medium text-fg"
              >
                Resume <ArrowUpRight size={15} />
              </a>
              <a
                href={`mailto:${profile.email}`}
                onClick={() => setIsOpen(false)}
                className="flex h-12 items-center justify-center rounded-full bg-fg text-sm font-medium text-bg"
              >
                Email me
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navigation;
