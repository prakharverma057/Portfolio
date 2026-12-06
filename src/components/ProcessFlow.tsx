import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Ear, Target, Users, Rocket, type LucideIcon } from "lucide-react";

interface Stage {
  title: string;
  summary: string;
  detail: string;
  practices: string[];
  outcome: string;
  Icon: LucideIcon;
}

const STAGES: Stage[] = [
  {
    title: "Listen",
    summary: "Start with people, not features.",
    detail:
      "I begin with conversations — users, stakeholders and the people closest to the problem. Interviews, observation and a bit of psychology help separate what people say from what they actually need, so we solve the right problem before spending anything on a solution.",
    practices: ["User interviews", "Stakeholder mapping", "Market & competitor scan"],
    outcome: "A sharp problem statement everyone agrees on.",
    Icon: Ear,
  },
  {
    title: "Frame",
    summary: "Turn insight into a clear bet.",
    detail:
      "Strategy is about choice. I translate findings into a focused bet — who it's for, why now, and what success looks like — then prioritise ruthlessly so the team spends its energy on what actually moves the needle.",
    practices: ["Opportunity sizing", "Prioritisation", "Success metrics"],
    outcome: "A roadmap with reasons, not just dates.",
    Icon: Target,
  },
  {
    title: "Align",
    summary: "Get the right people moving together.",
    detail:
      "Great plans fail without alignment. I bring business, design and engineering to the same table, set clear ownership and keep communication honest — the same muscle I built running 15,000-person events and leading volunteer teams.",
    practices: ["Stakeholder alignment", "Clear ownership", "Team rituals"],
    outcome: "One plan, owned by a team that believes in it.",
    Icon: Users,
  },
  {
    title: "Ship & learn",
    summary: "Deliver, measure, refine.",
    detail:
      "I stay close to delivery — technical fluency lets me unblock teams and make sharp trade-offs quickly. Once it's live, data and feedback decide what's next: double down, iterate, or let go.",
    practices: ["Launch planning", "Metrics & feedback loops", "Iteration"],
    outcome: "Outcomes, not just output.",
    Icon: Rocket,
  },
];

const ProcessFlow = () => {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setActive((a) => (a + 1) % STAGES.length), 5000);
    return () => clearInterval(t);
  }, [paused]);

  const select = (i: number) => {
    setPaused(true);
    setActive(i);
  };

  const stage = STAGES[active];
  const pct = (active / (STAGES.length - 1)) * 100;

  return (
    <div>
      {/* Stage selector with connecting track */}
      <div className="relative">
        {/* track — runs between first and last node centres */}
        <div
          aria-hidden
          className="absolute left-[12.5%] right-[12.5%] top-[19px] h-[2px] overflow-hidden rounded-full bg-line"
        >
          <motion.div
            className="h-full bg-accent"
            initial={false}
            animate={{ width: `${pct}%` }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          />
        </div>

        <ol role="tablist" aria-label="How I work" className="relative grid grid-cols-4">
          {STAGES.map((s, i) => {
            const isActive = i === active;
            const isDone = i < active;
            return (
              <li key={s.title} className="flex justify-center">
                <button
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => select(i)}
                  onMouseEnter={() => select(i)}
                  className="group flex w-full flex-col items-center px-1 text-center"
                >
                  <span
                    className={`relative flex h-10 w-10 items-center justify-center rounded-full border transition-all duration-300 ${
                      isActive
                        ? "border-accent bg-accent text-white shadow-[0_0_0_6px_var(--accent-soft)]"
                        : isDone
                          ? "border-accent bg-bg text-accent"
                          : "border-line-strong bg-bg text-subtle group-hover:text-fg"
                    }`}
                  >
                    <s.Icon size={17} strokeWidth={1.75} />
                  </span>
                  <span className="mt-4 font-Technical text-[11px] tabular-nums text-subtle">
                    0{i + 1}
                  </span>
                  <span
                    className={`mt-0.5 font-Technical text-sm font-semibold tracking-tight transition-colors sm:text-base ${
                      isActive ? "text-fg" : "text-muted group-hover:text-fg"
                    }`}
                  >
                    {s.title}
                  </span>
                  <span className="mt-1 hidden max-w-[14rem] text-[13px] leading-snug text-subtle md:block">
                    {s.summary}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>

      {/* Detail panel */}
      <div className="card relative mt-10 overflow-hidden" aria-live="polite">
        {/* auto-advance progress */}
        {!paused && (
          <motion.div
            key={`bar-${active}`}
            aria-hidden
            className="absolute inset-x-0 top-0 h-[2px] origin-left bg-accent/60"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 5, ease: "linear" }}
          />
        )}

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={stage.title}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="grid gap-8 p-6 md:grid-cols-[1.4fr_1fr] md:gap-12 md:p-10"
          >
            <div>
              <p className="font-Technical text-[13px] tabular-nums text-accent">
                Stage 0{active + 1} / 0{STAGES.length}
              </p>
              <h3 className="mt-2 font-Technical text-2xl font-semibold tracking-tight text-fg md:text-3xl">
                {stage.title}
                <span className="text-subtle"> — {stage.summary.replace(/\.$/, "").toLowerCase()}.</span>
              </h3>
              <p className="mt-4 text-[15px] leading-relaxed text-muted md:text-base">
                {stage.detail}
              </p>
            </div>

            <div className="flex flex-col gap-6 md:border-l md:border-line md:pl-10">
              <div>
                <p className="text-xs font-medium text-subtle">How</p>
                <ul className="mt-3 space-y-2.5">
                  {stage.practices.map((p) => (
                    <li key={p} className="flex items-center gap-3 text-sm text-fg">
                      <span className="h-1 w-1 rounded-full bg-accent" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-xl bg-accent-soft p-4">
                <p className="text-xs font-medium text-accent">Outcome</p>
                <p className="mt-1 font-Technical text-[15px] font-medium leading-snug text-fg">
                  {stage.outcome}
                </p>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};

export default ProcessFlow;
