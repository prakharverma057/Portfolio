import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

/**
 * "Who I am" Venn.
 * Product and Leadership are the two primary circles (top, full size);
 * Technology sits beneath them as a slightly smaller, quieter supporting
 * circle. Each overlap is a role I play; the centre is me.
 */

type CircleId = "product" | "leadership" | "technology";
type ZoneId = CircleId | "strategist" | "builder" | "mentor" | "core";

const CIRCLES: Record<
  CircleId,
  {
    cx: number;
    cy: number;
    r: number;
    color: string;
    name: string;
    verb: string;
    weight: number; // visual emphasis 0–1
  }
> = {
  product: { cx: 190, cy: 180, r: 148, color: "#6366f1", name: "Product", verb: "I shape", weight: 1 },
  leadership: { cx: 330, cy: 180, r: 148, color: "#f59e0b", name: "Leadership", verb: "I lead", weight: 1 },
  technology: { cx: 260, cy: 300, r: 132, color: "#14b8a6", name: "Technology", verb: "I prototype", weight: 0.65 },
};
const IDS = Object.keys(CIRCLES) as CircleId[];
const CENTER = { x: 260, y: 222 };

interface Zone {
  id: ZoneId;
  circles: CircleId[];
  title: string;
  kicker: string;
  body: string;
  skills: string[];
  x: number;
  y: number;
}

const ZONES: Zone[] = [
  {
    id: "core",
    circles: ["product", "leadership", "technology"],
    title: "Product builder",
    kicker: "Where all three meet",
    body: "I understand the people, set the direction and rally a team around it — with enough technical depth to make every trade-off a sharp one.",
    skills: ["Problem framing", "0 → 1 products", "Systems thinking"],
    x: CENTER.x,
    y: CENTER.y,
  },
  {
    id: "product",
    circles: ["product"],
    title: "Product",
    kicker: "Understand the problem",
    body: "Curiosity about people and markets. I start with psychology, research and business context before deciding what's worth building.",
    skills: ["User research", "Strategy & vision", "Business acumen", "Psychology"],
    x: 128,
    y: 140,
  },
  {
    id: "strategist",
    circles: ["product", "leadership"],
    title: "Strategist",
    kicker: "Product × Leadership",
    body: "Setting direction and getting people behind it — turning insight into a roadmap a whole team can rally around.",
    skills: ["Roadmapping", "Prioritisation", "Stakeholder alignment"],
    x: 260,
    y: 120,
  },
  {
    id: "leadership",
    circles: ["leadership"],
    title: "Leadership",
    kicker: "Bring people along",
    body: "Leading volunteer teams and 15,000-person events taught me to stay calm under pressure, align people and own the outcome.",
    skills: ["Team management", "Event operations", "Ownership", "Communication"],
    x: 392,
    y: 140,
  },
  {
    id: "mentor",
    circles: ["leadership", "technology"],
    title: "Mentor",
    kicker: "Leadership × Technology",
    body: "From teaching physics to guiding interns — I make complex ideas simple enough for a team to run with.",
    skills: ["Teaching", "Coaching", "Clear communication"],
    x: 336,
    y: 282,
  },
  {
    id: "technology",
    circles: ["technology"],
    title: "Technology",
    kicker: "Technical fluency",
    body: "Hands-on with modern web tools — I can prototype an idea myself and speak the same language as the engineers building it.",
    skills: ["Rapid prototyping", "AI & LLM tools", "Technical trade-offs"],
    x: 260,
    y: 380,
  },
  {
    id: "builder",
    circles: ["technology", "product"],
    title: "Builder",
    kicker: "Technology × Product",
    body: "Ideas don't wait for a handoff. I can turn a concept into a working prototype to test it with real users, fast.",
    skills: ["Prototyping", "Validation", "MVP scoping"],
    x: 184,
    y: 282,
  },
];

const CYCLE = ZONES.map((z) => z.id);

