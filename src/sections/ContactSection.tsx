import { useState, type ReactNode } from 'react';
import { ArrowUpRight, Check, Copy, Download, Mail, MapPin } from 'lucide-react';
import Section from '../components/Section';
import ContactForm from '../components/ContactForm';
import Reveal from '../components/Reveal';
import { GithubMark, LinkedinMark } from '../components/BrandIcons';
import { RESUME_DOWNLOAD_NAME, RESUME_URL, profile } from '../data/profile';

/** "https://github.com/someone" -> "someone" */
const handle = (url: string) => new URL(url).pathname.split('/').filter(Boolean).pop() ?? '';

const card =
  'group glass relative isolate overflow-hidden rounded-2xl border border-white/12 transition-[transform,border-color] duration-300';

/* A streak of light that crosses the card on hover. */
const Sheen = () => (
  <span
    aria-hidden="true"
    className="pointer-events-none absolute inset-y-0 left-0 -z-10 w-1/3 -translate-x-full -skew-x-12 bg-linear-to-r from-transparent via-white/[0.12] to-transparent transition-transform duration-700 ease-out group-hover:translate-x-[400%] motion-reduce:hidden"
  />
);

const Tile = ({ children }: { children: ReactNode }) => (
  <span aria-hidden="true" className="grid size-11 shrink-0 place-items-center rounded-xl bg-white/10 text-white ring-1 ring-white/15">
    {children}
  </span>
);

const socials = [
  { label: 'GitHub', href: profile.github, icon: <GithubMark className="size-5" /> },
  { label: 'LinkedIn', href: profile.linkedin, icon: <LinkedinMark className="size-5" /> },
];

/*
  Every way to reach me as a glass card on the left, the message form on the
  right. The cards come in one after another as the section scrolls in.
*/
const ContactSection = () => {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard can be blocked (e.g. insecure context); the mailto link still works.
    }
  };

  return (
    <Section id="contact" title="Get in touch" lead={`I'm looking for ${profile.seeking}.`} grid>
      <div className="relative isolate grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-8">
        {/* Soft light behind the glass, so the frosting has something to blur. */}
        {/* Radial gradients rather than blur filters: the same soft glow, far cheaper to paint while scrolling. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-40 -top-24 -z-10 size-[36rem] bg-[radial-gradient(closest-side,rgb(44_86_201/0.3),transparent)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -right-32 -z-10 size-[32rem] bg-[radial-gradient(closest-side,rgb(20_160_91/0.14),transparent)]"
        />

        <div className="grid content-start grid-cols-2 gap-3 sm:gap-4">
          <Reveal className="col-span-2">
            <div className={`${card} p-6 sm:p-7`}>
              <Sheen />
              <div className="flex items-start justify-between gap-4">
                <Tile>
                  <Mail size={20} aria-hidden="true" />
                </Tile>
                <button
                  type="button"
                  onClick={copyEmail}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-sm font-medium transition-colors ${
                    copied
                      ? 'border-signal-bright/50 bg-signal-bright/10 text-signal-bright'
                      : 'border-white/20 bg-white/5 text-white/85 hover:border-white hover:text-white'
                  }`}
                >
                  {copied ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
                  {copied ? 'Copied' : 'Copy'}
                </button>
                <span className="sr-only" aria-live="polite">
                  {copied ? 'Email address copied' : ''}
                </span>
              </div>
              <p className="mt-5 text-white/60">Email is the quickest way to reach me.</p>
              <a
                href={`mailto:${profile.email}`}
                className="mt-1.5 inline-block break-all text-[clamp(1.25rem,4.6vw,1.625rem)] font-extrabold leading-tight tracking-tight text-white underline decoration-white/0 decoration-2 underline-offset-[0.2em] transition-colors hover:decoration-signal-bright"
              >
                {profile.email}
              </a>
            </div>
          </Reveal>

          {socials.map(({ label, href, icon }, i) => (
            <Reveal key={label} delay={0.08 * (i + 1)}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className={`${card} flex h-full flex-col p-4 hover:-translate-y-1 hover:border-white/30 sm:p-5`}
              >
                <Sheen />
                <div className="flex items-start justify-between">
                  <Tile>{icon}</Tile>
                  <ArrowUpRight
                    size={18}
                    aria-hidden="true"
                    className="text-white/45 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white"
                  />
                </div>
                <p className="mt-5 font-bold text-white">{label}</p>
                <p className="mt-0.5 truncate font-mono text-xs text-white/55">@{handle(href)}</p>
              </a>
            </Reveal>
          ))}

          <Reveal className="col-span-2" delay={0.24}>
            <a
              href={RESUME_URL}
              download={RESUME_DOWNLOAD_NAME}
              className={`${card} flex items-center gap-4 p-5 hover:-translate-y-1 hover:border-white/30`}
            >
              <Sheen />
              <Tile>
                <Download size={20} aria-hidden="true" />
              </Tile>
              <span className="min-w-0 flex-1">
                <span className="block font-bold text-white">Download resume</span>
                <span className="block text-sm text-white/55">PDF with my full experience and project details</span>
              </span>
              <Download
                size={18}
                aria-hidden="true"
                className="shrink-0 text-white/45 transition-transform duration-300 group-hover:translate-y-0.5 group-hover:text-white"
              />
            </a>
          </Reveal>

          <Reveal className="col-span-2" delay={0.3}>
            <p className="flex items-center gap-2 px-1 text-sm text-white/55">
              <MapPin size={15} aria-hidden="true" />
              Based in {profile.location}
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <div className={`${card} p-6 sm:p-8`}>
            <h3 className="type-heading text-white">Or send a message</h3>
            <p className="mt-2 text-white/60">I&apos;ll reply to the email address you enter.</p>
            <div className="mt-8">
              <ContactForm />
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
};

export default ContactSection;
