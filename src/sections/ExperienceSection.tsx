import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Check } from 'lucide-react';
import Section from '../components/Section';
import Reveal from '../components/Reveal';
import { roles } from '../data/experience';

/*
  Roles as a deployment history, newest first. The current role is
  "Running"; earlier ones are "Completed". The rail fills in green as you
  scroll down it. Rail centre: 11px from the left.
*/
const ExperienceSection = () => {
  const list = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: list, offset: ['start 75%', 'end 60%'] });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

  return (
    <Section id="experience" title="Experience" lead="Where I've worked, newest first.">
      <ol ref={list} className="relative space-y-8">
        <span aria-hidden="true" className="absolute bottom-4 left-[10px] top-4 w-0.5 overflow-hidden rounded-full bg-white/10">
          <motion.span className="block size-full origin-top bg-signal-bright/80" style={{ scaleY: fill }} />
        </span>

        {roles.map((role) => (
          <li key={role.title} className="relative pl-10 sm:pl-14">
            <span
              aria-hidden="true"
              className={`absolute left-0 top-7 grid size-[22px] place-items-center rounded-full border-2 bg-ink-deep ${
                role.current ? 'border-signal-bright' : 'border-white/25 text-white/60'
              }`}
            >
              {role.current ? (
                <span className="relative flex size-2">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-signal-bright opacity-60 motion-reduce:animate-none" />
                  <span className="relative inline-flex size-2 rounded-full bg-signal-bright" />
                </span>
              ) : (
                <Check size={12} strokeWidth={3} />
              )}
            </span>

            <Reveal>
              <article className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-colors duration-300 hover:border-white/20 sm:p-8">
                <header className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
                  <div>
                    <h3 className="text-xl font-bold text-white sm:text-[1.375rem]">{role.title}</h3>
                    <p className="mt-1 font-semibold text-accent-bright">
                      {role.company}
                      <span className="font-normal text-white/55">, {role.location}</span>
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-3 sm:flex-col sm:items-end sm:gap-2">
                    {role.current ? (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-signal-bright/40 bg-signal-bright/10 px-2.5 py-0.5 font-mono text-xs font-semibold text-signal-bright">
                        <span className="size-1.5 rounded-full bg-signal-bright" aria-hidden="true" />
                        Running
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-2.5 py-0.5 font-mono text-xs font-semibold text-white/60">
                        <Check size={12} strokeWidth={3} aria-hidden="true" />
                        Completed
                      </span>
                    )}
                    <p className="font-mono text-sm text-white/55">
                      <time dateTime={role.start}>{role.dates}</time>
                    </p>
                  </div>
                </header>

                <ul className="mt-6 space-y-2.5 text-white/75">
                  {role.points.map((point) => (
                    <li
                      key={point}
                      className="relative pl-6 before:absolute before:left-0 before:top-[0.8em] before:h-px before:w-3 before:bg-white/35"
                    >
                      {point}
                    </li>
                  ))}
                </ul>

                {role.tags && (
                  <ul className="mt-6 flex flex-wrap gap-2 border-t border-white/10 pt-5" aria-label="Tools used">
                    {role.tags.map((tag) => (
                      <li key={tag} className="rounded-md bg-white/[0.06] px-2.5 py-1 font-mono text-xs text-white/75">
                        {tag}
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
};

export default ExperienceSection;
