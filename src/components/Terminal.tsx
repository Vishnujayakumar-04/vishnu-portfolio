import { useEffect, useRef, useState, type ReactNode } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';

interface TerminalProps {
  /** Shown in the title bar. */
  title: string;
  command: string;
  /** Output lines, already coloured. */
  lines: ReactNode[];
  /** What the output says, for screen readers (the drawn terminal is hidden from them). */
  srText: ReactNode;
}

const TYPE_MS = 45;
const LINE_MS = 70;

const Prompt = () => (
  <>
    <span className="text-signal-bright">vishnu@portfolio</span>
    <span className="text-white/40">:~$ </span>
  </>
);

/*
  A terminal window that types its command once when it scrolls into view,
  then prints the output a line at a time. Every line is laid out from the
  start (just transparent), so nothing below jumps as it fills in.
*/
const Terminal = ({ title, command, lines, srText }: TerminalProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const reduce = useReducedMotion();
  const [typed, setTyped] = useState(0);
  const [printed, setPrinted] = useState(0);

  useEffect(() => {
    if (!inView || reduce) return;
    let chars = 0;
    let count = 0;
    let printer: number | undefined;
    const typer = window.setInterval(() => {
      chars += 1;
      setTyped(chars);
      if (chars < command.length) return;
      window.clearInterval(typer);
      printer = window.setInterval(() => {
        count += 1;
        setPrinted(count);
        if (count >= lines.length) window.clearInterval(printer);
      }, LINE_MS);
    }, TYPE_MS);
    return () => {
      window.clearInterval(typer);
      window.clearInterval(printer);
    };
  }, [inView, reduce, command.length, lines.length]);

  const shownChars = reduce ? command.length : typed;
  const shownLines = reduce ? lines.length : printed;
  const done = shownLines >= lines.length;

  return (
    <div
      ref={ref}
      className="overflow-hidden rounded-2xl border border-white/10 bg-[#0a1124] shadow-[0_30px_60px_-30px_rgba(0,0,0,0.8)]"
    >
      <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3" aria-hidden="true">
        <span className="size-2.5 rounded-full bg-white/15" />
        <span className="size-2.5 rounded-full bg-white/15" />
        <span className="size-2.5 rounded-full bg-white/15" />
        <span className="ml-3 font-mono text-xs text-white/45">{title}</span>
      </div>

      <div className="sr-only">{srText}</div>
      <div aria-hidden="true" className="overflow-x-auto p-5 font-mono text-[0.8125rem] leading-[1.75] sm:p-6 sm:text-sm">
        <p className="whitespace-pre">
          <Prompt />
          <span className="text-white">{command.slice(0, shownChars)}</span>
          {shownChars < command.length && <span className="inline-block h-[1.1em] w-[0.6em] translate-y-[0.2em] bg-white/70" />}
        </p>
        {lines.map((line, i) => (
          <p key={i} className={`whitespace-pre transition-opacity duration-200 ${i < shownLines ? 'opacity-100' : 'opacity-0'}`}>
            {line}
          </p>
        ))}
        <p className={`whitespace-pre ${done ? 'opacity-100' : 'opacity-0'}`}>
          <Prompt />
          <span className="inline-block h-[1.1em] w-[0.6em] translate-y-[0.2em] animate-blink bg-white/70 motion-reduce:animate-none" />
        </p>
      </div>
    </div>
  );
};

export default Terminal;
