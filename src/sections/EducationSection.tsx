import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import Section from '../components/Section';
import Reveal from '../components/Reveal';
import { certifications, education, type Certification } from '../data/certifications';

const Lightbox = ({ cert, onClose }: { cert: Certification; onClose: () => void }) => {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const { overflow } = document.body.style;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      // Only one focusable control in the dialog: keep Tab on it.
      if (e.key === 'Tab') {
        e.preventDefault();
        closeRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = overflow;
      previouslyFocused?.focus();
    };
  }, [onClose]);

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={`${cert.title} certificate`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      onClick={onClose}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-ink/85 p-4 backdrop-blur-sm sm:p-10"
    >
      <motion.figure
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.97 }}
        transition={{ duration: 0.22, ease: 'easeOut' }}
        onClick={(e) => e.stopPropagation()}
        className="flex max-h-full max-w-4xl flex-col"
      >
        <img src={cert.image} alt={`${cert.title} certificate`} className="max-h-[78vh] w-auto rounded-xl bg-canvas object-contain" />
        <figcaption className="mt-4 text-canvas">
          <span className="font-semibold">{cert.title}</span>
          {cert.issuer && <span className="block text-sm text-canvas/70">{cert.issuer}</span>}
        </figcaption>
      </motion.figure>
      <button
        ref={closeRef}
        type="button"
        onClick={onClose}
        aria-label="Close certificate"
        className="absolute right-4 top-4 rounded-full bg-canvas/10 p-2.5 text-canvas transition-colors hover:bg-canvas/20 focus-visible:outline-canvas"
      >
        <X size={22} />
      </button>
    </motion.div>
  );
};

const rowClass =
  'grid gap-1.5 border-b border-white/10 py-6 first:pt-0 last:border-b-0 last:pb-0 sm:grid-cols-[8rem_minmax(0,1fr)] sm:gap-6';

const EducationSection = () => {
  const [selected, setSelected] = useState<Certification | null>(null);
  const close = useCallback(() => setSelected(null), []);

  return (
    <Section id="education" title="Education" lead="Degrees and certifications.">
      <div className="grid gap-14 lg:grid-cols-2 lg:gap-12">
        <Reveal className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 sm:p-8">
          <h3 className="mb-6 font-mono text-sm font-semibold text-white/55">Degrees</h3>
          <ul>
            {education.map((item) => (
              <li key={item.degree} className={rowClass}>
                <p className="font-mono text-sm text-white/55 sm:pt-1">{item.dates}</p>
                <div>
                  <p className="text-lg font-bold text-white">{item.degree}</p>
                  <p className="mt-0.5 text-white/70">{item.school}</p>
                  <p className="mt-1 text-sm text-white/55">{item.grade}</p>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.1} className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 sm:p-8">
          <h3 className="mb-6 font-mono text-sm font-semibold text-white/55">Certifications</h3>
          <ul>
            {certifications.map((cert) => (
              <li key={cert.title} className={rowClass}>
                <p className="font-mono text-sm text-white/55 sm:pt-1">{cert.dates}</p>
                <div>
                  <p className="text-lg font-bold text-white">{cert.title}</p>
                  {cert.issuer && <p className="mt-0.5 text-white/70">{cert.issuer}</p>}
                  <p className="mt-1 text-sm text-white/55">{cert.detail}</p>
                  {cert.image && (
                    <button
                      type="button"
                      onClick={() => setSelected(cert)}
                      className="mt-3 text-sm font-semibold text-white underline decoration-white/30 decoration-1 underline-offset-4 transition-colors hover:decoration-signal-bright"
                    >
                      View certificate
                    </button>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>

      <AnimatePresence>{selected && <Lightbox key={selected.title} cert={selected} onClose={close} />}</AnimatePresence>
    </Section>
  );
};

export default EducationSection;