export default function VennDiagram() {
  const [active, setActive] = useState<ZoneId>("core");
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => {
      setActive((cur) => CYCLE[(CYCLE.indexOf(cur) + 1) % CYCLE.length]);
    }, 3200);
    return () => clearInterval(t);
  }, [paused]);

  const zone = ZONES.find((z) => z.id === active)!;
  const select = (id: ZoneId) => {
    setPaused(true);
    setActive(id);
  };

  const P = CIRCLES.product;
  const L = CIRCLES.leadership;
  const T = CIRCLES.technology;

  return (
    <div className="mx-auto flex w-full max-w-[480px] flex-col gap-4">
      <svg
        viewBox="0 0 520 460"
        className="w-full select-none overflow-visible"
        role="group"
        aria-label="Venn diagram of Product, Leadership and Technology"
      >
        <defs>
          {IDS.map((id) => {
            const c = CIRCLES[id];
            return (
              <clipPath id={`clip-${id}`} key={id}>
                <circle cx={c.cx} cy={c.cy} r={c.r} />
              </clipPath>
            );
          })}
          {/* Product ∩ Leadership, used to carve out the centre */}
          <clipPath id="clip-pl">
            <circle cx={L.cx} cy={L.cy} r={L.r} clipPath="url(#clip-product)" />
          </clipPath>
          {IDS.map((id) => {
            const c = CIRCLES[id];
            return (
              <radialGradient key={`g-${id}`} id={`grad-${id}`} cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor={c.color} stopOpacity="0.02" />
                <stop offset="100%" stopColor={c.color} stopOpacity={0.14 * c.weight} />
              </radialGradient>
            );
          })}
        </defs>

        {/* Base circles */}
        {IDS.map((id, i) => {
          const c = CIRCLES[id];
          const on = zone.circles.includes(id);
          return (
            <motion.circle
              key={id}
              cx={c.cx}
              cy={c.cy}
              r={c.r}
              fill={`url(#grad-${id})`}
              stroke={c.color}
              strokeDasharray={c.weight < 1 ? "3 4" : undefined}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{
                opacity: 1,
                scale: 1,
                strokeOpacity: on ? 0.9 : 0.35 * c.weight,
                strokeWidth: on ? 1.5 : 1,
              }}
              transition={{ duration: 0.8, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: `${c.cx}px ${c.cy}px` }}
            />
          );
        })}

        {/* Active region highlight */}
        <AnimatePresence>
          <motion.g
            key={zone.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="pointer-events-none"
          >
            {zone.circles.length === 1 && (
              <circle
                cx={CIRCLES[zone.circles[0]].cx}
                cy={CIRCLES[zone.circles[0]].cy}
                r={CIRCLES[zone.circles[0]].r}
                fill={CIRCLES[zone.circles[0]].color}
                fillOpacity={0.1}
              />
            )}
            {zone.circles.length === 2 && (
              <circle
                cx={CIRCLES[zone.circles[1]].cx}
                cy={CIRCLES[zone.circles[1]].cy}
                r={CIRCLES[zone.circles[1]].r}
                clipPath={`url(#clip-${zone.circles[0]})`}
                className="fill-fg"
                fillOpacity={0.08}
              />
            )}
            {zone.circles.length === 3 && (
              <circle
                cx={T.cx}
                cy={T.cy}
                r={T.r}
                clipPath="url(#clip-pl)"
                className="fill-fg"
                fillOpacity={0.09}
              />
            )}
          </motion.g>
        </AnimatePresence>

        {/* Circle names */}
        {IDS.map((id) => {
          const z = ZONES.find((zz) => zz.id === id)!;
          const c = CIRCLES[id];
          const primary = c.weight === 1;
          return (
            <g key={`name-${id}`} className="pointer-events-none">
              <text
                x={z.x}
                y={z.y - 4}
                textAnchor="middle"
                className={`font-Technical ${primary ? "fill-fg" : "fill-muted"}`}
                style={{
                  fontSize: primary ? 20 : 16,
                  fontWeight: 600,
                  letterSpacing: "-0.01em",
                }}
              >
                {c.name}
              </text>
              <text
                x={z.x}
                y={z.y + (primary ? 16 : 14)}
                textAnchor="middle"
                style={{ fontSize: primary ? 12.5 : 11.5, fill: c.color, fontWeight: 500 }}
              >
                {c.verb}
              </text>
            </g>
          );
        })}

        {/* Overlap roles */}
        {ZONES.filter((z) => z.circles.length === 2).map((z) => (
          <text
            key={`role-${z.id}`}
            x={z.x}
            y={z.y + 5}
            textAnchor="middle"
            className={`pointer-events-none transition-colors duration-300 ${
              active === z.id ? "fill-fg" : "fill-muted"
            }`}
            style={{ fontSize: z.id === "strategist" ? 15 : 13.5, fontWeight: z.id === "strategist" ? 600 : 500 }}
          >
            {z.title}
          </text>
        ))}

        {/* Centre — me */}
        <g className="pointer-events-none">
          <motion.circle
            cx={CENTER.x}
            cy={CENTER.y}
            r={30}
            className="fill-accent"
            initial={{ opacity: 0.35, scale: 1 }}
            animate={{ opacity: [0.35, 0], scale: [1, 1.6] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: "easeOut" }}
            style={{ transformOrigin: `${CENTER.x}px ${CENTER.y}px` }}
          />
          <circle cx={CENTER.x} cy={CENTER.y} r={30} className="fill-fg" />
          <text
            x={CENTER.x}
            y={CENTER.y + 5}
            textAnchor="middle"
            className="fill-bg font-Technical"
            style={{ fontSize: 15, fontWeight: 700 }}
          >
            Me
          </text>
        </g>

        {/* Hit areas */}
        {ZONES.map((z) => (
          <circle
            key={`hit-${z.id}`}
            cx={z.x}
            cy={z.y}
            r={z.id === "core" ? 34 : z.circles.length === 2 ? 36 : 52}
            fill="transparent"
            role="button"
            tabIndex={0}
            aria-label={`${z.title}: ${z.kicker}`}
            aria-pressed={active === z.id}
            className="cursor-pointer outline-none"
            onMouseEnter={() => select(z.id)}
            onFocus={() => select(z.id)}
            onClick={() => select(z.id)}
          />
        ))}
      </svg>

      {/* Caption */}
      <div className="card relative min-h-[172px] overflow-hidden p-5" aria-live="polite">
        <AnimatePresence mode="wait">
          <motion.div
            key={zone.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.25 }}
            className="space-y-3"
          >
            <div className="flex items-center gap-2">
              <span className="flex -space-x-1">
                {zone.circles.map((id) => (
                  <span
                    key={id}
                    className="h-2.5 w-2.5 rounded-full ring-2 ring-[var(--surface)]"
                    style={{ background: CIRCLES[id].color }}
                  />
                ))}
              </span>
              <span className="text-xs font-medium text-subtle">{zone.kicker}</span>
            </div>
            <h3 className="font-Technical text-lg font-semibold tracking-tight text-fg">
              {zone.title}
            </h3>
            <p className="text-sm leading-relaxed text-muted">{zone.body}</p>
            <ul className="flex flex-wrap gap-1.5 pt-1">
              {zone.skills.map((s) => (
                <li
                  key={s}
                  className="rounded-full border border-line px-2.5 py-0.5 text-xs text-muted"
                >
                  {s}
                </li>
              ))}
            </ul>
          </motion.div>
        </AnimatePresence>

        <div className="absolute right-5 top-6 flex gap-1">
          {CYCLE.map((id) => (
            <span
              key={id}
              className={`h-1 rounded-full transition-all duration-300 ${
                id === active ? "w-4 bg-fg" : "w-1 bg-line-strong"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
