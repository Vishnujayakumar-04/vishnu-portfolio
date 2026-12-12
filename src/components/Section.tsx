import type { ReactNode } from 'react';
import { motion } from 'framer-motion';

interface SectionProps {
  id: string;
  title: string;
  /** One or two short sentences beside the title. */
  lead?: string;
  /** Lay the faint blueprint grid behind the section, like a diagram canvas. */
  grid?: boolean;
  children: ReactNode;
}

const ease = [0.22, 1, 0.36, 1] as const;

/*
  Every section below the hero shares the hero's navy. A thin rule runs
  across the top; the title sits on the left with a short lead on the right,
  and the content gets the full width underneath.

  When a section scrolls in, its rule draws across from the left and the
  title rises into place. The section itself is what's watched, so the
  trigger never depends on an element that starts with no size.
*/
const Section = ({ id, title, lead, grid = false, children }: SectionProps) => (
  <motion.section
    id={id}
    aria-labelledby={`${id}-title`}
    className="on-ink relative isolate"
    initial="hidden"
    whileInView="shown"
    viewport={{ once: true, amount: 0.08 }}
  >
    {grid && <div className="blueprint-grid pointer-events-none absolute inset-0 -z-10" aria-hidden="true" />}
    <div className="mx-auto max-w-6xl px-5 pb-20 sm:px-8 sm:pb-24">
      <motion.div
        aria-hidden="true"
        className="h-px origin-left bg-white/15"
        variants={{ hidden: { scaleX: 0 }, shown: { scaleX: 1 } }}
        transition={{ duration: 1.1, ease }}
      />
      <motion.div
        className="mt-16 flex flex-col gap-4 sm:mt-20 lg:flex-row lg:items-end lg:justify-between lg:gap-16"
        variants={{ hidden: { opacity: 0, y: 24 }, shown: { opacity: 1, y: 0 } }}
        transition={{ duration: 0.8, delay: 0.15, ease }}
      >
        <h2 id={`${id}-title`} className="type-title text-white">
          {title}
        </h2>
        {lead && <p className="max-w-[44ch] text-balance text-lg text-white/60 lg:pb-1.5 lg:text-right">{lead}</p>}
      </motion.div>
      <div className="mt-12 sm:mt-14">{children}</div>
    </div>
  </motion.section>
);

export default Section;
