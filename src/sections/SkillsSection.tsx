import { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';
import { Check, GitBranch, RotateCcw } from 'lucide-react';
import Section from '../components/Section';
import ToolLogo from '../components/ToolLogo';
import { pipeline } from '../data/skills';

type Status = 'pending' | 'running' | 'passed';

/** How long each stage "runs" in the animation, in ms. */
const STAGE_MS = 700;
const LAST = pipeline.length;

const statusBadge: Record<'idle' | 'running' | 'passed', { label: string; className: string }> = {
  idle: { label: 'pending', className: 'border-white/20 text-white/60' },
  running: { label: 'running', className: 'border-accent-bright/40 bg-accent-bright/10 text-accent-bright' },
  passed: { label: 'passed', className: 'border-signal-bright/40 bg-signal-bright/10 text-signal-bright' },
};

const StageNode = ({ status, index }: { status: Status; index: number }) => (
  <span
    aria-hidden="true"
    className={`relative z-10 grid size-7 shrink-0 place-items-center rounded-full border-2 bg-ink-deep font-mono text-xs font-semibold transition-colors duration-300 ${
      status === 'passed'
        ? 'border-signal-bright bg-signal-bright text-ink-deep'
        : status === 'running'
          ? 'border-accent-bright text-accent-bright'
          : 'border-white/20 text-white/45'
    }`}
  >
    {status === 'passed' ? (
      <Check size={15} strokeWidth={3} />
    ) : status === 'running' ? (
      <span className="size-3.5 animate-spin rounded-full border-2 border-accent-bright/25 border-t-accent-bright" />
    ) : (
      index + 1
    )}
  </span>
);

/*
  The skills, drawn as a CI/CD pipeline: one stage per column, each tool a
  job in its stage. When the pipeline scrolls into view it "runs" once:
  stages go from pending to running to passed, left to right, and the
  connectors fill in green. "Run again" replays it. The tool lists are
  readable at every point, and under reduced motion the run is skipped.
*/
const SkillsSection = () => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const reduce = useReducedMotion();
  const [runId, setRunId] = useState(0);
  // The stage that's running: -1 before the run starts, LAST once every stage has passed.
  const [active, setActive] = useState(-1);

  useEffect(() => {
    if (!inView || reduce) return;
    let next = 0;
    const timer = window.setInterval(() => {
      setActive(next);
      next += 1;
      if (next > LAST) window.clearInterval(timer);
    }, STAGE_MS);
    return () => window.clearInterval(timer);
  }, [inView, reduce, runId]);

  const current = reduce ? LAST : active;
  const state = current >= LAST ? 'passed' : current < 0 ? 'idle' : 'running';
  const statusOf = (i: number): Status => (i < current ? 'passed' : i === current ? 'running' : 'pending');
  const badge = statusBadge[state];

  const rerun = () => {
    setActive(-1);
    setRunId((id) => id + 1);
  };

  return (
    <Section id="skills" title="Skills" lead="My toolchain, laid out as the pipeline it supports." grid>
      <div ref={ref} className="overflow-hidden rounded-2xl border border-white/10 bg-ink-deep/85">
        {/* Run summary, like the header of a pipeline page. */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-5 py-3.5 sm:px-6">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-sm">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors duration-300 ${badge.className}`}
            >
              {state === 'passed' ? (
                <Check size={13} strokeWidth={3} aria-hidden="true" />
              ) : (
                <span className={`size-1.5 rounded-full bg-current ${state === 'running' ? 'animate-pulse' : ''}`} aria-hidden="true" />
              )}
              {badge.label}
            </span>
            <span className="inline-flex items-center gap-1.5 text-white/70">
              <GitBranch size={14} aria-hidden="true" />
              main
            </span>
            <span className="text-white/50">
              {state === 'running'
                ? `Running ${pipeline[current].name}, stage ${current + 1} of ${LAST}`
                : `${LAST} stages, ${pipeline.reduce((n, s) => n + s.tools.length, 0)} tools`}
            </span>
          </div>
          {!reduce && (
            <button
              type="button"
              onClick={rerun}
              disabled={state !== 'passed'}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 px-3 py-1.5 text-sm font-medium text-white/85 transition-colors hover:border-white hover:text-white disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-white/20"
            >
              <RotateCcw size={14} aria-hidden="true" />
              Run again
            </button>
          )}
        </div>

        <ol className="grid gap-0 p-5 sm:p-6 lg:grid-cols-6 lg:gap-4 lg:p-7">
          {pipeline.map((stage, i) => {
            const status = statusOf(i);
            const passed = status === 'passed';
            return (
              <li
                key={stage.name}
                className="relative grid grid-cols-[1.75rem_minmax(0,1fr)] gap-x-4 pb-9 last:pb-0 lg:block lg:pb-0"
              >
                {/* Connector to the next stage: down on phones, across on wide screens. */}
                {i < LAST - 1 && (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 left-[13px] top-7 w-0.5 overflow-hidden bg-white/10 lg:bottom-auto lg:left-7 lg:top-[13px] lg:h-0.5 lg:w-[calc(100%-0.75rem)]"
                  >
                    <span
                      className={`block size-full origin-top bg-signal-bright transition-transform duration-500 ease-out lg:origin-left ${
                        passed ? 'scale-100' : 'scale-y-0 lg:scale-x-0 lg:scale-y-100'
                      }`}
                    />
                  </span>
                )}

                <StageNode status={status} index={i} />

                <div className="lg:mt-5">
                  <h3 className="font-bold text-white">{stage.name}</h3>
                  <p className="mt-0.5 text-sm text-white/55 lg:min-h-10">{stage.summary}</p>
                  <ul className="mt-4 flex flex-wrap gap-2 lg:flex-col lg:items-start">
                    {stage.tools.map((tool, j) => (
                      <li
                        key={tool.name}
                        style={{ transitionDelay: status === 'running' ? `${j * 70}ms` : '0ms' }}
                        className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-[0.8125rem] font-medium transition-colors duration-300 ${
                          passed
                            ? 'border-signal-bright/30 bg-signal-bright/[0.07] text-white'
                            : status === 'running'
                              ? 'border-accent-bright/45 bg-accent-bright/[0.07] text-white'
                              : 'border-white/12 text-white/75'
                        }`}
                      >
                        {tool.logo ? (
                          <ToolLogo icon={tool.logo} className="size-3.5 shrink-0" />
                        ) : (
                          <span className="size-1.5 shrink-0 rounded-full bg-current opacity-60" aria-hidden="true" />
                        )}
                        {tool.name}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </Section>
  );
};

export default SkillsSection;
