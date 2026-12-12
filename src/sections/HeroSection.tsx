import { useEffect, useRef, useState, type PointerEvent } from 'react';
import {
  animate,
  motion,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowUpRight, Download, Mail } from 'lucide-react';
import NetworkCanvas from '../components/NetworkCanvas';
import { GithubMark, LinkedinMark } from '../components/BrandIcons';
import { RESUME_DOWNLOAD_NAME, RESUME_URL, profile } from '../data/profile';

const ease = [0.22, 1, 0.36, 1] as const;

const social = [
  { label: 'GitHub', href: profile.github, icon: <GithubMark className="size-[18px]" /> },
  { label: 'LinkedIn', href: profile.linkedin, icon: <LinkedinMark className="size-[18px]" /> },
  { label: 'Email', href: `mailto:${profile.email}`, icon: <Mail size={18} aria-hidden="true" /> },
];

/** Icon-and-name links with an underline that slides in on hover. */
const SocialLinks = () => (
  <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
    <p className="flex items-center gap-3 text-sm font-medium text-white/55">
      <span className="h-px w-10 bg-white/30" aria-hidden="true" />
      Find me on
    </p>
    <ul className="flex flex-wrap items-center gap-x-6 gap-y-3">
      {social.map(({ label, href, icon }) => {
        const external = href.startsWith('http');
        return (
          <li key={label}>
            <a
              href={href}
              {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              className="group inline-flex items-center gap-2 font-semibold text-white/85 transition-colors hover:text-white"
            >
              {icon}
              <span className="relative">
                {label}
                <span
                  aria-hidden="true"
                  className="absolute -bottom-1 left-0 h-0.5 w-full origin-left scale-x-0 rounded-full bg-signal-bright transition-transform duration-300 group-hover:scale-x-100"
                />
              </span>
              {external && (
                <ArrowUpRight
                  size={15}
                  aria-hidden="true"
                  className="text-white/45 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white"
                />
              )}
            </a>
          </li>
        );
      })}
    </ul>
  </div>
);

const spring = { stiffness: 140, damping: 18, mass: 0.6 };

/*
  The portrait as a 3D card. With a mouse it tilts towards the pointer and a
  glare follows it; the layers behind it (a colour plate and two dot grids)
  sit at different depths, so they shift against the photo as it turns.
  Without a mouse (phones) it sways gently on its own. Under reduced motion
  it stays flat and still.
*/
const Portrait = ({ ready }: { ready: boolean }) => {
  const reduce = useReducedMotion();
  const card = useRef<HTMLDivElement>(null);
  // The sway repaints the photo and its glare every frame, so it only runs while the portrait is on screen.
  const onScreen = useInView(card);
  const [pointerInside, setPointerInside] = useState(false);

  // Pointer position over the card, from -0.5 to 0.5 on each axis.
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const rotateY = useSpring(useTransform(px, [-0.5, 0.5], [-16, 16]), spring);
  const rotateX = useSpring(useTransform(py, [-0.5, 0.5], [13, -13]), spring);
  const glareX = useTransform(px, [-0.5, 0.5], ['10%', '90%']);
  const glareY = useTransform(py, [-0.5, 0.5], ['10%', '90%']);
  const glare = useMotionTemplate`radial-gradient(circle at ${glareX} ${glareY}, rgb(255 255 255 / 0.45), transparent 55%)`;

  // Idle sway while no mouse is over the card and it's in view.
  useEffect(() => {
    if (reduce || pointerInside || !onScreen) return;
    const swayX = animate(px, [-0.2, 0.2], { duration: 5, repeat: Infinity, repeatType: 'mirror', ease: 'easeInOut' });
    const swayY = animate(py, [0.12, -0.12], { duration: 6.5, repeat: Infinity, repeatType: 'mirror', ease: 'easeInOut' });
    return () => {
      swayX.stop();
      swayY.stop();
    };
  }, [reduce, pointerInside, onScreen, px, py]);

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (reduce || e.pointerType !== 'mouse' || !card.current) return;
    const r = card.current.getBoundingClientRect();
    px.set(Math.max(-0.5, Math.min(0.5, (e.clientX - r.left) / r.width - 0.5)));
    py.set(Math.max(-0.5, Math.min(0.5, (e.clientY - r.top) / r.height - 0.5)));
  };

  return (
    <motion.figure
      initial={{ opacity: 0, y: 16 }}
      animate={ready ? { opacity: 1, y: 0 } : undefined}
      transition={{ duration: 0.8, delay: 0.15, ease }}
      className="relative isolate mx-auto w-full max-w-[16rem] [perspective:1100px] sm:max-w-[19rem] lg:mr-0 lg:max-w-[22rem]"
      onPointerEnter={(e) => e.pointerType === 'mouse' && setPointerInside(true)}
      onPointerMove={onPointerMove}
      onPointerLeave={() => {
        setPointerInside(false);
        px.set(0);
        py.set(0);
      }}
    >
      <div aria-hidden="true" className="absolute -inset-6 -z-10 rounded-[3rem] bg-accent/40 blur-3xl" />

      <motion.div
        ref={card}
        style={reduce ? undefined : { rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className="relative"
      >
        {/* Depth layers behind the photo. */}
        <div
          aria-hidden="true"
          className="absolute inset-0 rounded-[2rem] bg-linear-to-br from-accent/80 to-signal/60 [transform:translateZ(-60px)_translate(18px,18px)]"
        />
        <div aria-hidden="true" className="dot-pattern absolute -bottom-8 -left-8 size-32 [transform:translateZ(-40px)] sm:size-40" />
        <div aria-hidden="true" className="dot-pattern absolute -right-8 -top-8 size-24 opacity-60 [transform:translateZ(-40px)] sm:size-28" />

        {/* The photo, in a thin blue-to-green frame, with a glare that follows the pointer. */}
        <div className="rounded-[2rem] bg-linear-to-br from-accent-bright/90 via-white/15 to-signal-bright/80 p-[3px] shadow-[0_30px_60px_-28px_rgba(0,0,0,0.85)] [transform:translateZ(0)]">
          <div className="relative overflow-hidden rounded-[calc(2rem-3px)] bg-canvas">
            <picture>
              <source srcSet="/assets/vishnu-portrait.webp" type="image/webp" />
              <img
                src="/assets/vishnu-portrait.jpg"
                alt="Vishnu J in a navy suit and tie"
                width={411}
                height={529}
                fetchPriority="high"
                className="block aspect-[411/529] w-full object-cover"
              />
            </picture>
            {!reduce && (
              <motion.div aria-hidden="true" className="pointer-events-none absolute inset-0 mix-blend-soft-light" style={{ background: glare }} />
            )}
          </div>
        </div>
      </motion.div>
    </motion.figure>
  );
};

/** `ready` holds the entrance back while the welcome screen is still covering the page. */
const HeroSection = ({ ready = true }: { ready?: boolean }) => (
  <section id="top" aria-label="Introduction" className="on-ink relative isolate overflow-hidden">
    <div className="blueprint-grid pointer-events-none absolute inset-0 -z-10" aria-hidden="true" />
    <NetworkCanvas className="network-fade -z-10" density={0.45} />
    <div
      className="pointer-events-none absolute -right-40 -top-40 -z-10 size-[38rem] rounded-full bg-accent/20 blur-[130px]"
      aria-hidden="true"
    />

    <div className="mx-auto grid max-w-6xl items-center gap-16 px-5 pb-20 pt-14 sm:px-8 md:pb-24 md:pt-20 lg:grid-cols-[1.25fr_1fr] lg:pb-28 lg:pt-24">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={ready ? { opacity: 1, y: 0 } : undefined}
        transition={{ duration: 0.7, ease }}
      >
        <p className="text-xl font-medium text-white/75">Hi, I&apos;m</p>
        <h1 className="type-display mt-1 text-white">{profile.name}</h1>
        <p className="mt-4 text-2xl font-bold tracking-tight text-accent-bright sm:text-[1.875rem]">{profile.title}</p>
        <p className="mt-6 max-w-[34rem] text-lg leading-relaxed text-white/72">
          I deploy and look after applications on AWS, automate releases with CI/CD, and keep systems secure and
          monitored. Currently a DevOps Engineer Intern at Lex Carta, Chennai.
        </p>

        <div className="mt-9 flex flex-wrap items-center gap-3">
          <a
            href={RESUME_URL}
            download={RESUME_DOWNLOAD_NAME}
            className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3 font-semibold text-ink transition-[background-color,transform] hover:-translate-y-0.5 hover:bg-white/90"
          >
            <Download size={18} strokeWidth={2.25} aria-hidden="true" />
            Download resume
          </a>
          <a
            href="#contact"
            className="inline-flex items-center rounded-lg border border-white/35 px-5 py-3 font-semibold text-white transition-[border-color,transform] hover:-translate-y-0.5 hover:border-white"
          >
            Contact me
          </a>
        </div>

        <SocialLinks />
      </motion.div>

      <Portrait ready={ready} />
    </div>
  </section>
);

export default HeroSection;
