import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { technologies } from "../const/skills";

// Same colours as the hero Venn, so the two read as one system
// Product & Leadership lead; Technology is a supporting toolkit.
const GROUPS = [
  { key: "Product", label: "Product", color: "#6366f1", blurb: "Understand the problem", primary: true },
  { key: "Leadership", label: "Leadership", color: "#f59e0b", blurb: "Bring people along", primary: true },
  { key: "Engineering", label: "Technology", color: "#14b8a6", blurb: "Technical fluency", primary: false },
] as const;

const FILTERS = ["All", ...GROUPS.map((g) => g.key)] as const;
type Filter = (typeof FILTERS)[number];

const groupOf = (category: string) =>
  GROUPS.find((g) => g.key === category) ?? GROUPS[0];

// Display order follows GROUPS, not the raw data order
const SKILLS = [...technologies].sort(
  (a, b) =>
    GROUPS.findIndex((g) => g.key === a.category) -
    GROUPS.findIndex((g) => g.key === b.category),
);

/**
 * Editorial skill index: every skill set as large type in one flowing line.
 * Filter pills dim what's out of scope; hovering / tapping a skill colours it
 * and reveals how I use it in the detail bar below.
 */
const SkillIndex = () => {
  const [filter, setFilter] = useState<Filter>("All");
  const [focused, setFocused] = useState<string>(SKILLS[0]?.name ?? "");

  const inScope = (category: string) => filter === "All" || filter === category;

  const pickFilter = (f: Filter) => {
    setFilter(f);
    const first = SKILLS.find((t) => f === "All" || t.category === f);
    if (first) setFocused(first.name);
  };

  if (SKILLS.length === 0) return null;
  const current = SKILLS.find((t) => t.name === focused) ?? SKILLS[0];
  const currentGroup = groupOf(current.category);
  const currentIndex = SKILLS.indexOf(current);

  return (
    <div>
      {/* Header row */}
      <div className="mb-10 flex flex-col gap-5 md:mb-12 md:flex-row md:items-end md:justify-between">
        <div>
          <h3 className="font-Technical text-xl font-semibold tracking-tight text-fg md:text-2xl">
            What I work with
          </h3>
          <p className="mt-1.5 text-sm text-subtle">
            Hover or tap a skill to see how I use it.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Filter skills"
          className="flex w-fit max-w-full gap-1 overflow-x-auto rounded-full [scrollbar-width:none] [&::-webkit-scrollbar]:hidden border border-line bg-surface p-1 shadow-[var(--shadow-card)]"
        >
          {FILTERS.map((f) => {
            const active = filter === f;
            const count =
              f === "All"
                ? SKILLS.length
                : SKILLS.filter((t) => t.category === f).length;
            const color = f === "All" ? undefined : groupOf(f).color;
            return (
              <button
                key={f}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => pickFilter(f)}
                className="relative shrink-0 rounded-full px-3.5 py-1.5 text-[13px] font-medium"
              >
                {active && (
                  <motion.span
                    layoutId="skill-filter"
                    className="absolute inset-0 rounded-full bg-fg"
                    transition={{ type: "spring", bounce: 0.15, duration: 0.45 }}
                  />
                )}
                <span
                  className={`relative z-10 flex items-center gap-1.5 transition-colors ${
                    active ? "text-bg" : "text-muted hover:text-fg"
                  }`}
                >
                  {color && (
                    <span
                      className="h-1.5 w-1.5 rounded-full"
                      style={{ background: color }}
                    />
                  )}
                  {f === "All" ? "All" : groupOf(f).label}
                  <span className="tabular-nums opacity-50">{count}</span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* The index */}
      <ul className="flex flex-wrap items-baseline gap-x-3 gap-y-2 md:gap-x-5">
        {SKILLS.map((tech, i) => {
          const scoped = inScope(tech.category);
          const isFocused = focused === tech.name && scoped;
          const group = groupOf(tech.category);
          const color = group.color;
          return (
            <li key={tech.name} className="flex items-center gap-3 md:gap-5">
              <button
                type="button"
                disabled={!scoped}
                onMouseEnter={() => setFocused(tech.name)}
                onFocus={() => setFocused(tech.name)}
                onClick={() => setFocused(tech.name)}
                aria-pressed={isFocused}
                className="group relative inline-flex items-start text-left disabled:cursor-default"
              >
                <sup className="mr-1.5 mt-2 hidden shrink-0 font-sans text-xs font-medium tabular-nums text-subtle sm:inline md:mt-3">
                  {String(i + 1).padStart(2, "0")}
                </sup>
                <span
                  className={`text-balance font-Technical font-semibold leading-[1.2] tracking-[-0.035em] transition-colors duration-300 ${
                    group.primary
                      ? "text-[1.75rem] sm:text-4xl md:text-[2.75rem]"
                      : "text-[1.4rem] sm:text-[1.75rem] md:text-[2.1rem]"
                  } ${
                    !scoped
                      ? "text-line-strong"
                      : isFocused
                        ? ""
                        : "text-fg/75 group-hover:text-fg"
                  }`}
                  style={isFocused ? { color } : undefined}
                >
                  {tech.name}
                </span>
                {/* underline */}
                <span
                  aria-hidden
                  className="absolute -bottom-0.5 left-0 right-0 h-[2px] sm:left-6 md:left-7 origin-left rounded-full transition-transform duration-300"
                  style={{
                    background: color,
                    transform: `scaleX(${isFocused ? 1 : 0})`,
                  }}
                />
              </button>
              {i < SKILLS.length - 1 && (
                <span
                  aria-hidden
                  className="font-Technical text-2xl font-light text-line-strong md:text-4xl"
                >
                  /
                </span>
              )}
            </li>
          );
        })}
      </ul>

      {/* Detail bar */}
      <div
        className="card mt-10 overflow-hidden md:mt-12"
        aria-live="polite"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={current.name}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="flex min-h-[96px] flex-col gap-3 p-5 md:flex-row md:items-center md:gap-8 md:p-6"
          >
            <div className="flex shrink-0 items-center gap-3 md:w-72">
              <span
                className="flex h-10 w-10 items-center justify-center rounded-xl"
                style={{ background: `${currentGroup.color}1f` }}
              >
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ background: currentGroup.color }}
                />
              </span>
              <div className="min-w-0">
                <p className="text-xs text-subtle">
                  {currentGroup.label} · {currentGroup.blurb}
                </p>
                <p className="truncate font-Technical text-lg font-semibold tracking-tight text-fg">
                  {current.name}
                </p>
              </div>
            </div>
            <p className="flex-1 text-[15px] leading-relaxed text-muted">
              {current.description}
            </p>
            <span className="hidden font-Technical text-[13px] tabular-nums text-subtle md:block">
              {String(currentIndex + 1).padStart(2, "0")} /{" "}
              {String(SKILLS.length).padStart(2, "0")}
            </span>
          </motion.div>
        </AnimatePresence>
        {/* category colour strip */}
        <div className="flex h-1">
          {GROUPS.map((g) => (
            <span
              key={g.key}
              className="flex-1 transition-opacity duration-300"
              style={{
                background: g.color,
                opacity: g.key === current.category ? 0.9 : 0.12,
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default SkillIndex;
