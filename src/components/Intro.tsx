import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

const COMMAND = './deploy.sh --env production';
const STEPS = [
  ['checkout', 'main'],
  ['build', 'docker image'],
  ['deploy', 'aws'],
  ['health', '200 OK'],
] as const;

// Timeline, in ms from mount.
const TYPE_MS = 24;
const STEP_MS = 240;
const TYPE_END = COMMAND.length * TYPE_MS + 200;
const WELCOME_AT = TYPE_END + STEPS.length * STEP_MS + 150;
const DONE_AT = WELCOME_AT + 950;

const ease = [0.22, 1, 0.36, 1] as const;

const Cursor = () => (
  <span className="ml-0.5 inline-block h-[1.05em] w-[0.55em] translate-y-[0.2em] bg-white/70" />
);

/*
  The welcome screen shown on every page load: a deploy command types out,
  its stages tick off, "Welcome" rises in, and then the whole screen slides
  up to uncover the hero. About three seconds; Skip or Escape ends it early.
  App leaves it out entirely when the visitor prefers reduced motion.
*/
const Intro = ({ onDone }: { onDone: () => void }) => {
  const [typed, setTyped] = useState(0);
  const [steps, setSteps] = useState(0);
  const [welcome, setWelcome] = useState(false);

  useEffect(() => {
    const timers: number[] = [];
    const at = (ms: number, fn: () => void) => timers.push(window.setTimeout(fn, ms));
    for (let i = 1; i <= COMMAND.length; i++) at(i * TYPE_MS, () => setTyped(i));
    STEPS.forEach((_, i) => at(TYPE_END + (i + 1) * STEP_MS, () => setSteps(i + 1)));
    at(WELCOME_AT, () => setWelcome(true));
    at(DONE_AT, onDone);

    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onDone();
    window.addEventListener('keydown', onKey);

    // Hold the page still underneath until the intro has gone.
    const root = document.documentElement;
    const { overflow } = root.style;
    root.style.overflow = 'hidden';

    return () => {
      timers.forEach((t) => window.clearTimeout(t));
      window.removeEventListener('keydown', onKey);
      root.style.overflow = overflow;
    };
  }, [onDone]);

  return (
    <motion.div
      className="on-ink fixed inset-0 z-[100] flex flex-col"
      exit={{ y: '-100%' }}
      transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
    >
      <div className="blueprint-grid pointer-events-none absolute inset-0" aria-hidden="true" />

      <div aria-hidden="true" className="relative flex flex-1 items-center justify-center px-6">
        <div className="w-full max-w-xl">
          <div className="font-mono text-sm leading-[1.9] sm:text-[0.9375rem]">
            <p className="whitespace-pre-wrap break-all">
              <span className="text-signal-bright">vishnu@portfolio</span>
              <span className="text-white/40">:~$ </span>
              <span className="text-white">{COMMAND.slice(0, typed)}</span>
              {typed < COMMAND.length && <Cursor />}
            </p>
            {STEPS.map(([stage, detail], i) => (
              <p
                key={stage}
                className={`flex items-center gap-3 transition-opacity duration-200 ${i < steps ? 'opacity-100' : 'opacity-0'}`}
              >
                <Check size={14} strokeWidth={3} className="shrink-0 text-signal-bright" />
                <span className="w-20 text-accent-bright">{stage}</span>
                <span className="text-white/70">{detail}</span>
              </p>
            ))}
          </div>

          <motion.div
            className="mt-10"
            initial={{ opacity: 0, y: 18 }}
            animate={welcome ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.6, ease }}
          >
            <p className="type-display text-white">Welcome</p>
            <p className="mt-4 text-lg text-white/70">
              to the portfolio of <span className="font-semibold text-white">Vishnu J</span>, AWS DevOps Engineer.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Runs the full length of the intro. */}
      <motion.div
        aria-hidden="true"
        className="relative h-0.5 origin-left bg-signal-bright"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: DONE_AT / 1000, ease: 'linear' }}
      />

      <button
        type="button"
        onClick={onDone}
        className="glass absolute bottom-6 right-6 rounded-full border border-white/15 px-4 py-2 text-sm font-semibold text-white/85 transition-colors hover:border-white/35 hover:text-white"
      >
        Skip intro
      </button>
    </motion.div>
  );
};

export default Intro;
